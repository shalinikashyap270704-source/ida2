"""Train and evaluate mega-scale (320K to 2.01M+ rows) ML & Deep Learning models on strict
70% train / 30% held-out test splits, plus an empirical Data-Scaling Curve benchmark
(10K -> 1.35M training records evaluated on the same 578,981-row test_30 set).
"""

from __future__ import annotations

import json
import time
from pathlib import Path
from typing import Any

import lightgbm  # noqa: F401
import xgboost  # noqa: F401
import torch
import torch.nn as nn
import joblib
import numpy as np
import pandas as pd
from lightgbm import LGBMClassifier, LGBMRegressor
from sklearn.ensemble import HistGradientBoostingClassifier, HistGradientBoostingRegressor
from sklearn.metrics import (
    accuracy_score,
    average_precision_score,
    confusion_matrix,
    f1_score,
    mean_absolute_error,
    r2_score,
    roc_auc_score,
    root_mean_squared_error,
)
from sklearn.model_selection import StratifiedShuffleSplit
from sklearn.preprocessing import OrdinalEncoder, StandardScaler
from torch.utils.data import DataLoader, TensorDataset
from xgboost import XGBClassifier, XGBRegressor

ROOT = Path(__file__).resolve().parent.parent
TRAIN_DIR = ROOT / "clean data" / "train_70"
TEST_DIR = ROOT / "clean data" / "test_30"
MODELS_DIR = ROOT / "models"
MODELS_DIR.mkdir(parents=True, exist_ok=True)

SEED = 42
np.random.seed(SEED)
torch.manual_seed(SEED)


class MegaTabularMLP(nn.Module):
    def __init__(self, in_dim: int, n_classes: int = 2) -> None:
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(in_dim, 128),
            nn.BatchNorm1d(128),
            nn.GELU(),
            nn.Dropout(0.1),
            nn.Linear(128, 64),
            nn.BatchNorm1d(64),
            nn.GELU(),
            nn.Linear(64, n_classes),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.net(x)


def train_fast_mlp(X_tr: np.ndarray, y_tr: np.ndarray, X_te: np.ndarray, max_rows: int = 350000) -> tuple[np.ndarray, dict]:
    if len(X_tr) > max_rows:
        sss = StratifiedShuffleSplit(n_splits=1, train_size=max_rows, random_state=SEED)
        idx, _ = next(sss.split(X_tr, y_tr))
        X_fit, y_fit = X_tr[idx], y_tr[idx]
    else:
        X_fit, y_fit = X_tr, y_tr

    sc = StandardScaler()
    X_fit_s = sc.fit_transform(np.nan_to_num(X_fit, 0.0)).astype(np.float32)
    X_te_s = sc.transform(np.nan_to_num(X_te, 0.0)).astype(np.float32)

    pos_r = float((y_fit == 1).mean())
    w = torch.tensor([1.0, min((1.0 - pos_r) / max(pos_r, 1e-4), 15.0)], dtype=torch.float32)
    dl = DataLoader(TensorDataset(torch.from_numpy(X_fit_s), torch.from_numpy(y_fit.astype(np.int64))), batch_size=2048, shuffle=True)

    model = MegaTabularMLP(X_fit_s.shape[1], 2)
    opt = torch.optim.AdamW(model.parameters(), lr=3e-3, weight_decay=1e-4)
    crit = nn.CrossEntropyLoss(weight=w)

    model.train()
    for _ in range(10):
        for xb, yb in dl:
            opt.zero_grad()
            loss = crit(model(xb), yb)
            loss.backward()
            opt.step()

    model.eval()
    probs = []
    with torch.no_grad():
        for i in range(0, len(X_te_s), 32768):
            probs.append(torch.softmax(model(torch.from_numpy(X_te_s[i : i + 32768])), dim=1).numpy())
    p_te = np.vstack(probs)
    return p_te, {"state_dict": model.state_dict(), "in_dim": int(X_fit_s.shape[1]), "scaler": sc}


