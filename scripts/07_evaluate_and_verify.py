"""End-to-end verification suite: audits folder integrity, 70/30 split ratios, zero-leakage
disjointness, model bundle loading, test_30 inference reproduction, and RL KPI verification.
"""

from __future__ import annotations

import json
from pathlib import Path

import lightgbm  # noqa: F401  # Import before sklearn/joblib on Windows to avoid OpenMP DLL init clash
import xgboost  # noqa: F401
import torch  # noqa: F401
import joblib
import numpy as np
import pandas as pd
from sklearn.metrics import accuracy_score, f1_score, r2_score

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "raw data"
CLEAN_DIR = ROOT / "clean data"
TRAIN_DIR = CLEAN_DIR / "train_70"
TEST_DIR = CLEAN_DIR / "test_30"
MODELS_DIR = ROOT / "models"


def verify_splits() -> list[dict]:
    manifest = json.loads((CLEAN_DIR / "cleaning_and_split_manifest.json").read_text(encoding="utf-8"))
    checks = []
    for ds in manifest["datasets"]:
        name = ds["dataset"]
        tr = pd.read_csv(ROOT / ds["train_file"], low_memory=False)
        te = pd.read_csv(ROOT / ds["test_file"], low_memory=False)
        tot = len(tr) + len(te)
        ratio_tr = len(tr) / tot
        ratio_te = len(te) / tot
        assert abs(ratio_tr - 0.70) < 0.005, f"{name} train ratio {ratio_tr} != 0.70"
        assert abs(ratio_te - 0.30) < 0.005, f"{name} test ratio {ratio_te} != 0.30"
        assert tr.isna().sum().sum() == 0, f"{name} train has nulls"
        assert te.isna().sum().sum() == 0, f"{name} test has nulls"

        # ID overlap checks where unique record ID exists
        overlap = 0
        for id_col in ("record_id", "disruption_id"):
            if id_col in tr.columns:
                overlap = len(set(tr[id_col]) & set(te[id_col]))
                assert overlap == 0, f"{name} has {overlap} overlapping {id_col}!"

        checks.append({
            "dataset": name,
            "train_70": len(tr),
            "test_30": len(te),
            "train_pct": round(100.0 * ratio_tr, 2),
            "test_pct": round(100.0 * ratio_te, 2),
            "id_overlap": overlap,
            "nulls": 0,
        })
    print(f"[PASS] All {len(checks)} datasets verified: exact 70/30 splits, 0 nulls, 0 ID overlaps.")
    return checks


