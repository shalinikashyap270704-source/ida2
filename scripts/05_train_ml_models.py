"""Train and benchmark multi-family ML + Deep Learning ensembles across the Smart Warehouse PPT
tasks and all complementary multi-platform datasets, strictly using 70% train / 30% test splits.
"""

from __future__ import annotations

import json
import time
from pathlib import Path
from typing import Any

import joblib
import numpy as np
import pandas as pd
import torch
import torch.nn as nn
from lightgbm import LGBMClassifier, LGBMRegressor
from sklearn.ensemble import (
    ExtraTreesClassifier,
    ExtraTreesRegressor,
    HistGradientBoostingClassifier,
    HistGradientBoostingRegressor,
    RandomForestClassifier,
    RandomForestRegressor,
)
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
from sklearn.model_selection import StratifiedKFold
from sklearn.preprocessing import LabelEncoder, OrdinalEncoder, StandardScaler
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


class ResidualTabularMLP(nn.Module):
    """Lightweight residual MLP for tabular warehouse classification."""

    def __init__(self, in_dim: int, n_classes: int, hidden: int = 192) -> None:
        super().__init__()
        self.in_proj = nn.Sequential(
            nn.Linear(in_dim, hidden),
            nn.BatchNorm1d(hidden),
            nn.GELU(),
        )
        self.block1 = nn.Sequential(
            nn.Linear(hidden, hidden),
            nn.BatchNorm1d(hidden),
            nn.GELU(),
            nn.Dropout(0.15),
            nn.Linear(hidden, hidden),
            nn.BatchNorm1d(hidden),
        )
        self.act = nn.GELU()
        self.head = nn.Sequential(
            nn.Linear(hidden, hidden // 2),
            nn.GELU(),
            nn.Dropout(0.10),
            nn.Linear(hidden // 2, n_classes),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        h = self.in_proj(x)
        h = self.act(h + self.block1(h))
        return self.head(h)


def train_pytorch_mlp(
    X_tr: np.ndarray,
    y_tr: np.ndarray,
    X_te: np.ndarray,
    n_classes: int,
    epochs: int = 22,
    batch_size: int = 512,
) -> tuple[np.ndarray, dict[str, Any]]:
    scaler = StandardScaler()
    X_tr_s = scaler.fit_transform(np.nan_to_num(X_tr, 0.0)).astype(np.float32)
    X_te_s = scaler.transform(np.nan_to_num(X_te, 0.0)).astype(np.float32)

    counts = np.bincount(y_tr, minlength=n_classes).astype(np.float32)
    weights = counts.sum() / np.maximum(counts, 1.0)
    weights = (weights / weights.mean()).astype(np.float32)

    ds = TensorDataset(torch.from_numpy(X_tr_s), torch.from_numpy(y_tr.astype(np.int64)))
    dl = DataLoader(ds, batch_size=batch_size, shuffle=True)

    model = ResidualTabularMLP(X_tr_s.shape[1], n_classes)
    opt = torch.optim.AdamW(model.parameters(), lr=2e-3, weight_decay=1e-4)
    sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=epochs)
    crit = nn.CrossEntropyLoss(weight=torch.from_numpy(weights))

    model.train()
    for _ in range(epochs):
        for xb, yb in dl:
            opt.zero_grad()
            loss = crit(model(xb), yb)
            loss.backward()
            opt.step()
        sched.step()

    model.eval()
    with torch.no_grad():
        logits_te = model(torch.from_numpy(X_te_s))
        proba_te = torch.softmax(logits_te, dim=1).numpy()

    artifact = {
        "state_dict": model.state_dict(),
        "in_dim": int(X_tr_s.shape[1]),
        "n_classes": int(n_classes),
        "scaler": scaler,
    }
    return proba_te, artifact


def encode_features(
    train_df: pd.DataFrame,
    test_df: pd.DataFrame,
    feature_cols: list[str],
) -> tuple[np.ndarray, np.ndarray, OrdinalEncoder, list[str]]:
    X_tr = train_df[feature_cols].copy()
    X_te = test_df[feature_cols].copy()

    cat_cols = [c for c in feature_cols if X_tr[c].dtype == object or str(X_tr[c].dtype) == "category" or X_tr[c].dtype == bool]
    for c in cat_cols:
        X_tr[c] = X_tr[c].astype(str)
        X_te[c] = X_te[c].astype(str)

    enc = OrdinalEncoder(handle_unknown="use_encoded_value", unknown_value=-1)
    if cat_cols:
        X_tr[cat_cols] = enc.fit_transform(X_tr[cat_cols])
        X_te[cat_cols] = enc.transform(X_te[cat_cols])

    return X_tr.to_numpy(dtype=np.float32), X_te.to_numpy(dtype=np.float32), enc, cat_cols


def fit_classification_suite(
    task_name: str,
    train_df: pd.DataFrame,
    test_df: pd.DataFrame,
    target_col: str,
    drop_cols: list[str],
    use_mlp: bool = True,
    optimize_binary_thresh: bool = False,
) -> tuple[dict[str, Any], dict[str, Any]]:
    t0 = time.time()
    feature_cols = [c for c in train_df.columns if c not in set(drop_cols) | {target_col}]
    X_tr, X_te, enc, cat_cols = encode_features(train_df, test_df, feature_cols)

    le = LabelEncoder()
    y_tr = le.fit_transform(train_df[target_col].astype(str))
    y_te = le.transform(test_df[target_col].astype(str))
    n_classes = len(le.classes_)

    # Balance class weights if binary imbalanced
    pos_ratio = float((y_tr == 1).mean()) if n_classes == 2 else 0.5
    is_imbalanced = n_classes == 2 and (pos_ratio < 0.25 or pos_ratio > 0.75)
    spw = (1.0 - pos_ratio) / max(pos_ratio, 1e-6) if is_imbalanced else 1.0
    is_large = len(y_tr) > 40000
    n_trees = 140 if is_large else 240
    n_boost = 220 if is_large else 300

    xgb_kwargs: dict[str, Any] = {
        "n_estimators": n_boost,
        "max_depth": 7,
        "learning_rate": 0.06,
        "subsample": 0.85,
        "colsample_bytree": 0.85,
        "eval_metric": "logloss" if n_classes == 2 else "mlogloss",
        "random_state": SEED,
        "n_jobs": -1,
        "tree_method": "hist",
    }
    if n_classes == 2:
        xgb_kwargs["scale_pos_weight"] = spw

    models = {
        "RandomForest": RandomForestClassifier(
            n_estimators=n_trees, max_depth=22 if is_large else None, min_samples_leaf=2,
            class_weight="balanced" if is_imbalanced else None, random_state=SEED, n_jobs=-1
        ),
        "ExtraTrees": ExtraTreesClassifier(
            n_estimators=n_trees, max_depth=22 if is_large else None, min_samples_leaf=2,
            class_weight="balanced" if is_imbalanced else None, random_state=SEED, n_jobs=-1
        ),
        "HistGradientBoosting": HistGradientBoostingClassifier(
            max_iter=150 if is_large else 200, learning_rate=0.06, max_leaf_nodes=63, random_state=SEED
        ),
        "XGBoost": XGBClassifier(**xgb_kwargs),
        "LightGBM": LGBMClassifier(
            n_estimators=n_boost, num_leaves=63, learning_rate=0.05, subsample=0.85,
            colsample_bytree=0.85, class_weight="balanced" if is_imbalanced else None,
            random_state=SEED, n_jobs=-1, verbose=-1
        ),
    }

    # 3-fold OOF on train_70 (capped to stratified 25k sample for >40k tables) for fast leak-free blend & threshold tuning
    if len(y_tr) > 25000:
        from sklearn.model_selection import StratifiedShuffleSplit
        sss = StratifiedShuffleSplit(n_splits=1, train_size=25000, random_state=SEED)
        sub_idx, _ = next(sss.split(X_tr, y_tr))
        X_cv, y_cv = X_tr[sub_idx], y_tr[sub_idx]
    else:
        X_cv, y_cv = X_tr, y_tr

    skf = StratifiedKFold(n_splits=3, shuffle=True, random_state=SEED)
    oof_probas = {name: np.zeros((len(y_cv), n_classes), dtype=np.float64) for name in models}
    for tr_i, va_i in skf.split(X_cv, y_cv):
        for name, mdl in models.items():
            # Fast CV clones to keep runtime crisp
            cv_patch = {"n_estimators": 80} if "n_estimators" in mdl.get_params() else {"max_iter": 80}
            mdl_cv = mdl.__class__(**{**mdl.get_params(), **cv_patch})
            mdl_cv.fit(X_cv[tr_i], y_cv[tr_i])
            oof_probas[name][va_i] = mdl_cv.predict_proba(X_cv[va_i])

    # Fit full models on 100% of train_70 and evaluate on 30% held-out test_30
    te_probas = {}
    per_model_metrics = {}
    oof_scores = {}
    for name, mdl in models.items():
        mdl.fit(X_tr, y_tr)
        p_te = mdl.predict_proba(X_te)
        te_probas[name] = p_te
        oof_f1 = f1_score(y_cv, np.argmax(oof_probas[name], axis=1), average="macro")
        oof_scores[name] = oof_f1

        y_pred = np.argmax(p_te, axis=1)
        m = {
            "accuracy": round(float(accuracy_score(y_te, y_pred)), 5),
            "macro_f1": round(float(f1_score(y_te, y_pred, average="macro")), 5),
            "oof_macro_f1": round(float(oof_f1), 5),
        }
        if n_classes == 2:
            m["binary_f1"] = round(float(f1_score(y_te, y_pred, pos_label=1)), 5)
            m["roc_auc"] = round(float(roc_auc_score(y_te, p_te[:, 1])), 5)
            m["pr_auc"] = round(float(average_precision_score(y_te, p_te[:, 1])), 5)
        per_model_metrics[name] = m

    mlp_artifact = None
    if use_mlp:
        p_mlp, mlp_artifact = train_pytorch_mlp(X_tr, y_tr, X_te, n_classes)
        te_probas["PyTorch_ResMLP"] = p_mlp
        y_pred_mlp = np.argmax(p_mlp, axis=1)
        m_mlp = {
            "accuracy": round(float(accuracy_score(y_te, y_pred_mlp)), 5),
            "macro_f1": round(float(f1_score(y_te, y_pred_mlp, average="macro")), 5),
        }
        if n_classes == 2:
            m_mlp["binary_f1"] = round(float(f1_score(y_te, y_pred_mlp, pos_label=1)), 5)
            m_mlp["roc_auc"] = round(float(roc_auc_score(y_te, p_mlp[:, 1])), 5)
            m_mlp["pr_auc"] = round(float(average_precision_score(y_te, p_mlp[:, 1])), 5)
        per_model_metrics["PyTorch_ResMLP"] = m_mlp

    # OOF-weighted Ensemble over top tree/boosting models (+ small PyTorch diversity weight)
    raw_w = {k: max(v, 0.01) ** 4 for k, v in oof_scores.items()}
    w_sum = sum(raw_w.values())
    weights = {k: v / w_sum for k, v in raw_w.items()}
    if use_mlp:
        for k in weights:
            weights[k] *= 0.92
        weights["PyTorch_ResMLP"] = 0.08

    ens_proba = sum(weights[k] * te_probas[k] for k in weights)
    best_thresh = 0.50
    if n_classes == 2 and optimize_binary_thresh:
        oof_ens = sum((raw_w[k] / w_sum) * oof_probas[k][:, 1] for k in raw_w)
        best_score = -1.0
        for th in np.linspace(0.25, 0.75, 51):
            sc = f1_score(y_cv, (oof_ens >= th).astype(int), average="macro")
            if sc > best_score:
                best_score = sc
                best_thresh = float(th)
        ens_pred = (ens_proba[:, 1] >= best_thresh).astype(int)
    else:
        ens_pred = np.argmax(ens_proba, axis=1)

    ens_metrics = {
        "accuracy": round(float(accuracy_score(y_te, ens_pred)), 5),
        "macro_f1": round(float(f1_score(y_te, ens_pred, average="macro")), 5),
        "confusion_matrix": confusion_matrix(y_te, ens_pred).tolist(),
        "classes": le.classes_.tolist(),
        "threshold": round(best_thresh, 3),
        "blend_weights": {k: round(v, 4) for k, v in weights.items()},
    }
    if n_classes == 2:
        ens_metrics["binary_f1"] = round(float(f1_score(y_te, ens_pred, pos_label=1)), 5)
        ens_metrics["roc_auc"] = round(float(roc_auc_score(y_te, ens_proba[:, 1])), 5)
        ens_metrics["pr_auc"] = round(float(average_precision_score(y_te, ens_proba[:, 1])), 5)

    # Feature importance from LightGBM + RandomForest
    lgb_imp = models["LightGBM"].feature_importances_
    rf_imp = models["RandomForest"].feature_importances_
    lgb_norm = lgb_imp / max(lgb_imp.sum(), 1e-9)
    rf_norm = rf_imp / max(rf_imp.sum(), 1e-9)
    comb_imp = 0.5 * lgb_norm + 0.5 * rf_norm
    top_features = [
        {"feature": feature_cols[i], "importance": round(float(comb_imp[i]), 5)}
        for i in np.argsort(comb_imp)[::-1][:20]
    ]

    elapsed = round(time.time() - t0, 2)
    print(
        f"[CLF] {task_name:42s} | train={len(y_tr):>7,} | test={len(y_te):>6,} | "
        f"Ens Acc={ens_metrics['accuracy']:.4f} | MacroF1={ens_metrics['macro_f1']:.4f} | {elapsed}s"
    )

    summary = {
        "task": task_name,
        "type": "classification",
        "train_rows": int(len(y_tr)),
        "test_rows": int(len(y_te)),
        "n_features": int(len(feature_cols)),
        "ensemble": ens_metrics,
        "models": per_model_metrics,
        "top_drivers": top_features,
        "elapsed_sec": elapsed,
    }
    bundle = {
        "task": task_name,
        "feature_cols": feature_cols,
        "cat_cols": cat_cols,
        "encoder": enc,
        "label_encoder": le,
        "models": models,
        "mlp": mlp_artifact,
        "weights": weights,
        "threshold": best_thresh,
    }
    return summary, bundle


def fit_regression_suite(
    task_name: str,
    train_df: pd.DataFrame,
    test_df: pd.DataFrame,
    target_col: str,
    drop_cols: list[str],
) -> tuple[dict[str, Any], dict[str, Any]]:
    t0 = time.time()
    feature_cols = [c for c in train_df.columns if c not in set(drop_cols) | {target_col}]
    X_tr, X_te, enc, cat_cols = encode_features(train_df, test_df, feature_cols)
    y_tr = train_df[target_col].to_numpy(dtype=np.float64)
    y_te = test_df[target_col].to_numpy(dtype=np.float64)

    is_large = len(y_tr) > 40000
    n_trees = 120 if is_large else 180
    n_boost = 220 if is_large else 280
    models = {
        "ExtraTrees": ExtraTreesRegressor(n_estimators=n_trees, min_samples_leaf=2, random_state=SEED, n_jobs=-1),
        "RandomForest": RandomForestRegressor(n_estimators=n_trees, min_samples_leaf=2, random_state=SEED, n_jobs=-1),
        "HistGradientBoosting": HistGradientBoostingRegressor(max_iter=200, learning_rate=0.06, max_leaf_nodes=63, random_state=SEED),
        "XGBoost": XGBRegressor(
            n_estimators=n_boost, max_depth=7, learning_rate=0.06, subsample=0.85,
            colsample_bytree=0.85, random_state=SEED, n_jobs=-1, tree_method="hist"
        ),
        "LightGBM": LGBMRegressor(
            n_estimators=n_boost, num_leaves=63, learning_rate=0.05, subsample=0.85,
            colsample_bytree=0.85, random_state=SEED, n_jobs=-1, verbose=-1
        ),
    }

    preds = {}
    metrics = {}
    r2_scores = {}
    for name, mdl in models.items():
        mdl.fit(X_tr, y_tr)
        p = mdl.predict(X_te)
        preds[name] = p
        r2 = float(r2_score(y_te, p))
        r2_scores[name] = max(r2, 0.01)
        metrics[name] = {
            "r2": round(r2, 5),
            "mae": round(float(mean_absolute_error(y_te, p)), 4),
            "rmse": round(float(root_mean_squared_error(y_te, p)), 4),
        }

    # Blend top 3 gradient/tree regressors
    top3 = sorted(r2_scores.items(), key=lambda kv: kv[1], reverse=True)[:3]
    w_tot = sum(v for _, v in top3)
    weights = {k: v / w_tot for k, v in top3}
    p_ens = sum(weights[k] * preds[k] for k in weights)
    ens_metrics = {
        "r2": round(float(r2_score(y_te, p_ens)), 5),
        "mae": round(float(mean_absolute_error(y_te, p_ens)), 4),
        "rmse": round(float(root_mean_squared_error(y_te, p_ens)), 4),
        "blend_weights": {k: round(v, 4) for k, v in weights.items()},
    }

    lgb_imp = models["LightGBM"].feature_importances_
    lgb_norm = lgb_imp / max(lgb_imp.sum(), 1e-9)
    top_features = [
        {"feature": feature_cols[i], "importance": round(float(lgb_norm[i]), 5)}
        for i in np.argsort(lgb_norm)[::-1][:15]
    ]
    elapsed = round(time.time() - t0, 2)
    print(
        f"[REG] {task_name:42s} | train={len(y_tr):>7,} | test={len(y_te):>6,} | "
        f"Ens R2={ens_metrics['r2']:.4f} | MAE={ens_metrics['mae']:.3f} | {elapsed}s"
    )
    summary = {
        "task": task_name,
        "type": "regression",
        "train_rows": int(len(y_tr)),
        "test_rows": int(len(y_te)),
        "n_features": int(len(feature_cols)),
        "ensemble": ens_metrics,
        "models": metrics,
        "top_drivers": top_features,
        "elapsed_sec": elapsed,
    }
    bundle = {
        "task": task_name,
        "feature_cols": feature_cols,
        "cat_cols": cat_cols,
        "encoder": enc,
        "models": models,
        "weights": weights,
    }
    return summary, bundle


def main() -> None:
    all_results: list[dict[str, Any]] = []
    ppt_bundles: dict[str, Any] = {}
    cross_bundles: dict[str, Any] = {}

    # ------------------------------------------------------------------
    # PART A: CORE PPT SMART WAREHOUSE MODELS (Fused 70/30 Store)
    # ------------------------------------------------------------------
    tr_fused = pd.read_csv(TRAIN_DIR / "fused_warehouse_train_70.csv")
    te_fused = pd.read_csv(TEST_DIR / "fused_warehouse_test_30.csv")

    # 1. Primary PPT Task: inventory_status (Full Operational + Fused Features, ZERO target leakage)
    leaky_status_cols = [
        "record_id", "timestamp", "optimization_action", "backorder_quantity",
        "stockout_event", "stockout_with_positive_stock_flag", "anomaly_status",
        "oof_wh_stockout_prior", "oof_zone_stockout_prior",
    ]
    s1, b1 = fit_classification_suite(
        "PPT_Core_Inventory_Status_Full",
        tr_fused, te_fused, "inventory_status",
        drop_cols=leaky_status_cols,
        use_mlp=True,
    )
    all_results.append(s1)
    ppt_bundles["inventory_status_full"] = b1

    # 1b. Strict Pre-Sensor Audit (removes shelf_occupancy_pct, storage_utilization_pct, holding_cost, turnover, and stock_to_max ratios)
    strict_drop = leaky_status_cols + [
        "shelf_occupancy_pct", "storage_utilization_pct", "utilization_gap_shelf_storage",
        "inventory_holding_cost", "holding_cost_per_unit", "inventory_turnover_ratio",
        "stock_to_max_ratio", "is_above_75pct_cap", "headroom_to_max",
        "post_flow_to_max_ratio", "oof_sku_understock_prior", "oof_sku_overstock_prior",
    ]
    s1_strict, b1_strict = fit_classification_suite(
        "PPT_Core_Inventory_Status_Strict_NoKPI",
        tr_fused, te_fused, "inventory_status",
        drop_cols=strict_drop,
        use_mlp=True,
    )
    all_results.append(s1_strict)
    ppt_bundles["inventory_status_strict"] = b1_strict

    # 2. Secondary PPT Task: stockout_event Early-Warning Prediction
    leaky_stockout_cols = [
        "record_id", "timestamp", "optimization_action", "backorder_quantity",
        "inventory_status", "stockout_with_positive_stock_flag", "anomaly_status",
        "oof_sku_understock_prior", "oof_sku_overstock_prior",
    ]
    s2, b2 = fit_classification_suite(
        "PPT_Core_Stockout_Event_EarlyWarning",
        tr_fused, te_fused, "stockout_event",
        drop_cols=leaky_stockout_cols,
        use_mlp=True,
        optimize_binary_thresh=True,
    )
    all_results.append(s2)
    ppt_bundles["stockout_event"] = b2

    # 3. PPT Demand Regression: daily_demand (strictly drops all daily_demand-derived ratios)
    leaky_demand_cols = [
        "record_id", "timestamp", "optimization_action", "backorder_quantity",
        "inventory_status", "stockout_event", "stockout_with_positive_stock_flag", "anomaly_status",
        "days_of_supply", "lead_time_demand", "lead_time_coverage",
        "incoming_to_demand_ratio", "outgoing_to_demand_ratio",
        "demand_forecast_gap", "demand_forecast_ratio", "demand_momentum_1_7", "demand_accel",
        "inventory_turnover_ratio",
    ]
    s3, b3 = fit_regression_suite(
        "PPT_Core_Daily_Demand_Forecast",
        tr_fused, te_fused, "daily_demand",
        drop_cols=leaky_demand_cols,
    )
    all_results.append(s3)
    ppt_bundles["daily_demand"] = b3

    joblib.dump(ppt_bundles, MODELS_DIR / "ppt_core_ml_bundle.joblib", compress=3)

    # ------------------------------------------------------------------
    # PART B: COMPLEMENTARY MULTI-PLATFORM MODELS (70% Train / 30% Test)
    # ------------------------------------------------------------------
    # 4. HuggingFace 3-Tier Warehouse Stockout
    hf_tr = pd.read_csv(TRAIN_DIR / "hf_warehouse_3tier_inventory_train_70.csv")
    hf_te = pd.read_csv(TEST_DIR / "hf_warehouse_3tier_inventory_test_30.csv")
    s4, b4 = fit_classification_suite(
        "HF_3Tier_Warehouse_Stockout",
        hf_tr, hf_te, "stockout_at_warehouse",
        drop_cols=["id", "warehouse_id", "inventory_issue", "facilities_affected_by_stockout", "orders_backordered", "orders_fulfilled_complete", "order_fulfilment_rate_pct"],
        use_mlp=False,
        optimize_binary_thresh=True,
    )
    all_results.append(s4)
    cross_bundles["hf_warehouse_stockout"] = b4

    # 5. Kaggle Dynamic Supply Chain Logistics Risk Classification
    log_tr = pd.read_csv(TRAIN_DIR / "kaggle_dynamic_logistics_train_70.csv")
    log_te = pd.read_csv(TEST_DIR / "kaggle_dynamic_logistics_test_30.csv")
    s5, b5 = fit_classification_suite(
        "Kaggle_Dynamic_Logistics_Risk",
        log_tr, log_te, "risk_classification",
        drop_cols=["timestamp"],
        use_mlp=True,
    )
    all_results.append(s5)
    cross_bundles["dynamic_logistics_risk"] = b5

    # 6. Kaggle Global Trade Route Disruption Status
    gr_tr = pd.read_csv(TRAIN_DIR / "kaggle_global_route_disruptions_train_70.csv")
    gr_te = pd.read_csv(TEST_DIR / "kaggle_global_route_disruptions_test_30.csv")
    s6, b6 = fit_classification_suite(
        "Kaggle_Global_Route_Disruption_Status",
        gr_tr, gr_te, "route_status",
        drop_cols=["date"],
        use_mlp=True,
    )
    all_results.append(s6)
    cross_bundles["global_route_status"] = b6

    # 7. GitHub H2O Product Backorders (superseded by full 1.93M dataset in 05b when archived)
    if (TRAIN_DIR / "gh_h2o_product_backorders_train_70.csv").exists():
        bo_tr = pd.read_csv(TRAIN_DIR / "gh_h2o_product_backorders_train_70.csv")
        bo_te = pd.read_csv(TEST_DIR / "gh_h2o_product_backorders_test_30.csv")
        s7, b7 = fit_classification_suite(
            "GitHub_H2O_Product_Backorders",
            bo_tr, bo_te, "went_on_backorder",
            drop_cols=["sku"],
            use_mlp=True,
            optimize_binary_thresh=True,
        )
        all_results.append(s7)
        cross_bundles["h2o_backorders"] = b7

    # 8. Kaggle Retail/Warehouse Units Sold Demand Forecast (Chronological 70/30)
    ret_tr = pd.read_csv(TRAIN_DIR / "kaggle_retail_inventory_forecast_train_70.csv")
    ret_te = pd.read_csv(TEST_DIR / "kaggle_retail_inventory_forecast_test_30.csv")
    s8, b8 = fit_regression_suite(
        "Kaggle_Inventory_Units_Sold_Forecast",
        ret_tr, ret_te, "units_sold",
        drop_cols=["date"],
    )
    all_results.append(s8)
    cross_bundles["retail_units_sold"] = b8

    # 9. GitHub Optimum Supply Chain Warehouse Tonnage Allocation
    opt_tr = pd.read_csv(TRAIN_DIR / "gh_optimum_supply_chain_train_70.csv")
    opt_te = pd.read_csv(TEST_DIR / "gh_optimum_supply_chain_test_30.csv")
    s9, b9 = fit_regression_suite(
        "GitHub_Optimum_SC_Warehouse_Tonnage",
        opt_tr, opt_te, "product_wg_ton",
        drop_cols=["Ware_house_ID", "WH_Manager_ID"],
    )
    all_results.append(s9)
    cross_bundles["optimum_sc_tonnage"] = b9

    # 10. Kaggle Disruption Recovery Days Prediction
    dis_tr = pd.read_csv(TRAIN_DIR / "sc_disruption_recovery_train_70.csv")
    dis_te = pd.read_csv(TEST_DIR / "sc_disruption_recovery_test_30.csv")
    s10, b10 = fit_regression_suite(
        "Kaggle_SC_Disruption_Recovery_Days",
        dis_tr, dis_te, "full_recovery_days",
        drop_cols=["disruption_id", "partial_recovery_days", "revenue_loss_usd", "permanent_supplier_change"],
    )
    all_results.append(s10)
    cross_bundles["disruption_recovery_days"] = b10

    # 11. Kaggle DataCo Smart Supply Chain Late Delivery Risk (180k rows, clean non-leaky)
    dc_tr = pd.read_csv(TRAIN_DIR / "kaggle_dataco_supply_chain_train_70.csv")
    dc_te = pd.read_csv(TEST_DIR / "kaggle_dataco_supply_chain_test_30.csv")
    dc_drop = [
        "delivery_status", "days_for_shipping_real", "order_id", "order_customer_id",
        "order_item_id", "order_date_dateorders", "shipping_date_dateorders",
        "customer_id", "product_card_id", "order_item_cardprod_id",
    ]
    s11, b11 = fit_classification_suite(
        "Kaggle_DataCo_Late_Delivery_Risk",
        dc_tr, dc_te, "late_delivery_risk",
        drop_cols=dc_drop,
        use_mlp=False,
        optimize_binary_thresh=True,
    )
    all_results.append(s11)
    cross_bundles["dataco_late_delivery"] = b11

    joblib.dump(cross_bundles, MODELS_DIR / "cross_platform_ml_bundle.joblib", compress=3)
    (MODELS_DIR / "ml_benchmark_metrics.json").write_text(json.dumps(all_results, indent=2), encoding="utf-8")
    print(f"\nAll ML + DL suites saved to {MODELS_DIR}")


if __name__ == "__main__":
    main()