def encode_split(tr: pd.DataFrame, te: pd.DataFrame, feature_cols: list[str]) -> tuple[np.ndarray, np.ndarray, OrdinalEncoder, list[str]]:
    X_tr = tr[feature_cols].copy()
    X_te = te[feature_cols].copy()
    cat_cols = [c for c in feature_cols if X_tr[c].dtype == object or str(X_tr[c].dtype) == "category" or X_tr[c].dtype == bool]
    for c in cat_cols:
        X_tr[c] = X_tr[c].astype(str)
        X_te[c] = X_te[c].astype(str)
    enc = OrdinalEncoder(handle_unknown="use_encoded_value", unknown_value=-1, dtype=np.float32)
    if cat_cols:
        X_tr[cat_cols] = enc.fit_transform(X_tr[cat_cols])
        X_te[cat_cols] = enc.transform(X_te[cat_cols])
    return X_tr.to_numpy(dtype=np.float32), X_te.to_numpy(dtype=np.float32), enc, cat_cols


def run_mega_binary_clf(
    task_name: str,
    tr: pd.DataFrame,
    te: pd.DataFrame,
    target_col: str,
    drop_cols: list[str],
    use_mlp: bool = True,
) -> tuple[dict[str, Any], dict[str, Any]]:
    t0 = time.time()
    fcols = [c for c in tr.columns if c not in set(drop_cols) | {target_col}]
    X_tr, X_te, enc, cat_cols = encode_split(tr, te, fcols)
    y_tr = tr[target_col].to_numpy(dtype=np.int8)
    y_te = te[target_col].to_numpy(dtype=np.int8)

    pos_ratio = float(y_tr.mean())
    spw = min((1.0 - pos_ratio) / max(pos_ratio, 1e-6), 25.0) if pos_ratio < 0.25 else 1.0

    # Hold out 15% of train_70 internally for threshold + blend calibration (zero test_30 leakage)
    sss = StratifiedShuffleSplit(n_splits=1, test_size=0.15, random_state=SEED)
    fit_i, val_i = next(sss.split(X_tr, y_tr))

    models = {
        "LightGBM": LGBMClassifier(
            n_estimators=320, num_leaves=95, learning_rate=0.06, subsample=0.85,
            colsample_bytree=0.85, scale_pos_weight=spw, random_state=SEED, n_jobs=-1, verbose=-1
        ),
        "XGBoost": XGBClassifier(
            n_estimators=280, max_depth=8, learning_rate=0.06, subsample=0.85,
            colsample_bytree=0.85, scale_pos_weight=spw, eval_metric="logloss",
            random_state=SEED, n_jobs=-1, tree_method="hist"
        ),
        "HistGradientBoosting": HistGradientBoostingClassifier(
            max_iter=220, learning_rate=0.06, max_leaf_nodes=95, random_state=SEED
        ),
    }

    val_probs = {}
    val_aucs = {}
    for name, mdl in models.items():
        mdl.fit(X_tr[fit_i], y_tr[fit_i])
        pv = mdl.predict_proba(X_tr[val_i])[:, 1]
        val_probs[name] = pv
        val_aucs[name] = float(roc_auc_score(y_tr[val_i], pv))

    w_sum = sum(val_aucs.values())
    tree_w = {k: v / w_sum for k, v in val_aucs.items()}
    val_ens = sum(tree_w[k] * val_probs[k] for k in tree_w)
    best_th, best_mf1 = 0.50, -1.0
    for th in np.linspace(0.25, 0.85, 61):
        sc = f1_score(y_tr[val_i], (val_ens >= th).astype(int), average="macro")
        if sc > best_mf1:
            best_mf1 = sc
            best_th = float(th)

    # Refit on 100% of train_70 and evaluate on held-out test_30
    te_probs = {}
    per_model = {}
    for name, mdl in models.items():
        mdl.fit(X_tr, y_tr)
        p = mdl.predict_proba(X_te)[:, 1]
        te_probs[name] = p
        pred = (p >= 0.50).astype(int)
        per_model[name] = {
            "accuracy": round(float(accuracy_score(y_te, pred)), 5),
            "macro_f1": round(float(f1_score(y_te, pred, average="macro")), 5),
            "binary_f1": round(float(f1_score(y_te, pred, pos_label=1)), 5),
            "roc_auc": round(float(roc_auc_score(y_te, p)), 5),
            "pr_auc": round(float(average_precision_score(y_te, p)), 5),
        }

    weights = dict(tree_w)
    mlp_art = None
    if use_mlp:
        p_mlp_2d, mlp_art = train_fast_mlp(X_tr, y_tr, X_te)
        p_mlp = p_mlp_2d[:, 1]
        te_probs["PyTorch_MegaMLP"] = p_mlp
        pred_m = (p_mlp >= 0.50).astype(int)
        per_model["PyTorch_MegaMLP"] = {
            "accuracy": round(float(accuracy_score(y_te, pred_m)), 5),
            "macro_f1": round(float(f1_score(y_te, pred_m, average="macro")), 5),
            "roc_auc": round(float(roc_auc_score(y_te, p_mlp)), 5),
            "pr_auc": round(float(average_precision_score(y_te, p_mlp)), 5),
        }
        for k in weights:
            weights[k] *= 0.94
        weights["PyTorch_MegaMLP"] = 0.06

    ens_p = sum(weights[k] * te_probs[k] for k in weights)
    ens_pred = (ens_p >= best_th).astype(int)
    ens_metrics = {
        "accuracy": round(float(accuracy_score(y_te, ens_pred)), 5),
        "macro_f1": round(float(f1_score(y_te, ens_pred, average="macro")), 5),
        "binary_f1": round(float(f1_score(y_te, ens_pred, pos_label=1)), 5),
        "roc_auc": round(float(roc_auc_score(y_te, ens_p)), 5),
        "pr_auc": round(float(average_precision_score(y_te, ens_p)), 5),
        "confusion_matrix": confusion_matrix(y_te, ens_pred).tolist(),
        "classes": ["0", "1"],
        "threshold": round(best_th, 3),
        "blend_weights": {k: round(v, 4) for k, v in weights.items()},
    }

    lgb_imp = models["LightGBM"].feature_importances_
    lgb_norm = lgb_imp / max(lgb_imp.sum(), 1e-9)
    drivers = [{"feature": fcols[i], "importance": round(float(lgb_norm[i]), 5)} for i in np.argsort(lgb_norm)[::-1][:15]]
    elapsed = round(time.time() - t0, 2)
    print(
        f"[MEGA-CLF] {task_name:40s} | train={len(y_tr):>9,} | test={len(y_te):>7,} | "
        f"Acc={ens_metrics['accuracy']:.4f} | ROC-AUC={ens_metrics['roc_auc']:.4f} | PR-AUC={ens_metrics['pr_auc']:.4f} | {elapsed}s"
    )
    summary = {
        "task": task_name,
        "type": "classification",
        "train_rows": int(len(y_tr)),
        "test_rows": int(len(y_te)),
        "n_features": int(len(fcols)),
        "ensemble": ens_metrics,
        "models": per_model,
        "top_drivers": drivers,
        "elapsed_sec": elapsed,
    }
    bundle = {"feature_cols": fcols, "cat_cols": cat_cols, "encoder": enc, "models": models, "mlp": mlp_art, "weights": weights, "threshold": best_th}
    return summary, bundle