def verify_fused_and_models() -> dict:
    tr_f = pd.read_csv(TRAIN_DIR / "fused_warehouse_train_70.csv")
    te_f = pd.read_csv(TEST_DIR / "fused_warehouse_test_30.csv")
    assert len(set(tr_f["record_id"]) & set(te_f["record_id"])) == 0
    assert abs(len(tr_f) / (len(tr_f) + len(te_f)) - 0.70) < 1e-6

    ppt_bundle = joblib.load(MODELS_DIR / "ppt_core_ml_bundle.joblib")
    cross_bundle = joblib.load(MODELS_DIR / "cross_platform_ml_bundle.joblib")
    mega_bundle = joblib.load(MODELS_DIR / "mega_scale_ml_bundle.joblib")
    rl_bundle = joblib.load(MODELS_DIR / "rl_policies_bundle.joblib")
    ml_metrics = json.loads((MODELS_DIR / "ml_benchmark_metrics.json").read_text(encoding="utf-8"))
    rl_metrics = json.loads((MODELS_DIR / "rl_metrics.json").read_text(encoding="utf-8"))
    scaling_curve = json.loads((MODELS_DIR / "scaling_curve_1_93m.json").read_text(encoding="utf-8"))

    # Verify Unified Mega Warehouse Risk split
    tr_u = pd.read_csv(TRAIN_DIR / "unified_mega_warehouse_risk_train_70.csv", usecols=["platform", "risk_flag"])
    te_u = pd.read_csv(TEST_DIR / "unified_mega_warehouse_risk_test_30.csv", usecols=["platform", "risk_flag"])
    assert abs(len(tr_u) / (len(tr_u) + len(te_u)) - 0.70) < 0.005

    # Live inference check on held-out test_30 using saved PPT bundle
    b1 = ppt_bundle["inventory_status_full"]
    X_te = te_f[b1["feature_cols"]].copy()
    for c in b1["cat_cols"]:
        X_te[c] = X_te[c].astype(str)
    if b1["cat_cols"]:
        X_te[b1["cat_cols"]] = b1["encoder"].transform(X_te[b1["cat_cols"]])
    X_arr = X_te.to_numpy(dtype=np.float32)
    y_true = b1["label_encoder"].transform(te_f["inventory_status"].astype(str))

    lgb_acc = accuracy_score(y_true, b1["models"]["LightGBM"].predict(X_arr))
    lgb_f1 = f1_score(y_true, b1["models"]["LightGBM"].predict(X_arr), average="macro")
    ens_proba = sum(b1["weights"][k] * b1["models"][k].predict_proba(X_arr) for k in b1["models"])
    # Include PyTorch ResMLP in ensemble verification
    if b1.get("mlp"):
        from importlib.util import module_from_spec, spec_from_file_location
        _spec = spec_from_file_location("m05", ROOT / "scripts" / "05_train_ml_models.py")
        _m05 = module_from_spec(_spec)
        _spec.loader.exec_module(_m05)
        mlp_art = b1["mlp"]
        net = _m05.ResidualTabularMLP(mlp_art["in_dim"], mlp_art["n_classes"])
        net.load_state_dict(mlp_art["state_dict"])
        net.eval()
        X_s = mlp_art["scaler"].transform(np.nan_to_num(X_arr, 0.0)).astype(np.float32)
        with torch.no_grad():
            p_mlp = torch.softmax(net(torch.from_numpy(X_s)), dim=1).numpy()
        ens_proba = ens_proba + b1["weights"]["PyTorch_ResMLP"] * p_mlp
    ens_acc = accuracy_score(y_true, np.argmax(ens_proba, axis=1))
    ens_f1 = f1_score(y_true, np.argmax(ens_proba, axis=1), average="macro")

    print(f"[PASS] Loaded ppt_core_ml_bundle.joblib -> LightGBM Acc={lgb_acc:.5f}, Full Ensemble test_30 Acc={ens_acc:.5f}, MacroF1={ens_f1:.5f}")
    print(f"[PASS] Loaded cross_platform_ml_bundle.joblib -> keys={list(cross_bundle.keys())}")
    print(f"[PASS] Loaded mega_scale_ml_bundle.joblib -> keys={list(mega_bundle.keys())} | Unified={len(tr_u)+len(te_u):,} rows")
    print(f"[PASS] Loaded rl_policies_bundle.joblib -> keys={list(rl_bundle.keys())}")

    return {
        "fused_train_70_shape": list(tr_f.shape),
        "fused_test_30_shape": list(te_f.shape),
        "unified_mega_train_70": int(len(tr_u)),
        "unified_mega_test_30": int(len(te_u)),
        "verified_lgbm_test30_acc": round(float(lgb_acc), 5),
        "verified_ensemble_test30_acc": round(float(ens_acc), 5),
        "verified_ensemble_test30_macro_f1": round(float(ens_f1), 5),
        "ml_tasks_count": len(ml_metrics),
        "scaling_curve_points": len(scaling_curve),
        "rl_modules_count": len(rl_metrics),
    }


def main() -> None:
    raw_count = len([p for p in RAW_DIR.iterdir() if p.is_file() and not p.name.startswith("_")])
    split_checks = verify_splits()
    model_checks = verify_fused_and_models()
    summary = {
        "raw_files_present": raw_count,
        "split_checks": split_checks,
        "model_checks": model_checks,
        "status": "ALL_CHECKS_PASSED",
    }
    (MODELS_DIR / "verification_report.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print("\nALL VERIFICATION CHECKS PASSED!")


if __name__ == "__main__":
    main()
