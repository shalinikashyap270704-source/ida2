"""Production inference engine for Smart Warehouse ML, Deep Learning, and RL models.

Reproduces the exact feature engineering, cross-platform train_70 priors, scaling,
and ensemble weighting from scripts 04, 05, 05b, and 06 with zero feature mismatch.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

import lightgbm  # noqa: F401  # Import before sklearn/joblib on Windows to avoid OpenMP DLL init clash
import xgboost  # noqa: F401
import torch
import torch.nn as nn
import joblib
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = ROOT / "scripts"
CLEAN_DIR = ROOT / "clean data"
TRAIN_DIR = CLEAN_DIR / "train_70"
TEST_DIR = CLEAN_DIR / "test_30"
MODELS_DIR = ROOT / "models"

if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

from importlib import import_module

_m04 = import_module("04_build_fused_warehouse_store")
add_domain_features = _m04.add_domain_features


# ------------------------------------------------------------------------------
# Exact PyTorch Architectures Matching Saved State Dicts
# ------------------------------------------------------------------------------
class ResidualTabularMLP(nn.Module):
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


class DuelingDQN(nn.Module):
    def __init__(self, state_dim: int = 12, n_actions: int = 5) -> None:
        super().__init__()
        self.trunk = nn.Sequential(
            nn.Linear(state_dim, 128),
            nn.LayerNorm(128),
            nn.ReLU(),
            nn.Linear(128, 128),
            nn.ReLU(),
        )
        self.val = nn.Sequential(nn.Linear(128, 64), nn.ReLU(), nn.Linear(64, 1))
        self.adv = nn.Sequential(nn.Linear(128, 64), nn.ReLU(), nn.Linear(64, n_actions))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        h = self.trunk(x)
        v = self.val(h)
        a = self.adv(h)
        return v + (a - a.mean(dim=-1, keepdim=True))


class DisruptionPolicyNet(nn.Module):
    def __init__(self, in_dim: int, n_actions: int) -> None:
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(in_dim, 128),
            nn.ReLU(),
            nn.Linear(128, 64),
            nn.ReLU(),
            nn.Linear(64, n_actions),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.net(x)


class SmartWarehouseInferenceEngine:
    """Holds all loaded ML/DL/RL bundles and train_70 feature lookup tables."""

    def __init__(self) -> None:
        self.ppt_bundle = joblib.load(MODELS_DIR / "ppt_core_ml_bundle.joblib")
        serving_dis_path = MODELS_DIR / "disruption_days_serving.joblib"
        if serving_dis_path.exists():
            self.disruption_days_bundle = joblib.load(serving_dis_path)
        else:
            self.disruption_days_bundle = joblib.load(MODELS_DIR / "cross_platform_ml_bundle.joblib")["disruption_recovery_days"]
        self.mega_bundle = joblib.load(MODELS_DIR / "mega_scale_ml_bundle.joblib")
        self.rl_bundle = joblib.load(MODELS_DIR / "rl_policies_bundle.joblib")

        self.ml_metrics = json.loads((MODELS_DIR / "ml_benchmark_metrics.json").read_text(encoding="utf-8"))
        self.rl_metrics = json.loads((MODELS_DIR / "rl_metrics.json").read_text(encoding="utf-8"))
        self.scaling_curve = json.loads((MODELS_DIR / "scaling_curve_1_93m.json").read_text(encoding="utf-8"))
        self.split_manifest = json.loads((CLEAN_DIR / "cleaning_and_split_manifest.json").read_text(encoding="utf-8"))
        self.fused_meta = json.loads((MODELS_DIR / "fused_feature_store_meta.json").read_text(encoding="utf-8"))

        # Load train_70 & test_30 fused tables for exact lookup priors, medians, & held-out sample explorer
        tr_fused = pd.read_csv(TRAIN_DIR / "fused_warehouse_train_70.csv")
        self.te_fused = pd.read_csv(TEST_DIR / "fused_warehouse_test_30.csv")

        self._build_lookup_tables(tr_fused)
        self._init_neural_nets()
        self.overview_cache = self._build_overview(tr_fused)

    def _build_lookup_tables(self, tr: pd.DataFrame) -> None:
        self.numeric_medians = tr.select_dtypes(include=[np.number]).median().to_dict()
        self.iqr_bounds = {}
        skew_cols = [
            "current_stock_level", "daily_demand", "previous_day_demand",
            "demand_7day_avg", "demand_30day_avg", "incoming_quantity",
            "outgoing_quantity", "backorder_quantity", "inventory_holding_cost",
            "inventory_turnover_ratio", "equipment_downtime_min", "anomaly_score",
        ]
        for c in skew_cols:
            q1, q3 = float(tr[c].quantile(0.25)), float(tr[c].quantile(0.75))
            iqr = max(q3 - q1, 1e-9)
            self.iqr_bounds[c] = (q1 - 1.5 * iqr, q3 + 1.5 * iqr)

        macro_cols = [
            "ext_macro_commodity_stress", "ext_macro_port_congestion",
            "ext_macro_shipping_delay_days", "ext_macro_geo_risk_mean",
            "ext_macro_disruption_rate", "ext_macro_delay_rate",
        ]
        self.macro_ym_map = (
            tr.groupby(["year", "month"])[macro_cols].mean().to_dict(orient="index")
        )
        self.macro_fallback = {c: float(tr[c].mean()) for c in macro_cols}

        cat_cols = [
            "ext_ind_recovery_days", "ext_ind_prod_impact_pct",
            "ext_ind_rev_loss_usd", "ext_ind_perm_change_rate",
            "ext_ret_cat_demand_cv", "ext_ret_cat_mean_discount",
        ]
        self.cat_ext_map = tr.groupby("product_category")[cat_cols].mean().to_dict(orient="index")
        self.cat_fallback = {c: float(tr[c].mean()) for c in cat_cols}

        zone_cols = [
            "ext_zone_hf_stockout_rate", "ext_zone_hf_wastage_pct",
            "ext_zone_hf_fulfilment_pct", "oof_zone_stockout_prior",
        ]
        self.zone_ext_map = tr.groupby("storage_zone")[zone_cols].mean().to_dict(orient="index")
        self.zone_fallback = {c: float(tr[c].mean()) for c in zone_cols}

        self.wh_prior_map = tr.groupby("warehouse_id")["oof_wh_stockout_prior"].mean().to_dict()
        self.wh_prior_fallback = float(tr["oof_wh_stockout_prior"].mean())

        self.sku_prior_map = (
            tr.groupby("product_id")[["oof_sku_understock_prior", "oof_sku_overstock_prior"]]
            .mean()
            .to_dict(orient="index")
        )
        self.sku_prior_fallback = {
            "oof_sku_understock_prior": float(tr["oof_sku_understock_prior"].mean()),
            "oof_sku_overstock_prior": float(tr["oof_sku_overstock_prior"].mean()),
        }

        self.options = {
            "warehouse_id": sorted(tr["warehouse_id"].unique().tolist()),
            "storage_zone": sorted(tr["storage_zone"].unique().tolist()),
            "product_category": sorted(tr["product_category"].unique().tolist()),
            "inventory_class": ["A", "B", "C"],
            "demand_pattern": sorted(tr["demand_pattern"].unique().tolist()),
            "order_priority": ["Low", "Medium", "High", "Urgent"],
            "disruption_type": self.rl_bundle["disruption_bandit"]["ohe"].categories_[0].tolist(),
            "industry": self.rl_bundle["disruption_bandit"]["ohe"].categories_[1].tolist(),
            "supplier_region": self.rl_bundle["disruption_bandit"]["ohe"].categories_[2].tolist(),
            "supplier_size": self.rl_bundle["disruption_bandit"]["ohe"].categories_[3].tolist(),
        }

    def _init_neural_nets(self) -> None:
        # PPT Residual MLPs
        self.ppt_mlps: dict[str, tuple[ResidualTabularMLP, Any]] = {}
        for key in ("inventory_status_full", "inventory_status_strict", "stockout_event"):
            art = self.ppt_bundle[key].get("mlp")
            if art:
                net = ResidualTabularMLP(art["in_dim"], art["n_classes"])
                net.load_state_dict(art["state_dict"])
                net.eval()
                self.ppt_mlps[key] = (net, art["scaler"])

        # Mega MLPs
        self.mega_mlps: dict[str, tuple[MegaTabularMLP, Any]] = {}
        for key in ("full_backorders_1_9m", "unified_mega_warehouse_risk"):
            art = self.mega_bundle[key].get("mlp")
            if art:
                net = MegaTabularMLP(art["in_dim"], 2)
                net.load_state_dict(art["state_dict"])
                net.eval()
                self.mega_mlps[key] = (net, art["scaler"])

        # RL Module 1: Dueling Double-DQN
        mdp = self.rl_bundle["mdp"]
        self.dqn = DuelingDQN(12, len(mdp["action_names"]))
        self.dqn.load_state_dict(mdp["dqn_state_dict"])
        self.dqn.eval()
        self.dqn_actions = mdp["action_names"]

        # RL Module 2: Disruption Recovery Policy Net
        db = self.rl_bundle["disruption_bandit"]
        self.dis_pol = DisruptionPolicyNet(db["in_dim"], len(db["actions"]))
        self.dis_pol.load_state_dict(db["policy_state_dict"])
        self.dis_pol.eval()
        self.dis_actions = db["actions"]

    def _build_overview(self, tr: pd.DataFrame) -> dict[str, Any]:
        full_ppt = pd.concat([tr, self.te_fused], ignore_index=True)
        wh_summary = (
            full_ppt.groupby(["warehouse_id", "inventory_status"]).size().unstack(fill_value=0).reset_index().to_dict(orient="records")
        )
        zone_summary = (
            full_ppt.groupby(["storage_zone", "inventory_status"]).size().unstack(fill_value=0).reset_index().to_dict(orient="records")
        )
        status_counts = full_ppt["inventory_status"].value_counts().to_dict()
        return {
            "totals": {
                "raw_files": 45,
                "raw_rows": 7714053,
                "active_datasets": len(self.split_manifest["datasets"]),
                "clean_rows": self.split_manifest["total_clean_rows_active"],
                "train_70_rows": self.split_manifest["total_train_70_rows"],
                "test_30_rows": self.split_manifest["total_test_30_rows"],
                "unified_mega_rows": self.fused_meta["unified_mega_warehouse_risk"]["total_rows"],
                "benchmarked_tasks": len(self.ml_metrics),
                "rl_modules": 3,
            },
            "ppt_insights": {
                "non_optimal_pct": round(float(100.0 * (full_ppt["inventory_status"] != "Optimal").mean()), 2),
                "stockout_events": int(full_ppt["stockout_event"].sum()),
                "stockout_positive_stock": int(full_ppt["stockout_with_positive_stock_flag"].sum()),
                "overstock_avg_holding_cost": round(float(full_ppt.loc[full_ppt["inventory_status"] == "Overstock", "inventory_holding_cost"].mean()), 2),
                "optimal_avg_holding_cost": round(float(full_ppt.loc[full_ppt["inventory_status"] == "Optimal", "inventory_holding_cost"].mean()), 2),
                "status_counts": status_counts,
                "warehouse_breakdown": wh_summary,
                "zone_breakdown": zone_summary,
            },
            "datasets": self.split_manifest["datasets"],
            "ml_metrics": [
                {
                    "task": m["task"],
                    "type": m["type"],
                    "train_rows": m["train_rows"],
                    "test_rows": m["test_rows"],
                    "n_features": m["n_features"],
                    "ensemble": m["ensemble"],
                    "top_drivers": m["top_drivers"][:10],
                }
                for m in self.ml_metrics
            ],
            "scaling_curve": self.scaling_curve,
            "rl_metrics": self.rl_metrics,
            "options": self.options,
        }

    def get_sample_test_records(self, limit_per_status: int = 2) -> list[dict[str, Any]]:
        samples = []
        for status in ("Optimal", "Understock", "Overstock"):
            sub = self.te_fused[self.te_fused["inventory_status"] == status]
            if status == "Understock":
                so = sub[sub["stockout_event"] == 1].head(1)
                non_so = sub[sub["stockout_event"] == 0].head(max(limit_per_status - 1, 1))
                picked = pd.concat([so, non_so], ignore_index=True)
            else:
                picked = sub.head(limit_per_status)
            for _, r in picked.iterrows():
                samples.append({
                    "label": f"{r['record_id']} — {r['warehouse_id']} / {r['storage_zone']} ({r['inventory_status']}" + (" + STOCKOUT" if r["stockout_event"] == 1 else "") + ")",
                    "actual_inventory_status": str(r["inventory_status"]),
                    "actual_stockout_event": int(r["stockout_event"]),
                    "actual_daily_demand": int(r["daily_demand"]),
                    "actual_optimization_action": str(r["optimization_action"]),
                    "inputs": {
                        "warehouse_id": str(r["warehouse_id"]),
                        "storage_zone": str(r["storage_zone"]),
                        "product_id": str(r["product_id"]),
                        "product_category": str(r["product_category"]),
                        "inventory_class": str(r["inventory_class"]),
                        "demand_pattern": str(r["demand_pattern"]),
                        "order_priority": str(r["order_priority"]),
                        "current_stock_level": int(r["current_stock_level"]),
                        "minimum_stock_level": int(r["minimum_stock_level"]),
                        "maximum_stock_capacity": int(r["maximum_stock_capacity"]),
                        "reorder_point": int(r["reorder_point"]),
                        "reorder_quantity": int(r["reorder_quantity"]),
                        "daily_demand": int(r["daily_demand"]),
                        "previous_day_demand": int(r["previous_day_demand"]),
                        "demand_7day_avg": float(r["demand_7day_avg"]),
                        "demand_30day_avg": float(r["demand_30day_avg"]),
                        "forecasted_demand": float(r["forecasted_demand"]),
                        "incoming_quantity": int(r["incoming_quantity"]),
                        "outgoing_quantity": int(r["outgoing_quantity"]),
                        "order_count": int(r["order_count"]),
                        "supplier_lead_time_days": round(float(r["supplier_lead_time_days"]), 2),
                        "unit_product_cost": float(r["unit_product_cost"]),
                        "anomaly_score": float(r["anomaly_score"]),
                        "equipment_downtime_min": float(r["equipment_downtime_min"]),
                        "rfid_tracking_accuracy": float(r["rfid_tracking_accuracy"]),
                        "rfid_mismatch_count": int(r["rfid_mismatch_count"]),
                        "month": int(r["month"]),
                        "year": int(r["year"]),
                        "hour": int(r["hour"]),
                        "day_of_week": int(r["day_of_week"]),
                        "auto_derive_kpis": False,
                        "shelf_occupancy_pct": float(r["shelf_occupancy_pct"]),
                        "storage_utilization_pct": float(r["storage_utilization_pct"]),
                        "inventory_holding_cost": float(r["inventory_holding_cost"]),
                        "inventory_turnover_ratio": float(r["inventory_turnover_ratio"]),
                        "layout_utilization_score": float(r["layout_utilization_score"]),
                        "smart_shelf_weight": float(r["smart_shelf_weight"]),
                    },
                })
        return samples

    def _prepare_ppt_feature_row(self, payload: dict[str, Any]) -> tuple[pd.DataFrame, dict[str, Any]]:
        """Build 100% of the 123 fused features in exact training order."""
        med = self.numeric_medians
        max_cap = max(int(payload.get("maximum_stock_capacity", 5000)), 100)
        min_lvl = max(int(payload.get("minimum_stock_level", 400)), 1)
        raw_reord = max(int(payload.get("reorder_point", 750)), 1)
        reorder_corrected = int(raw_reord < min_lvl)
        reord = max(raw_reord, min_lvl)
        cur = int(np.clip(int(payload.get("current_stock_level", 2200)), 0, max_cap))

        dem = max(int(payload.get("daily_demand", 250)), 1)
        prev_dem = max(int(payload.get("previous_day_demand", dem)), 1)
        dem7 = max(float(payload.get("demand_7day_avg", dem)), 1.0)
        dem30 = max(float(payload.get("demand_30day_avg", dem)), 1.0)
        f_dem = max(float(payload.get("forecasted_demand", dem)), 1.0)
        unit_cost = max(float(payload.get("unit_product_cost", med["unit_product_cost"])), 0.5)

        occ_pct = float(np.clip(100.0 * cur / max_cap, 0.0, 100.0))
        auto_kpis = bool(payload.get("auto_derive_kpis", True))
        if auto_kpis:
            shelf_occ = occ_pct
            stor_util = float(np.clip(occ_pct + (min_lvl / max_cap) * 6.0, 0.0, 100.0))
            layout_util = float(np.clip(50.0 + 0.45 * occ_pct, 0.0, 100.0))
            hold_cost = float(round(cur * unit_cost * 0.00055 * (1.55 if occ_pct > 75.0 else 1.0), 2))
            turnover = float(np.clip((dem * 30.0 / max(cur, 1)) * 0.59, 0.01, 12.0))
            shelf_wt = float(round(cur * 0.45, 2))
        else:
            shelf_occ = float(np.clip(payload.get("shelf_occupancy_pct", occ_pct), 0.0, 100.0))
            stor_util = float(np.clip(payload.get("storage_utilization_pct", occ_pct), 0.0, 100.0))
            layout_util = float(np.clip(payload.get("layout_utilization_score", med["layout_utilization_score"]), 0.0, 100.0))
            hold_cost = float(max(payload.get("inventory_holding_cost", cur * unit_cost * 0.00055), 0.0))
            turnover = float(np.clip(payload.get("inventory_turnover_ratio", med["inventory_turnover_ratio"]), 0.0, 12.0))
            shelf_wt = float(max(payload.get("smart_shelf_weight", cur * 0.45), 0.0))

        year = int(payload.get("year", 2025))
        month = int(np.clip(int(payload.get("month", 6)), 1, 12))
        dow = int(np.clip(int(payload.get("day_of_week", 2)), 0, 6))
        hour = int(np.clip(int(payload.get("hour", 10)), 0, 23))
        wh_id = str(payload.get("warehouse_id", "WH_04"))
        zone = str(payload.get("storage_zone", "Ambient"))
        cat = str(payload.get("product_category", "Electronics"))
        prod_id = str(payload.get("product_id", "SKU_0001"))

        base: dict[str, Any] = {
            "record_id": "LIVE_REQ",
            "timestamp": f"{year:04d}-{month:02d}-15 {hour:02d}:00:00",
            "warehouse_id": wh_id,
            "storage_zone": zone,
            "product_id": prod_id,
            "product_category": cat,
            "inventory_class": str(payload.get("inventory_class", "A")),
            "current_stock_level": cur,
            "minimum_stock_level": min_lvl,
            "maximum_stock_capacity": max_cap,
            "reorder_point": reord,
            "reorder_quantity": max(int(payload.get("reorder_quantity", med["reorder_quantity"])), 0),
            "daily_demand": dem,
            "previous_day_demand": prev_dem,
            "demand_7day_avg": dem7,
            "demand_30day_avg": dem30,
            "forecasted_demand": f_dem,
            "demand_pattern": str(payload.get("demand_pattern", "Stable")),
            "incoming_quantity": max(int(payload.get("incoming_quantity", med["incoming_quantity"])), 0),
            "outgoing_quantity": max(int(payload.get("outgoing_quantity", dem)), 0),
            "order_count": max(int(payload.get("order_count", med["order_count"])), 0),
            "backorder_quantity": 0,
            "stockout_event": 0,
            "supplier_lead_time_days": max(float(payload.get("supplier_lead_time_days", med["supplier_lead_time_days"])), 0.5),
            "unit_product_cost": unit_cost,
            "inventory_holding_cost": hold_cost,
            "inventory_turnover_ratio": turnover,
            "rfid_scan_count": max(int(payload.get("rfid_scan_count", med["rfid_scan_count"])), 1),
            "rfid_tracking_accuracy": float(np.clip(payload.get("rfid_tracking_accuracy", med["rfid_tracking_accuracy"]), 0.0, 100.0)),
            "rfid_mismatch_count": max(int(payload.get("rfid_mismatch_count", med["rfid_mismatch_count"])), 0),
            "smart_shelf_weight": shelf_wt,
            "shelf_occupancy_pct": shelf_occ,
            "storage_utilization_pct": stor_util,
            "temperature_c": float(payload.get("temperature_c", med["temperature_c"])),
            "humidity_pct": float(np.clip(payload.get("humidity_pct", med["humidity_pct"]), 0.0, 100.0)),
            "light_intensity_lux": float(med["light_intensity_lux"]),
            "amr_id": "AMR_001",
            "amr_distance_travelled_m": float(med["amr_distance_travelled_m"]),
            "amr_task_count": int(med["amr_task_count"]),
            "amr_battery_level_pct": float(np.clip(payload.get("amr_battery_level_pct", med["amr_battery_level_pct"]), 0.0, 100.0)),
            "robot_navigation_time_min": float(med["robot_navigation_time_min"]),
            "picking_time_min": float(med["picking_time_min"]),
            "packing_time_min": float(med["packing_time_min"]),
            "order_fulfillment_time_min": float(med["order_fulfillment_time_min"]),
            "route_distance_m": float(med["route_distance_m"]),
            "route_efficiency_score": float(med["route_efficiency_score"]),
            "layout_utilization_score": layout_util,
            "equipment_downtime_min": float(max(payload.get("equipment_downtime_min", med["equipment_downtime_min"]), 0.0)),
            "energy_consumption_kwh": float(med["energy_consumption_kwh"]),
            "order_priority": str(payload.get("order_priority", "Medium")),
            "anomaly_score": float(np.clip(payload.get("anomaly_score", med["anomaly_score"]), 0.0, 1.0)),
            "anomaly_status": "Normal",
            "optimization_action": "No_Action",
            "inventory_status": "Optimal",
            "year": year,
            "month": month,
            "day": 15,
            "day_of_week": dow,
            "hour": hour,
            "is_weekend": int(dow >= 5),
            "reorder_point_corrected_flag": reorder_corrected,
            "stockout_with_positive_stock_flag": 0,
            "outlier_flag_count": 0,
        }

        out_cnt = 0
        for col, (lo, hi) in self.iqr_bounds.items():
            v = float(base[col])
            if v < lo or v > hi:
                out_cnt += 1
        base["outlier_flag_count"] = out_cnt

        df_feat = add_domain_features(pd.DataFrame([base]))

        # Attach exact cross-platform & OOF priors from train_70 maps
        macro_vals = self.macro_ym_map.get((year, month), self.macro_fallback)
        for k, v in macro_vals.items():
            df_feat[k] = float(v)
        cat_vals = self.cat_ext_map.get(cat, self.cat_fallback)
        for k, v in cat_vals.items():
            df_feat[k] = float(v)
        zone_vals = self.zone_ext_map.get(zone, self.zone_fallback)
        for k, v in zone_vals.items():
            df_feat[k] = float(v)
        df_feat["oof_wh_stockout_prior"] = float(self.wh_prior_map.get(wh_id, self.wh_prior_fallback))
        sku_vals = self.sku_prior_map.get(prod_id, self.sku_prior_fallback)
        df_feat["oof_sku_understock_prior"] = float(sku_vals["oof_sku_understock_prior"])
        df_feat["oof_sku_overstock_prior"] = float(sku_vals["oof_sku_overstock_prior"])

        summary_snapshot = {
            "stock_to_max_pct": round(float(df_feat["stock_to_max_ratio"].iloc[0] * 100.0), 2),
            "stock_to_reorder_ratio": round(float(df_feat["stock_to_reorder_ratio"].iloc[0]), 3),
            "days_of_supply": round(float(df_feat["days_of_supply"].iloc[0]), 2),
            "lead_time_coverage": round(float(df_feat["lead_time_coverage"].iloc[0]), 3),
            "net_stock_flow": int(df_feat["net_stock_flow"].iloc[0]),
            "estimated_holding_cost": round(hold_cost, 2),
            "reorder_point_corrected": bool(reorder_corrected),
            "auto_derived_kpis": auto_kpis,
        }
        return df_feat, summary_snapshot

    def _run_ppt_classifier(self, key: str, df_feat: pd.DataFrame) -> dict[str, Any]:
        b = self.ppt_bundle[key]
        X = df_feat[b["feature_cols"]].copy()
        for c in b["cat_cols"]:
            X[c] = X[c].astype(str)
        if b["cat_cols"]:
            X[b["cat_cols"]] = b["encoder"].transform(X[b["cat_cols"]])
        X_arr = X.to_numpy(dtype=np.float32)

        classes = b["label_encoder"].classes_.tolist()
        ens_proba = np.zeros(len(classes), dtype=np.float64)
        per_model = {}
        for name, mdl in b["models"].items():
            p = mdl.predict_proba(X_arr)[0]
            ens_proba += b["weights"][name] * p
            per_model[name] = {
                "prediction": str(classes[int(np.argmax(p))]),
                "confidence": round(float(np.max(p)), 4),
            }
        if key in self.ppt_mlps:
            net, sc = self.ppt_mlps[key]
            X_s = sc.transform(np.nan_to_num(X_arr, 0.0)).astype(np.float32)
            with torch.no_grad():
                p_mlp = torch.softmax(net(torch.from_numpy(X_s)), dim=1).numpy()[0]
            ens_proba += b["weights"]["PyTorch_ResMLP"] * p_mlp
            per_model["PyTorch_ResMLP"] = {
                "prediction": str(classes[int(np.argmax(p_mlp))]),
                "confidence": round(float(np.max(p_mlp)), 4),
            }

        ens_proba = ens_proba / max(ens_proba.sum(), 1e-9)
        if len(classes) == 2:
            th = float(b.get("threshold", 0.5))
            idx = 1 if ens_proba[1] >= th else 0
        else:
            idx = int(np.argmax(ens_proba))
        return {
            "prediction": str(classes[idx]),
            "probabilities": {str(classes[i]): round(float(ens_proba[i]), 4) for i in range(len(classes))},
            "per_model_votes": per_model,
        }

    def predict_warehouse(self, payload: dict[str, Any]) -> dict[str, Any]:
        df_feat, snap = self._prepare_ppt_feature_row(payload)
        status_full = self._run_ppt_classifier("inventory_status_full", df_feat)
        status_strict = self._run_ppt_classifier("inventory_status_strict", df_feat)
        stockout = self._run_ppt_classifier("stockout_event", df_feat)

        # Daily demand regression
        b_dem = self.ppt_bundle["daily_demand"]
        Xd = df_feat[b_dem["feature_cols"]].copy()
        for c in b_dem["cat_cols"]:
            Xd[c] = Xd[c].astype(str)
        if b_dem["cat_cols"]:
            Xd[b_dem["cat_cols"]] = b_dem["encoder"].transform(Xd[b_dem["cat_cols"]])
        Xd_arr = Xd.to_numpy(dtype=np.float32)
        pred_demand = float(sum(b_dem["weights"][k] * b_dem["models"][k].predict(Xd_arr)[0] for k in b_dem["weights"]))

        # PyTorch Dueling Double-DQN RL Recommendation (exact 12-dim state from 06_train_rl_allocation_recovery.py)
        r = df_feat.iloc[0]
        inv_map = {"A": 1.0, "B": 0.6, "C": 0.3}
        prio_map = {"Low": 0.25, "Medium": 0.5, "High": 0.75, "Urgent": 1.0}
        max_cap = float(max(r["maximum_stock_capacity"], 200.0))
        min_lvl = float(max(r["minimum_stock_level"], 20.0))
        reord = float(max(r["reorder_point"], min_lvl))
        cur = float(r["current_stock_level"])
        dem = float(max(r["daily_demand"], 10.0))
        lead_disc = int(np.clip(round(float(r["supplier_lead_time_days"]) / 3.0), 2, 10))
        disrupted = bool(payload.get("disruption_active", False) or float(r["anomaly_score"]) >= 0.45 or stockout["prediction"] == "1")
        eff_dem = dem * (1.75 if disrupted else 1.0)
        state = np.array([
            cur / max_cap,
            min(cur / reord, 3.0) / 3.0,
            min(cur / min_lvl, 5.0) / 5.0,
            min(cur / dem, 30.0) / 30.0,
            min(float(r["incoming_quantity"]) / max_cap, 1.0),
            min(eff_dem / max_cap, 1.0),
            float(np.clip(r["anomaly_score"], 0.0, 1.0)),
            float(np.clip(r["equipment_downtime_min"], 0.0, 60.0)) / 60.0,
            lead_disc / 10.0,
            inv_map.get(str(r["inventory_class"]), 0.6),
            prio_map.get(str(r["order_priority"]), 0.5),
            1.0 if disrupted else 0.0,
        ], dtype=np.float32)

        with torch.no_grad():
            q_vals = self.dqn(torch.from_numpy(state).unsqueeze(0))[0].numpy()
        best_a = int(np.argmax(q_vals))
        rl_action = self.dqn_actions[best_a]

        reord_qty = float(r["reorder_quantity"])
        if best_a == 1:
            rec_qty = int(round(min(reord_qty, max(max_cap * 0.65 - cur, 0.0))))
        elif best_a == 2:
            rec_qty = int(round(min(reord_qty * 1.5, max(max_cap * 0.72 - cur, 0.0))))
        elif best_a == 3:
            rec_qty = int(round(min(max(reord_qty, 0.50 * max_cap - cur), max(max_cap * 0.70 - cur, 0.0))))
        elif best_a == 4:
            rec_qty = -int(round(max(0.30 * (cur - 0.50 * max_cap), 0.0)))
        else:
            rec_qty = 0

        # Explainability drivers (from LightGBM gain top drivers intersected with current state)
        drivers = [
            {
                "feature": "shelf_occupancy_pct",
                "value": round(float(r["shelf_occupancy_pct"]), 2),
                "context": f"{snap['stock_to_max_pct']}% of capacity",
            },
            {
                "feature": "stock_to_reorder_ratio",
                "value": snap["stock_to_reorder_ratio"],
                "context": "Below reorder point" if cur <= reord else "Above reorder point",
            },
            {
                "feature": "days_of_supply",
                "value": snap["days_of_supply"],
                "context": f"{snap['days_of_supply']} days at {dem} units/day",
            },
            {
                "feature": "lead_time_coverage",
                "value": snap["lead_time_coverage"],
                "context": f"Covers {snap['lead_time_coverage']}x lead-time demand",
            },
            {
                "feature": "anomaly_score",
                "value": round(float(r["anomaly_score"]), 3),
                "context": "Elevated disruption/sensor risk" if float(r["anomaly_score"]) >= 0.35 else "Normal operating signal",
            },
        ]

        return {
            "inventory_status_full": status_full,
            "inventory_status_strict": status_strict,
            "stockout_early_warning": {
                "risk_alert": stockout["prediction"] == "1",
                "stockout_probability": stockout["probabilities"].get("1", 0.0),
                "per_model_votes": stockout["per_model_votes"],
            },
            "predicted_daily_demand": round(pred_demand, 2),
            "rl_recommendation": {
                "recommended_action": rl_action,
                "recommended_unit_delta": rec_qty,
                "disruption_regime_detected": disrupted,
                "q_values": {self.dqn_actions[i]: round(float(q_vals[i]), 3) for i in range(len(self.dqn_actions))},
            },
            "engineered_snapshot": snap,
            "key_drivers": drivers,
        }

    def predict_disruption_recovery(self, payload: dict[str, Any]) -> dict[str, Any]:
        db = self.rl_bundle["disruption_bandit"]
        b_days = self.disruption_days_bundle

        ctx_df = pd.DataFrame([{
            "disruption_type": str(payload.get("disruption_type", "Port Congestion")),
            "industry": str(payload.get("industry", "Electronics")),
            "supplier_region": str(payload.get("supplier_region", "Asia-Pacific")),
            "supplier_size": str(payload.get("supplier_size", "Medium")),
            "supplier_tier": int(payload.get("supplier_tier", 1)),
            "has_backup_supplier": int(bool(payload.get("has_backup_supplier", True))),
            "disruption_severity": int(payload.get("disruption_severity", 3)),
            "production_impact_pct": float(payload.get("production_impact_pct", 35.0)),
        }])
        X_ctx = np.hstack([
            db["ohe"].transform(ctx_df[db["ctx_cats"]]),
            db["scaler"].transform(ctx_df[db["ctx_nums"]]),
        ]).astype(np.float32)

        with torch.no_grad():
            probs = torch.softmax(self.dis_pol(torch.from_numpy(X_ctx)), dim=1).numpy()[0]

        resp_days = int(payload.get("response_time_days", 5))
        strategy_eval = []
        for i, act in enumerate(self.dis_actions):
            row_df = pd.DataFrame([{
                "disruption_type": ctx_df["disruption_type"].iloc[0],
                "industry": ctx_df["industry"].iloc[0],
                "supplier_tier": int(ctx_df["supplier_tier"].iloc[0]),
                "supplier_region": ctx_df["supplier_region"].iloc[0],
                "supplier_size": ctx_df["supplier_size"].iloc[0],
                "has_backup_supplier": int(ctx_df["has_backup_supplier"].iloc[0]),
                "disruption_severity": int(ctx_df["disruption_severity"].iloc[0]),
                "production_impact_pct": float(ctx_df["production_impact_pct"].iloc[0]),
                "response_type": act,
                "response_time_days": resp_days,
            }])
            X_d = row_df[b_days["feature_cols"]].copy()
            for c in b_days["cat_cols"]:
                X_d[c] = X_d[c].astype(str)
            if b_days["cat_cols"]:
                X_d[b_days["cat_cols"]] = b_days["encoder"].transform(X_d[b_days["cat_cols"]])
            Xd_arr = X_d.to_numpy(dtype=np.float32)
            pred_days = float(sum(b_days["weights"][k] * b_days["models"][k].predict(Xd_arr)[0] for k in b_days["weights"]))
            strategy_eval.append({
                "strategy": act,
                "rl_policy_score": round(float(probs[i]), 4),
                "predicted_full_recovery_days": round(max(pred_days, 1.0), 1),
            })

        best_rl = max(strategy_eval, key=lambda x: x["rl_policy_score"])
        fastest = min(strategy_eval, key=lambda x: x["predicted_full_recovery_days"])
        return {
            "rl_recommended_strategy": best_rl["strategy"],
            "fastest_predicted_strategy": fastest["strategy"],
            "strategies": sorted(strategy_eval, key=lambda x: x["rl_policy_score"], reverse=True),
        }

    def predict_backorder_and_unified(self, payload: dict[str, Any]) -> dict[str, Any]:
        # 1. Full 1.93M Product Backorder Model (exact 29 features including ratios)
        nat_inv = float(payload.get("national_inv", 25.0))
        lead_t = float(payload.get("lead_time", 8.0))
        transit = float(payload.get("in_transit_qty", 0.0))
        f3 = float(payload.get("forecast_3_month", 120.0))
        f6 = float(payload.get("forecast_6_month", f3 * 2.0))
        f9 = float(payload.get("forecast_9_month", f3 * 3.0))
        s1 = float(payload.get("sales_1_month", 45.0))
        s3 = float(payload.get("sales_3_month", s1 * 3.0))
        s6 = float(payload.get("sales_6_month", s1 * 6.0))
        s9 = float(payload.get("sales_9_month", s1 * 9.0))
        min_b = float(payload.get("min_bank", 15.0))
        p6 = float(payload.get("perf_6_month_avg", 0.85))
        p12 = float(payload.get("perf_12_month_avg", 0.85))

        s1_safe = max(s1, 0.1)
        f3_safe = max(f3, 0.1)
        bo_row = pd.DataFrame([{
            "national_inv": nat_inv,
            "lead_time": lead_t,
            "in_transit_qty": transit,
            "forecast_3_month": f3,
            "forecast_6_month": f6,
            "forecast_9_month": f9,
            "sales_1_month": s1,
            "sales_3_month": s3,
            "sales_6_month": s6,
            "sales_9_month": s9,
            "min_bank": min_b,
            "potential_issue": int(bool(payload.get("potential_issue", False))),
            "pieces_past_due": float(payload.get("pieces_past_due", 0.0)),
            "perf_6_month_avg": p6,
            "perf_12_month_avg": p12,
            "local_bo_qty": float(payload.get("local_bo_qty", 0.0)),
            "deck_risk": int(bool(payload.get("deck_risk", False))),
            "oe_constraint": int(bool(payload.get("oe_constraint", False))),
            "ppap_risk": int(bool(payload.get("ppap_risk", False))),
            "stop_auto_buy": int(bool(payload.get("stop_auto_buy", False))),
            "rev_stop": int(bool(payload.get("rev_stop", False))),
            "lead_time_missing_flag": 0,
            "perf_6_missing_flag": 0,
            "perf_12_missing_flag": 0,
            "negative_inventory_flag": int(nat_inv < 0),
            "inv_to_sales_1m": float(np.clip(nat_inv / s1_safe, -500, 1e4)),
            "inv_to_forecast_3m": float(np.clip(nat_inv / f3_safe, -500, 1e4)),
            "inv_plus_transit_to_sales_1m": float(np.clip((nat_inv + transit) / s1_safe, -500, 1e4)),
            "sales_momentum_1_3": float(np.clip((s1 * 3.0) / max(s3, 0.1), 0, 100)),
        }])

        b_bo = self.mega_bundle["full_backorders_1_9m"]
        Xb = bo_row[b_bo["feature_cols"]].to_numpy(dtype=np.float32)
        p_bo = 0.0
        for name, mdl in b_bo["models"].items():
            p_bo += b_bo["weights"][name] * float(mdl.predict_proba(Xb)[0, 1])
        if "full_backorders_1_9m" in self.mega_mlps:
            net, sc = self.mega_mlps["full_backorders_1_9m"]
            with torch.no_grad():
                pm = torch.softmax(net(torch.from_numpy(sc.transform(Xb).astype(np.float32))), dim=1).numpy()[0, 1]
            p_bo += b_bo["weights"]["PyTorch_MegaMLP"] * float(pm)

        # 2. Unified 2.01M Mega Warehouse Risk Model
        daily_dem = max(s1 / 30.0, 0.01)
        f_dem = max(f3 / 90.0, 0.01)
        buf = max(min_b, 1.0)
        uni_row = pd.DataFrame([{
            "platform": str(payload.get("platform", "Full_Backorders_1_9M")),
            "current_stock": nat_inv,
            "daily_demand": daily_dem,
            "forecast_demand": f_dem,
            "lead_time_days": lead_t,
            "in_transit_qty": transit,
            "min_buffer_qty": min_b,
            "stock_to_daily_demand": float(np.clip(nat_inv / daily_dem, -1000.0, 1e5)),
            "stock_to_forecast_days": float(np.clip(nat_inv / f_dem, -1000.0, 1e5)),
            "stock_plus_transit_days": float(np.clip((nat_inv + transit) / daily_dem, -1000.0, 1e5)),
            "stock_to_buffer_ratio": float(np.clip(nat_inv / buf, -100.0, 1e4)),
            "lead_time_demand_gap": float(nat_inv - daily_dem * lead_t),
            "is_negative_stock": int(nat_inv < 0),
        }])
        b_uni = self.mega_bundle["unified_mega_warehouse_risk"]
        Xu = uni_row[b_uni["feature_cols"]].copy()
        for c in b_uni["cat_cols"]:
            Xu[c] = Xu[c].astype(str)
        if b_uni["cat_cols"]:
            Xu[b_uni["cat_cols"]] = b_uni["encoder"].transform(Xu[b_uni["cat_cols"]])
        Xu_arr = Xu.to_numpy(dtype=np.float32)
        p_uni = 0.0
        for name, mdl in b_uni["models"].items():
            p_uni += b_uni["weights"][name] * float(mdl.predict_proba(Xu_arr)[0, 1])
        if "unified_mega_warehouse_risk" in self.mega_mlps:
            net_u, sc_u = self.mega_mlps["unified_mega_warehouse_risk"]
            with torch.no_grad():
                pm_u = torch.softmax(net_u(torch.from_numpy(sc_u.transform(Xu_arr).astype(np.float32))), dim=1).numpy()[0, 1]
            p_uni += b_uni["weights"]["PyTorch_MegaMLP"] * float(pm_u)

        return {
            "backorder_1_93m_probability": round(p_bo, 4),
            "backorder_1_93m_alert": p_bo >= float(b_bo["threshold"]),
            "backorder_threshold": float(b_bo["threshold"]),
            "unified_2_01m_risk_probability": round(p_uni, 4),
            "unified_2_01m_risk_alert": p_uni >= float(b_uni["threshold"]),
            "unified_threshold": float(b_uni["threshold"]),
            "ratios": {
                "inv_to_sales_1m": round(float(bo_row["inv_to_sales_1m"].iloc[0]), 3),
                "inv_to_forecast_3m": round(float(bo_row["inv_to_forecast_3m"].iloc[0]), 3),
                "days_of_stock_cover": round(float(uni_row["stock_to_daily_demand"].iloc[0]), 2),
            },
        }

    def simulate_rl_episode(self, payload: dict[str, Any]) -> dict[str, Any]:
        """Run a live 30-day episode comparing PyTorch Double-DQN RL vs Traditional WMS Reorder Rule."""
        from importlib import import_module
        _m06 = import_module("06_train_rl_allocation_recovery")
        SmartWarehouseEnv = _m06.SmartWarehouseEnv

        df_feat, _ = self._prepare_ppt_feature_row(payload)
        inject_dis = bool(payload.get("disruption_active", True))
        seed = int(payload.get("seed", 123))

        def run_one(policy_kind: str) -> dict[str, Any]:
            env = SmartWarehouseEnv(df_feat, horizon=30, seed=seed)
            s = env.reset(row_idx=0, inject_disruption=inject_dis)
            traj = []
            tot_cost, stockouts = 0.0, 0
            for day in range(1, 31):
                if policy_kind == "dqn":
                    with torch.no_grad():
                        a = int(self.dqn(torch.from_numpy(s).unsqueeze(0)).argmax(dim=1).item())
                else:
                    a = 1 if (env.stock <= env.reorder_pt and env._pending_qty() == 0) else 0
                s, _, _, info = env.step(a)
                tot_cost += info["total_cost"]
                stockouts += info["is_stockout"]
                traj.append({
                    "day": day,
                    "stock": round(env.stock, 1),
                    "demand": round(info["demand"], 1),
                    "daily_cost": round(info["total_cost"], 2),
                    "action": self.dqn_actions[a],
                    "stockout": bool(info["is_stockout"]),
                })
            return {
                "total_30d_cost": round(tot_cost, 2),
                "mean_daily_cost": round(tot_cost / 30.0, 2),
                "stockout_days": int(stockouts),
                "trajectory": traj,
            }

        dqn_res = run_one("dqn")
        wms_res = run_one("wms")
        savings_pct = 100.0 * (wms_res["total_30d_cost"] - dqn_res["total_30d_cost"]) / max(wms_res["total_30d_cost"], 1.0)
        return {
            "dqn_rl": dqn_res,
            "static_wms": wms_res,
            "cost_savings_pct": round(savings_pct, 2),
            "stockout_days_saved": int(wms_res["stockout_days"] - dqn_res["stockout_days"]),
        }