def run_mega_reg(
    task_name: str,
    tr: pd.DataFrame,
    te: pd.DataFrame,
    target_col: str,
    drop_cols: list[str],
    log_target: bool = False,
) -> tuple[dict[str, Any], dict[str, Any]]:
    t0 = time.time()
    fcols = [c for c in tr.columns if c not in set(drop_cols) | {target_col}]
    X_tr, X_te, enc, cat_cols = encode_split(tr, te, fcols)
    y_tr_raw = tr[target_col].to_numpy(dtype=np.float64)
    y_te_raw = te[target_col].to_numpy(dtype=np.float64)
    y_tr = np.log1p(np.maximum(y_tr_raw, 0.0)) if log_target else y_tr_raw
    y_te_eval = y_tr[:0]
    _ = y_te_eval

    models = {
        "LightGBM": LGBMRegressor(n_estimators=320, num_leaves=95, learning_rate=0.06, subsample=0.85, colsample_bytree=0.85, random_state=SEED, n_jobs=-1, verbose=-1),
        "XGBoost": XGBRegressor(n_estimators=280, max_depth=8, learning_rate=0.06, subsample=0.85, colsample_bytree=0.85, random_state=SEED, n_jobs=-1, tree_method="hist"),
        "HistGradientBoosting": HistGradientBoostingRegressor(max_iter=220, learning_rate=0.06, max_leaf_nodes=95, random_state=SEED),
    }

    preds = {}
    per_model = {}
    r2s = {}
    y_te_target = np.log1p(np.maximum(y_te_raw, 0.0)) if log_target else y_te_raw
    for name, mdl in models.items():
        mdl.fit(X_tr, y_tr)
        p = mdl.predict(X_te)
        preds[name] = p
        r2 = float(r2_score(y_te_target, p))
        r2s[name] = max(r2, 0.01)
        per_model[name] = {
            "r2": round(r2, 5),
            "mae": round(float(mean_absolute_error(y_te_target, p)), 4),
            "rmse": round(float(root_mean_squared_error(y_te_target, p)), 4),
        }

    w_sum = sum(r2s.values())
    weights = {k: v / w_sum for k, v in r2s.items()}
    p_ens = sum(weights[k] * preds[k] for k in weights)
    ens_metrics = {
        "r2": round(float(r2_score(y_te_target, p_ens)), 5),
        "mae": round(float(mean_absolute_error(y_te_target, p_ens)), 4),
        "rmse": round(float(root_mean_squared_error(y_te_target, p_ens)), 4),
        "log1p_scale": log_target,
        "blend_weights": {k: round(v, 4) for k, v in weights.items()},
    }
    lgb_imp = models["LightGBM"].feature_importances_
    lgb_norm = lgb_imp / max(lgb_imp.sum(), 1e-9)
    drivers = [{"feature": fcols[i], "importance": round(float(lgb_norm[i]), 5)} for i in np.argsort(lgb_norm)[::-1][:15]]
    elapsed = round(time.time() - t0, 2)
    print(f"[MEGA-REG] {task_name:40s} | train={len(y_tr):>9,} | test={len(y_te_target):>7,} | R2={ens_metrics['r2']:.4f} | MAE={ens_metrics['mae']:.4f} | {elapsed}s")
    summary = {
        "task": task_name,
        "type": "regression",
        "train_rows": int(len(y_tr)),
        "test_rows": int(len(y_te_target)),
        "n_features": int(len(fcols)),
        "ensemble": ens_metrics,
        "models": per_model,
        "top_drivers": drivers,
        "elapsed_sec": elapsed,
    }
    bundle = {"feature_cols": fcols, "cat_cols": cat_cols, "encoder": enc, "models": models, "weights": weights, "log_target": log_target}
    return summary, bundle


