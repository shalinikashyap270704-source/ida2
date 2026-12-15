"""Build the Cross-Platform Fused Smart Warehouse Feature Store strictly from train_70 / test_30 splits.

All cross-platform priors, macro-disruption joins, and Bayesian out-of-fold encodings are computed
STRICTLY from 'clean data/train_70/' and applied cleanly to 'clean data/test_30/' with zero leakage.
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.model_selection import StratifiedKFold

ROOT = Path(__file__).resolve().parent.parent
CLEAN_DIR = ROOT / "clean data"
TRAIN_DIR = CLEAN_DIR / "train_70"
TEST_DIR = CLEAN_DIR / "test_30"
MODELS_DIR = ROOT / "models"
MODELS_DIR.mkdir(parents=True, exist_ok=True)


def add_domain_features(df: pd.DataFrame) -> pd.DataFrame:
    """Purely row-level domain & physical warehouse engineering (zero target leakage)."""
    out = df.copy()
    max_cap = out["maximum_stock_capacity"].clip(lower=1)
    min_lvl = out["minimum_stock_level"].clip(lower=1)
    reord = out["reorder_point"].clip(lower=1)
    dem = out["daily_demand"].clip(lower=1)
    dem7 = out["demand_7day_avg"].clip(lower=1)
    dem30 = out["demand_30day_avg"].clip(lower=1)
    f_dem = out["forecasted_demand"].clip(lower=1)
    cur = out["current_stock_level"]

    # Core inventory balance geometry
    out["stock_to_max_ratio"] = cur / max_cap
    out["stock_to_min_ratio"] = cur / min_lvl
    out["stock_to_reorder_ratio"] = cur / reord
    out["reorder_to_max_ratio"] = reord / max_cap
    out["min_to_max_ratio"] = min_lvl / max_cap
    out["headroom_to_max"] = out["maximum_stock_capacity"] - cur
    out["reorder_slack"] = cur - out["reorder_point"]
    out["min_slack"] = cur - out["minimum_stock_level"]
    out["is_below_reorder"] = (cur <= out["reorder_point"]).astype(int)
    out["is_below_min"] = (cur < out["minimum_stock_level"]).astype(int)
    out["is_above_75pct_cap"] = (out["stock_to_max_ratio"] > 0.75).astype(int)

    # Supply coverage & flow dynamics
    out["days_of_supply"] = cur / dem
    out["days_of_supply_7d"] = cur / dem7
    out["days_of_supply_30d"] = cur / dem30
    out["lead_time_demand"] = out["daily_demand"] * out["supplier_lead_time_days"]
    out["lead_time_coverage"] = cur / out["lead_time_demand"].clip(lower=1.0)
    out["net_stock_flow"] = out["incoming_quantity"] - out["outgoing_quantity"]
    out["post_flow_stock_est"] = (cur + out["net_stock_flow"]).clip(lower=0)
    out["post_flow_to_max_ratio"] = out["post_flow_stock_est"] / max_cap
    out["post_flow_to_reorder_ratio"] = out["post_flow_stock_est"] / reord
    out["incoming_to_demand_ratio"] = out["incoming_quantity"] / dem
    out["outgoing_to_demand_ratio"] = out["outgoing_quantity"] / dem

    # Demand dynamics & forecast error
    out["demand_forecast_gap"] = out["daily_demand"] - out["forecasted_demand"]
    out["demand_forecast_ratio"] = out["daily_demand"] / f_dem
    out["demand_momentum_1_7"] = out["daily_demand"] / dem7
    out["demand_momentum_7_30"] = out["demand_7day_avg"] / dem30
    out["demand_accel"] = out["daily_demand"] - out["previous_day_demand"]

    # Cost, RFID & AMR operational health
    out["holding_cost_per_unit"] = out["inventory_holding_cost"] / cur.clip(lower=1)
    out["stock_value_usd"] = cur * out["unit_product_cost"]
    out["rfid_mismatch_rate"] = out["rfid_mismatch_count"] / out["rfid_scan_count"].clip(lower=1)
    out["fulfillment_overhead_min"] = (
        out["order_fulfillment_time_min"] - (out["picking_time_min"] + out["packing_time_min"])
    )
    out["amr_efficiency"] = out["amr_task_count"] / out["robot_navigation_time_min"].clip(lower=0.1)
    out["utilization_gap_shelf_storage"] = out["storage_utilization_pct"] - out["shelf_occupancy_pct"]

    # Cyclical time encoding
    out["month_sin"] = np.sin(2.0 * np.pi * out["month"] / 12.0)
    out["month_cos"] = np.cos(2.0 * np.pi * out["month"] / 12.0)
    out["dow_sin"] = np.sin(2.0 * np.pi * out["day_of_week"] / 7.0)
    out["dow_cos"] = np.cos(2.0 * np.pi * out["day_of_week"] / 7.0)
    out["hour_sin"] = np.sin(2.0 * np.pi * out["hour"] / 24.0)
    out["hour_cos"] = np.cos(2.0 * np.pi * out["hour"] / 24.0)

    # Ordinal encodings
    inv_map = {"A": 3, "B": 2, "C": 1}
    prio_map = {"Low": 1, "Medium": 2, "High": 3, "Urgent": 4}
    out["inventory_class_ord"] = out["inventory_class"].map(inv_map).fillna(2).astype(int)
    out["order_priority_ord"] = out["order_priority"].map(prio_map).fillna(2).astype(int)
    return out


def compute_cross_platform_priors(train_df: pd.DataFrame, test_df: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame, dict]:
    """Attach external cross-platform knowledge strictly from train_70 tables."""
    tr = train_df.copy()
    te = test_df.copy()
    meta: dict = {}

    # 1. Global Disruption Macro Context by (year, month) from Kaggle Global Route Disruptions train_70
    gr_tr = pd.read_csv(TRAIN_DIR / "kaggle_global_route_disruptions_train_70.csv")
    gr_tr["is_disrupted"] = (gr_tr["route_status"] == "Disrupted").astype(float)
    gr_tr["is_delayed"] = (gr_tr["route_status"] != "Normal").astype(float)
    macro_ym = (
        gr_tr.groupby(["year", "month"], as_index=False)
        .agg(
            ext_macro_commodity_stress=("commodity_stress_index", "mean"),
            ext_macro_port_congestion=("port_congestion_index", "mean"),
            ext_macro_shipping_delay_days=("shipping_delay_days", "mean"),
            ext_macro_geo_risk_mean=("geopolitical_risk_score", "mean"),
            ext_macro_disruption_rate=("is_disrupted", "mean"),
            ext_macro_delay_rate=("is_delayed", "mean"),
        )
    )
    macro_fallback = macro_ym.drop(columns=["year", "month"]).mean().to_dict()
    tr = tr.merge(macro_ym, on=["year", "month"], how="left")
    te = te.merge(macro_ym, on=["year", "month"], how="left")
    for col, val in macro_fallback.items():
        tr[col] = tr[col].fillna(val)
        te[col] = te[col].fillna(val)
    meta["macro_disruption_months_joined"] = int(len(macro_ym))

    # 2. Industry Disruption Recovery Priors from Kaggle Disruption Recovery train_70
    dis_tr = pd.read_csv(TRAIN_DIR / "sc_disruption_recovery_train_70.csv")
    ind_stats = (
        dis_tr.groupby("industry", as_index=False)
        .agg(
            ext_ind_recovery_days=("full_recovery_days", "mean"),
            ext_ind_prod_impact_pct=("production_impact_pct", "mean"),
            ext_ind_rev_loss_usd=("revenue_loss_usd", "mean"),
            ext_ind_perm_change_rate=("permanent_supplier_change", "mean"),
        )
    )
    cat_to_ind = {
        "Healthcare": "Pharmaceuticals",
        "Electronics": "Electronics",
        "Automotive": "Automotive",
        "Food": "Consumer Goods",
        "Apparel": "Consumer Goods",
        "Home_Appliances": "Consumer Goods",
        "Industrial": "Aerospace",
    }
    tr["_ext_ind"] = tr["product_category"].map(cat_to_ind).fillna("Consumer Goods")
    te["_ext_ind"] = te["product_category"].map(cat_to_ind).fillna("Consumer Goods")
    tr = tr.merge(ind_stats, left_on="_ext_ind", right_on="industry", how="left").drop(columns=["_ext_ind", "industry"])
    te = te.merge(ind_stats, left_on="_ext_ind", right_on="industry", how="left").drop(columns=["_ext_ind", "industry"])
    meta["disruption_industries_mapped"] = cat_to_ind

    # 3. HuggingFace 3-Tier Storage Requirement Risk Priors from train_70
    hf_tr = pd.read_csv(TRAIN_DIR / "hf_warehouse_3tier_inventory_train_70.csv")
    hf_stats = (
        hf_tr.groupby("storage_requirement", as_index=False)
        .agg(
            ext_zone_hf_stockout_rate=("stockout_at_warehouse", "mean"),
            ext_zone_hf_wastage_pct=("wastage_rate_pct", "mean"),
            ext_zone_hf_fulfilment_pct=("order_fulfilment_rate_pct", "mean"),
        )
    )
    zone_to_req = {
        "Cold": "cold_chain_2_8C",
        "Frozen": "cold_chain_2_8C",
        "High_Value": "secure_ambient",
        "Ambient": "ambient",
        "Bulk": "ambient",
    }
    tr["_ext_req"] = tr["storage_zone"].map(zone_to_req).fillna("ambient")
    te["_ext_req"] = te["storage_zone"].map(zone_to_req).fillna("ambient")
    tr = tr.merge(hf_stats, left_on="_ext_req", right_on="storage_requirement", how="left").drop(columns=["_ext_req", "storage_requirement"])
    te = te.merge(hf_stats, left_on="_ext_req", right_on="storage_requirement", how="left").drop(columns=["_ext_req", "storage_requirement"])
    meta["hf_storage_zones_mapped"] = zone_to_req

    # 4. Retail/Warehouse Category Demand Volatility & Backorder Priors from Kaggle Forecast + H2O train_70
    ret_tr = pd.read_csv(TRAIN_DIR / "kaggle_retail_inventory_forecast_train_70.csv")
    ret_stats = (
        ret_tr.groupby("category", as_index=False)
        .agg(
            ext_ret_cat_demand_cv=("units_sold", lambda s: float(s.std() / max(s.mean(), 1.0))),
            ext_ret_cat_mean_discount=("discount", "mean"),
        )
    )
    cat_to_ret = {
        "Home_Appliances": "Furniture",
        "Electronics": "Electronics",
        "Food": "Groceries",
        "Apparel": "Clothing",
        "Healthcare": "Groceries",
        "Industrial": "Furniture",
        "Automotive": "Toys",
    }
    tr["_ext_ret"] = tr["product_category"].map(cat_to_ret).fillna("Electronics")
    te["_ext_ret"] = te["product_category"].map(cat_to_ret).fillna("Electronics")
    tr = tr.merge(ret_stats, left_on="_ext_ret", right_on="category", how="left").drop(columns=["_ext_ret", "category"])
    te = te.merge(ret_stats, left_on="_ext_ret", right_on="category", how="left").drop(columns=["_ext_ret", "category"])

    # 5. Leak-Free OOF Bayesian Target Priors (only within train_70 folds; full train_70 -> test_30)
    tr["_y_under"] = (tr["inventory_status"] == "Understock").astype(float)
    tr["_y_over"] = (tr["inventory_status"] == "Overstock").astype(float)
    tr["_y_so"] = tr["stockout_event"].astype(float)

    skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    prior_specs = [
        ("warehouse_id", "_y_so", "oof_wh_stockout_prior", 20.0),
        ("product_id", "_y_under", "oof_sku_understock_prior", 10.0),
        ("product_id", "_y_over", "oof_sku_overstock_prior", 10.0),
        ("storage_zone", "_y_so", "oof_zone_stockout_prior", 20.0),
    ]
    for grp_col, y_col, out_col, smooth in prior_specs:
        global_mean = float(tr[y_col].mean())
        tr[out_col] = global_mean
        for fit_idx, val_idx in skf.split(tr, tr["inventory_status"]):
            sub = tr.iloc[fit_idx]
            stats = sub.groupby(grp_col)[y_col].agg(["count", "mean"])
            enc = (stats["count"] * stats["mean"] + smooth * global_mean) / (stats["count"] + smooth)
            tr.loc[tr.index[val_idx], out_col] = tr.iloc[val_idx][grp_col].map(enc).fillna(global_mean).values

        # Full train_70 -> test_30
        stats_full = tr.groupby(grp_col)[y_col].agg(["count", "mean"])
        enc_full = (stats_full["count"] * stats_full["mean"] + smooth * global_mean) / (stats_full["count"] + smooth)
        te[out_col] = te[grp_col].map(enc_full).fillna(global_mean).values

    tr = tr.drop(columns=["_y_under", "_y_over", "_y_so"])
    return tr, te, meta


def main() -> None:
    tr_raw = pd.read_csv(TRAIN_DIR / "ppt_warehouse_inventory_train_70.csv")
    te_raw = pd.read_csv(TEST_DIR / "ppt_warehouse_inventory_test_30.csv")

    tr_feat = add_domain_features(tr_raw)
    te_feat = add_domain_features(te_raw)
    tr_fused, te_fused, meta = compute_cross_platform_priors(tr_feat, te_feat)

    # Assert exact zero ID overlap between train_70 and test_30
    overlap = set(tr_fused["record_id"]) & set(te_fused["record_id"])
    assert len(overlap) == 0, f"Leakage error: {len(overlap)} record_ids overlap!"
    assert tr_fused.isna().sum().sum() == 0, "Train fused store has NaNs!"
    assert te_fused.isna().sum().sum() == 0, "Test fused store has NaNs!"

    tr_out = TRAIN_DIR / "fused_warehouse_train_70.csv"
    te_out = TEST_DIR / "fused_warehouse_test_30.csv"
    tr_fused.to_csv(tr_out, index=False)
    te_fused.to_csv(te_out, index=False)

    meta["train_shape"] = list(tr_fused.shape)
    meta["test_shape"] = list(te_fused.shape)
    meta["train_pct"] = round(100.0 * len(tr_fused) / (len(tr_fused) + len(te_fused)), 4)
    meta["test_pct"] = round(100.0 * len(te_fused) / (len(tr_fused) + len(te_fused)), 4)

    print(f"[FUSED] train_70 -> {tr_out} {tr_fused.shape}")
    print(f"[FUSED] test_30  -> {te_out} {te_fused.shape}")

    # Build Unified Cross-Platform Mega Warehouse Stockout & Risk Store (~2.01M rows)
    uni_meta = build_unified_mega_warehouse_risk()
    meta["unified_mega_warehouse_risk"] = uni_meta
    (MODELS_DIR / "fused_feature_store_meta.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")


def _harmonize_split(split_dir: Path, suffix: str) -> pd.DataFrame:
    """Harmonize physical inventory/demand/lead-time schema across 4 warehouse platforms."""
    frames = []

    # 1. PPT Core Smart Warehouse (15k)
    ppt = pd.read_csv(split_dir / f"ppt_warehouse_inventory_{suffix}.csv")
    frames.append(pd.DataFrame({
        "platform": "PPT_Smart_Warehouse",
        "current_stock": ppt["current_stock_level"].astype(np.float32),
        "daily_demand": ppt["daily_demand"].astype(np.float32),
        "forecast_demand": ppt["forecasted_demand"].astype(np.float32),
        "lead_time_days": ppt["supplier_lead_time_days"].astype(np.float32),
        "in_transit_qty": ppt["incoming_quantity"].astype(np.float32),
        "min_buffer_qty": ppt["minimum_stock_level"].astype(np.float32),
        "risk_flag": ppt["stockout_event"].astype(np.int8),
    }))

    # 2. Full 1.93M Product Backorders
    bo = pd.read_csv(split_dir / f"full_product_backorders_1_9m_{suffix}.csv")
    frames.append(pd.DataFrame({
        "platform": "Full_Backorders_1_9M",
        "current_stock": bo["national_inv"].astype(np.float32),
        "daily_demand": (bo["sales_1_month"] / 30.0).astype(np.float32),
        "forecast_demand": (bo["forecast_3_month"] / 90.0).astype(np.float32),
        "lead_time_days": bo["lead_time"].astype(np.float32),
        "in_transit_qty": bo["in_transit_qty"].astype(np.float32),
        "min_buffer_qty": bo["min_bank"].astype(np.float32),
        "risk_flag": bo["went_on_backorder"].astype(np.int8),
    }))

    # 3. HuggingFace 3-Tier Warehouse (30k)
    hf = pd.read_csv(split_dir / f"hf_warehouse_3tier_inventory_{suffix}.csv")
    frames.append(pd.DataFrame({
        "platform": "HF_3Tier_Warehouse",
        "current_stock": (hf["capacity_utilisation_pct"] * hf["warehouse_size_sqm"] / 100.0).astype(np.float32),
        "daily_demand": (hf["orders_received_month"] / 30.0).astype(np.float32),
        "forecast_demand": (hf["orders_received_month"] / 30.0).astype(np.float32),
        "lead_time_days": np.where(hf["warehouse_level"] == "district_store", 14.0, np.where(hf["warehouse_level"] == "regional_warehouse", 7.0, 3.0)).astype(np.float32),
        "in_transit_qty": hf["orders_fulfilled_complete"].astype(np.float32),
        "min_buffer_qty": (hf["warehouse_size_sqm"] * 0.15).astype(np.float32),
        "risk_flag": hf["stockout_at_warehouse"].astype(np.int8),
    }))

    # 4. Kaggle Dynamic Supply Chain Logistics (32k)
    dl = pd.read_csv(split_dir / f"kaggle_dynamic_logistics_{suffix}.csv")
    frames.append(pd.DataFrame({
        "platform": "Kaggle_Dynamic_Logistics",
        "current_stock": dl["warehouse_inventory_level"].astype(np.float32),
        "daily_demand": (dl["historical_demand"] / 30.0).astype(np.float32),
        "forecast_demand": (dl["historical_demand"] / 30.0).astype(np.float32),
        "lead_time_days": dl["lead_time_days"].astype(np.float32),
        "in_transit_qty": (dl["handling_equipment_availability"] * 100.0).astype(np.float32),
        "min_buffer_qty": (dl["historical_demand"] * 0.10).astype(np.float32),
        "risk_flag": (dl["risk_classification"] == "High Risk").astype(np.int8),
    }))

    df = pd.concat(frames, ignore_index=True)
    dem_safe = np.maximum(df["daily_demand"].to_numpy(), 0.01)
    f_safe = np.maximum(df["forecast_demand"].to_numpy(), 0.01)
    buf_safe = np.maximum(df["min_buffer_qty"].to_numpy(), 1.0)
    df["stock_to_daily_demand"] = (df["current_stock"] / dem_safe).clip(-1000.0, 1e5).astype(np.float32)
    df["stock_to_forecast_days"] = (df["current_stock"] / f_safe).clip(-1000.0, 1e5).astype(np.float32)
    df["stock_plus_transit_days"] = ((df["current_stock"] + df["in_transit_qty"]) / dem_safe).clip(-1000.0, 1e5).astype(np.float32)
    df["stock_to_buffer_ratio"] = (df["current_stock"] / buf_safe).clip(-100.0, 1e4).astype(np.float32)
    df["lead_time_demand_gap"] = (df["current_stock"] - df["daily_demand"] * df["lead_time_days"]).astype(np.float32)
    df["is_negative_stock"] = (df["current_stock"] < 0).astype(np.int8)
    return df


def build_unified_mega_warehouse_risk() -> dict:
    tr_u = _harmonize_split(TRAIN_DIR, "train_70").sample(frac=1.0, random_state=42).reset_index(drop=True)
    te_u = _harmonize_split(TEST_DIR, "test_30").reset_index(drop=True)

    tr_p = TRAIN_DIR / "unified_mega_warehouse_risk_train_70.csv"
    te_p = TEST_DIR / "unified_mega_warehouse_risk_test_30.csv"
    tr_u.to_csv(tr_p, index=False)
    te_u.to_csv(te_p, index=False)
    print(f"[UNIFIED-MEGA] train_70 -> {tr_p} {tr_u.shape} | test_30 -> {te_p} {te_u.shape}")
    return {
        "train_rows": int(len(tr_u)),
        "test_rows": int(len(te_u)),
        "total_rows": int(len(tr_u) + len(te_u)),
        "cols": int(tr_u.shape[1]),
        "train_pct": round(100.0 * len(tr_u) / (len(tr_u) + len(te_u)), 4),
        "test_pct": round(100.0 * len(te_u) / (len(tr_u) + len(te_u)), 4),
    }


if __name__ == "__main__":
    main()