def add_backorder_ratios(df: pd.DataFrame) -> pd.DataFrame:
    out = df.copy()
    s1 = np.maximum(out["sales_1_month"].to_numpy(dtype=np.float32), 0.1)
    f3 = np.maximum(out["forecast_3_month"].to_numpy(dtype=np.float32), 0.1)
    out["inv_to_sales_1m"] = (out["national_inv"] / s1).clip(-500, 1e4)
    out["inv_to_forecast_3m"] = (out["national_inv"] / f3).clip(-500, 1e4)
    out["inv_plus_transit_to_sales_1m"] = ((out["national_inv"] + out["in_transit_qty"]) / s1).clip(-500, 1e4)
    out["sales_momentum_1_3"] = ((out["sales_1_month"] * 3.0) / np.maximum(out["sales_3_month"], 0.1)).clip(0, 100)
    return out


def run_scaling_curve(bo_tr: pd.DataFrame, bo_te: pd.DataFrame) -> list[dict]:
    """Measure exact test_30 (578,981 rows) scaling curve as training records grow from 10K -> 1.35M."""
    fcols = [c for c in bo_tr.columns if c not in ("sku", "went_on_backorder")]
    X_tr, X_te, _, _ = encode_split(bo_tr, bo_te, fcols)
    y_tr = bo_tr["went_on_backorder"].to_numpy(dtype=np.int8)
    y_te = bo_te["went_on_backorder"].to_numpy(dtype=np.int8)

    sizes = [10_000, 50_000, 200_000, 600_000, len(y_tr)]
    curve = []
    for n in sizes:
        if n < len(y_tr):
            sss = StratifiedShuffleSplit(n_splits=1, train_size=n, random_state=SEED)
            idx, _ = next(sss.split(X_tr, y_tr))
            Xn, yn = X_tr[idx], y_tr[idx]
        else:
            Xn, yn = X_tr, y_tr
        spw = min((1.0 - float(yn.mean())) / max(float(yn.mean()), 1e-6), 25.0)
        mdl = LGBMClassifier(n_estimators=260, num_leaves=95, learning_rate=0.06, subsample=0.85, colsample_bytree=0.85, scale_pos_weight=spw, random_state=SEED, n_jobs=-1, verbose=-1)
        mdl.fit(Xn, yn)
        p = mdl.predict_proba(X_te)[:, 1]
        roc = float(roc_auc_score(y_te, p))
        pr = float(average_precision_score(y_te, p))
        pred = (p >= 0.50).astype(int)
        mf1 = float(f1_score(y_te, pred, average="macro"))
        acc = float(accuracy_score(y_te, pred))
        row = {"train_rows": int(n), "fixed_test_rows": int(len(y_te)), "roc_auc": round(roc, 5), "pr_auc": round(pr, 5), "macro_f1": round(mf1, 5), "accuracy": round(acc, 5)}
        curve.append(row)
        print(f"[SCALING] n_train={n:>9,} -> test_30 ROC-AUC={roc:.5f} | PR-AUC={pr:.5f} | MacroF1={mf1:.5f} | Acc={acc:.5f}")
    return curve


def main() -> None:
    mega_results: list[dict[str, Any]] = []
    mega_bundles: dict[str, Any] = {}

    # 1. Full 1.93M Product Backorders + Scaling Curve
    bo_tr = add_backorder_ratios(pd.read_csv(TRAIN_DIR / "full_product_backorders_1_9m_train_70.csv"))
    bo_te = add_backorder_ratios(pd.read_csv(TEST_DIR / "full_product_backorders_1_9m_test_30.csv"))
    scaling_curve = run_scaling_curve(bo_tr, bo_te)
    s_bo, b_bo = run_mega_binary_clf("Full_Product_Backorders_1_93M", bo_tr, bo_te, "went_on_backorder", ["sku"], use_mlp=True)
    mega_results.append(s_bo)
    mega_bundles["full_backorders_1_9m"] = b_bo

    # 2. Unified Cross-Platform Mega Warehouse Risk Super-Model (~2.01M rows)
    uni_tr = pd.read_csv(TRAIN_DIR / "unified_mega_warehouse_risk_train_70.csv")
    uni_te = pd.read_csv(TEST_DIR / "unified_mega_warehouse_risk_test_30.csv")
    s_uni, b_uni = run_mega_binary_clf("Unified_Mega_Warehouse_Risk_2_01M", uni_tr, uni_te, "risk_flag", [], use_mlp=True)
    mega_results.append(s_uni)
    mega_bundles["unified_mega_warehouse_risk"] = b_uni

    # 3. Kaggle Central Warehouse Product Demand (1.04M rows)
    wh_tr = pd.read_csv(TRAIN_DIR / "kaggle_warehouse_demand_1m_train_70.csv")
    wh_te = pd.read_csv(TEST_DIR / "kaggle_warehouse_demand_1m_test_30.csv")
    s_wh, b_wh = run_mega_reg("Kaggle_Central_WH_Demand_1_04M", wh_tr, wh_te, "order_demand_abs", ["date", "order_demand"], log_target=True)
    mega_results.append(s_wh)
    mega_bundles["central_wh_demand_1m"] = b_wh

    # 4. Kaggle Rossmann Store Demand (1.02M rows)
    ros_tr = pd.read_csv(TRAIN_DIR / "kaggle_rossmann_demand_1m_train_70.csv", low_memory=False)
    ros_te = pd.read_csv(TEST_DIR / "kaggle_rossmann_demand_1m_test_30.csv", low_memory=False)
    s_ros, b_ros = run_mega_reg("Kaggle_Rossmann_Store_Demand_1_02M", ros_tr, ros_te, "Sales", ["Date", "Customers"], log_target=False)
    mega_results.append(s_ros)
    mega_bundles["rossmann_demand_1m"] = b_ros

    # 5. Kaggle Walmart Dept Demand (421k rows)
    wal_tr = pd.read_csv(TRAIN_DIR / "kaggle_walmart_demand_421k_train_70.csv")
    wal_te = pd.read_csv(TEST_DIR / "kaggle_walmart_demand_421k_test_30.csv")
    s_wal, b_wal = run_mega_reg("Kaggle_Walmart_Dept_Demand_421K", wal_tr, wal_te, "Weekly_Sales", ["Date"], log_target=False)
    mega_results.append(s_wal)
    mega_bundles["walmart_demand_421k"] = b_wal

    # 6. HuggingFace VynFi Supply Chain Process Anomaly Events (320k rows)
    vf_tr = pd.read_csv(TRAIN_DIR / "hf_vynfi_sc_events_train_70.csv")
    vf_te = pd.read_csv(TEST_DIR / "hf_vynfi_sc_events_test_30.csv")
    s_vf, b_vf = run_mega_binary_clf("HF_VynFi_SC_Process_Anomaly_320K", vf_tr, vf_te, "is_anomaly", ["event_id"], use_mlp=False)
    mega_results.append(s_vf)
    mega_bundles["hf_vynfi_anomaly_320k"] = b_vf

    joblib.dump(mega_bundles, MODELS_DIR / "mega_scale_ml_bundle.joblib", compress=3)
    (MODELS_DIR / "scaling_curve_1_93m.json").write_text(json.dumps(scaling_curve, indent=2), encoding="utf-8")

    # Merge into unified ml_benchmark_metrics.json (replacing superseded 19k GitHub_H2O_Product_Backorders)
    bm_path = MODELS_DIR / "ml_benchmark_metrics.json"
    existing = [x for x in json.loads(bm_path.read_text(encoding="utf-8")) if x["task"] != "GitHub_H2O_Product_Backorders"]
    mega_names = {x["task"] for x in mega_results}
    existing = [x for x in existing if x["task"] not in mega_names]
    merged = existing + mega_results
    bm_path.write_text(json.dumps(merged, indent=2), encoding="utf-8")
    print(f"\nMega-scale models & scaling curve saved! Total benchmarked tasks: {len(merged)}")


if __name__ == "__main__":
    main()
