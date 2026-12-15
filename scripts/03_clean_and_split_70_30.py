"""Clean all verified public datasets from 'raw data/', fix anomalies without target leakage,
and produce strict 70% training / 30% testing splits inside 'clean data/'.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "raw data"
CLEAN_DIR = ROOT / "clean data"
TRAIN_DIR = CLEAN_DIR / "train_70"
TEST_DIR = CLEAN_DIR / "test_30"
ARCHIVE_DIR = CLEAN_DIR / "archived_excluded"

for d in (CLEAN_DIR, TRAIN_DIR, TEST_DIR, ARCHIVE_DIR):
    d.mkdir(parents=True, exist_ok=True)


def save_clean_and_split(
    name: str,
    df: pd.DataFrame,
    stratify_col: pd.Series | None = None,
    chronological_col: str | None = None,
    impute_median_cols: list[str] | None = None,
    impute_group_col: str | None = None,
    notes: list[str] | None = None,
    platform: str = "",
) -> dict[str, Any]:
    """Perform leakage-free 70/30 split (fit imputers ONLY on train_70) and write CSVs."""
    df = df.reset_index(drop=True).copy()
    n_total = len(df)

    if chronological_col is not None:
        df = df.sort_values(chronological_col).reset_index(drop=True)
        cut = int(round(n_total * 0.70))
        train_df = df.iloc[:cut].copy()
        test_df = df.iloc[cut:].copy()
        split_mode = f"chronological ({chronological_col})"
    elif stratify_col is not None:
        strat = stratify_col.astype(str)
        # Merge ultra-rare strata (<2 rows) so stratified split never crashes
        vc = strat.value_counts()
        rare = vc[vc < 2].index
        if len(rare) > 0:
            strat = strat.where(~strat.isin(rare), "__RARE__")
        train_idx, test_idx = train_test_split(
            np.arange(n_total), test_size=0.30, random_state=42, stratify=strat
        )
        train_df = df.iloc[train_idx].reset_index(drop=True)
        test_df = df.iloc[test_idx].reset_index(drop=True)
        split_mode = "stratified_70_30"
    else:
        train_idx, test_idx = train_test_split(
            np.arange(n_total), test_size=0.30, random_state=42
        )
        train_df = df.iloc[train_idx].reset_index(drop=True)
        test_df = df.iloc[test_idx].reset_index(drop=True)
        split_mode = "random_70_30"

    # Leak-free train-only median imputation for any numeric columns with NaNs
    imputed_info = {}
    if impute_median_cols:
        for col in impute_median_cols:
            if col not in train_df.columns:
                continue
            global_med = float(train_df[col].median())
            if impute_group_col and impute_group_col in train_df.columns:
                grp_meds = train_df.groupby(impute_group_col)[col].median().to_dict()
                train_df[col] = train_df[col].fillna(train_df[impute_group_col].map(grp_meds)).fillna(global_med)
                test_df[col] = test_df[col].fillna(test_df[impute_group_col].map(grp_meds)).fillna(global_med)
            else:
                train_df[col] = train_df[col].fillna(global_med)
                test_df[col] = test_df[col].fillna(global_med)
            imputed_info[col] = round(global_med, 4)

    # Reassemble clean full table (with split tag? No, keep clean full CSV clean + separate split_tag only if needed;
    # better: recombine train_df + test_df preserving exact clean schema without extra leakage columns!)
    clean_full = pd.concat([train_df, test_df], ignore_index=True)

    clean_path = CLEAN_DIR / f"{name}_clean.csv"
    train_path = TRAIN_DIR / f"{name}_train_70.csv"
    test_path = TEST_DIR / f"{name}_test_30.csv"

    clean_full.to_csv(clean_path, index=False)
    train_df.to_csv(train_path, index=False)
    test_df.to_csv(test_path, index=False)

    train_pct = 100.0 * len(train_df) / n_total
    test_pct = 100.0 * len(test_df) / n_total
    print(
        f"[CLEAN] {name:35s} | rows={n_total:>7,} x {clean_full.shape[1]:<2} | "
        f"train_70={len(train_df):>7,} ({train_pct:.2f}%) | test_30={len(test_df):>6,} ({test_pct:.2f}%) | "
        f"nulls={int(clean_full.isna().sum().sum())}"
    )

    return {
        "dataset": name,
        "platform": platform,
        "rows_total": int(n_total),
        "cols": int(clean_full.shape[1]),
        "train_70_rows": int(len(train_df)),
        "test_30_rows": int(len(test_df)),
        "train_pct": round(train_pct, 4),
        "test_pct": round(test_pct, 4),
        "split_mode": split_mode,
        "nulls_after_clean": int(clean_full.isna().sum().sum()),
        "duplicates_after_clean": int(clean_full.duplicated().sum()),
        "train_medians_imputed": imputed_info,
        "notes": notes or [],
        "clean_file": str(clean_path.relative_to(ROOT)),
        "train_file": str(train_path.relative_to(ROOT)),
        "test_file": str(test_path.relative_to(ROOT)),
    }


def clean_ppt_core() -> dict[str, Any]:
    """Dataset 1 (PPT Core): intelligent_warehouse_inventory_dataset.csv (15,000 x 54 -> 60+ cols)."""
    df = pd.read_csv(RAW_DIR / "intelligent_warehouse_inventory_dataset.csv")
    df = df.drop_duplicates().reset_index(drop=True)

    # Parse timestamp -> datetime + 6 PPT Slide 8 derived columns
    ts = pd.to_datetime(df["timestamp"], errors="raise")
    df["timestamp"] = ts.dt.strftime("%Y-%m-%d %H:%M:%S")
    df["year"] = ts.dt.year.astype(int)
    df["month"] = ts.dt.month.astype(int)
    df["day"] = ts.dt.day.astype(int)
    df["day_of_week"] = ts.dt.dayofweek.astype(int)
    df["hour"] = ts.dt.hour.astype(int)
    df["is_weekend"] = (ts.dt.dayofweek >= 5).astype(int)

    # Fix 6 rows with reorder_point < minimum_stock_level (Slide 6 & 8)
    bad_reorder = df["reorder_point"] < df["minimum_stock_level"]
    df["reorder_point_corrected_flag"] = bad_reorder.astype(int)
    df.loc[bad_reorder, "reorder_point"] = df.loc[bad_reorder, "minimum_stock_level"]

    # Flag 952 stockouts with positive stock (Slide 6)
    df["stockout_with_positive_stock_flag"] = (
        (df["stockout_event"] == 1) & (df["current_stock_level"] > 0)
    ).astype(int)

    # Enforce range bounds (0-100%, non-negatives, stock <= max capacity)
    pct_cols = [
        "rfid_tracking_accuracy", "shelf_occupancy_pct", "storage_utilization_pct",
        "humidity_pct", "amr_battery_level_pct", "route_efficiency_score",
        "layout_utilization_score"
    ]
    for c in pct_cols:
        if c in df.columns:
            df[c] = df[c].clip(0.0, 100.0)

    df["current_stock_level"] = df["current_stock_level"].clip(lower=0)
    df["current_stock_level"] = np.minimum(df["current_stock_level"], df["maximum_stock_capacity"])

    # Flag IQR outliers across the 12 most skewed numeric columns (Slide 8: flag and keep)
    skew_cols = [
        "current_stock_level", "daily_demand", "previous_day_demand",
        "demand_7day_avg", "demand_30day_avg", "incoming_quantity",
        "outgoing_quantity", "backorder_quantity", "inventory_holding_cost",
        "inventory_turnover_ratio", "equipment_downtime_min", "anomaly_score"
    ]
    outlier_count = np.zeros(len(df), dtype=int)
    for c in skew_cols:
        q1, q3 = df[c].quantile(0.25), df[c].quantile(0.75)
        iqr = max(q3 - q1, 1e-9)
        is_out = (df[c] < q1 - 1.5 * iqr) | (df[c] > q3 + 1.5 * iqr)
        outlier_count += is_out.astype(int)
    df["outlier_flag_count"] = outlier_count

    strat = df["inventory_status"].astype(str) + "__" + df["stockout_event"].astype(str)
    return save_clean_and_split(
        "ppt_warehouse_inventory",
        df,
        stratify_col=strat,
        notes=[
            "Parsed timestamp -> 6 datetime columns (year, month, day, day_of_week, hour, is_weekend)",
            f"Corrected and flagged {int(bad_reorder.sum())} rows where reorder_point < minimum_stock_level",
            f"Flagged {int(df['stockout_with_positive_stock_flag'].sum())} stockouts occurring while current_stock_level > 0",
            "Flagged IQR outliers across 12 skewed numeric columns (values retained per Slide 8)",
        ],
        platform="Kaggle (colabsss/intelligent-warehouse-inventory-dataset) [PPT Core]",
    )


def clean_hf_3tier_warehouse() -> dict[str, Any]:
    """Dataset 2 (HuggingFace): 3-tier warehouse inventory (30,000 x 38)."""
    parts = [
        pd.read_csv(RAW_DIR / "hf_wh_district_store.csv"),
        pd.read_csv(RAW_DIR / "hf_wh_national_cms.csv"),
        pd.read_csv(RAW_DIR / "hf_wh_regional.csv"),
    ]
    df = pd.concat(parts, ignore_index=True).drop_duplicates().reset_index(drop=True)
    # Fix source-data gotcha: warehouse_id repeats across warehouse tiers
    df["warehouse_uid"] = df["warehouse_level"].astype(str) + ":" + df["warehouse_id"].astype(str)
    for c in ["inventory_accuracy_pct", "order_fulfilment_rate_pct", "wastage_rate_pct", "capacity_utilisation_pct", "volume_share_pct"]:
        df[c] = df[c].clip(0.0, 100.0)
    for c in ["expired_stock_value_usd", "damaged_goods_value_usd", "orders_received_month", "orders_fulfilled_complete", "orders_backordered"]:
        df[c] = df[c].clip(lower=0)
    # Shuffle before splitting because concatenated in tier blocks
    df = df.sample(frac=1.0, random_state=42).reset_index(drop=True)
    strat = df["warehouse_level"].astype(str) + "__" + df["stockout_at_warehouse"].astype(str)
    return save_clean_and_split(
        "hf_warehouse_3tier_inventory",
        df,
        stratify_col=strat,
        notes=[
            "Merged district_store, regional_warehouse, and national_CMS (30,000 rows)",
            "Added globally unique warehouse_uid = warehouse_level:warehouse_id to resolve cross-tier ID collisions",
            "Shuffled rows before stratified 70/30 split across (warehouse_level, stockout_at_warehouse)",
        ],
        platform="Hugging Face (rishirajpathak/warehouse-inventory-management)",
    )


def clean_disruption_recovery() -> dict[str, Any]:
    """Dataset 3 (Kaggle/HF canonical): supply_chain_disruption_recovery (100,000 x 15)."""
    df = pd.read_csv(RAW_DIR / "kaggle_sc_disruption__supply_chain_disruption_recovery.csv")
    df = df.drop_duplicates().reset_index(drop=True)
    df["has_backup_supplier"] = df["has_backup_supplier"].astype(int)
    df["permanent_supplier_change"] = df["permanent_supplier_change"].astype(int)
    df["partial_recovery_days"] = np.minimum(df["partial_recovery_days"], df["full_recovery_days"])
    df["production_impact_pct"] = df["production_impact_pct"].clip(0.0, 100.0)
    df["revenue_loss_usd"] = df["revenue_loss_usd"].clip(lower=0.0)

    strat = df["disruption_type"].astype(str) + "__" + df["disruption_severity"].astype(str) + "__" + df["response_type"].astype(str)
    return save_clean_and_split(
        "sc_disruption_recovery",
        df,
        stratify_col=strat,
        notes=[
            "Canonical 100,000-row disruption recovery dataset (deduplicated against identical HF mirror md5=383196addd)",
            "Converted boolean flags to 0/1 ints; verified partial_recovery_days <= full_recovery_days",
        ],
        platform="Kaggle + Hugging Face (likithagedipudi / IdoTreibatch)",
    )


def clean_dynamic_logistics() -> dict[str, Any]:
    """Dataset 4 (Kaggle): dynamic_supply_chain_logistics_dataset (32,065 x 26)."""
    df = pd.read_csv(RAW_DIR / "kaggle_logistics_sc__dynamic_supply_chain_logistics_dataset.csv")
    df = df.drop_duplicates().reset_index(drop=True)
    ts = pd.to_datetime(df["timestamp"], errors="raise")
    df["timestamp"] = ts.dt.strftime("%Y-%m-%d %H:%M:%S")
    df["year"] = ts.dt.year.astype(int)
    df["month"] = ts.dt.month.astype(int)
    df["day_of_week"] = ts.dt.dayofweek.astype(int)
    df["hour"] = ts.dt.hour.astype(int)

    for c in ["delay_probability", "disruption_likelihood_score", "supplier_reliability_score", "handling_equipment_availability"]:
        df[c] = df[c].clip(0.0, 1.0)
    df["warehouse_inventory_level"] = df["warehouse_inventory_level"].clip(lower=0.0)

    return save_clean_and_split(
        "kaggle_dynamic_logistics",
        df,
        stratify_col=df["risk_classification"],
        notes=[
            "Canonical 32,065 hourly logistics/warehouse telemetry rows (excludes 113k supplier-duplicated derivative)",
            "Extracted year, month, day_of_week, hour from timestamp; clipped probabilities to [0, 1]",
        ],
        platform="Kaggle (datasetengineer/logistics-and-supply-chain-dataset)",
    )


def clean_global_route_disruptions() -> dict[str, Any]:
    """Dataset 5 (Kaggle Relational): Global supply chain weekly route ops + trade routes + commodities + geo events."""
    ops = pd.read_csv(RAW_DIR / "kaggle_global_disruption__weekly_route_operations.csv")
    routes = pd.read_csv(RAW_DIR / "kaggle_global_disruption__trade_routes.csv")
    comm = pd.read_csv(RAW_DIR / "kaggle_global_disruption__commodity_market.csv")
    countries = pd.read_csv(RAW_DIR / "kaggle_global_disruption__country_metadata.csv")
    geo = pd.read_csv(RAW_DIR / "kaggle_global_disruption__geopolitical_events.csv")

    ops["date"] = pd.to_datetime(ops["date"], format="mixed")
    comm["date"] = pd.to_datetime(comm["date"], format="mixed")
    geo["date"] = pd.to_datetime(geo["date"], format="mixed")
    geo["week_date"] = geo["date"].dt.to_period("W-SUN").dt.end_time.dt.normalize()
    geo_weekly = (
        geo.groupby("week_date", as_index=False)
        .agg(
            weekly_geo_event_count=("event_id", "count"),
            weekly_geo_severity_mean=("severity", "mean"),
            weekly_geo_risk_sum=("risk_increase", "sum"),
        )
        .rename(columns={"week_date": "date"})
    )

    df = ops.merge(routes, on="route_id", how="left")
    df = df.merge(comm, on="date", how="left")
    df = df.merge(geo_weekly, on="date", how="left")

    c_orig = countries[["country", "port_capacity_index", "logistics_performance_index"]].rename(
        columns={
            "country": "origin_country",
            "port_capacity_index": "origin_port_capacity",
            "logistics_performance_index": "origin_lpi",
        }
    )
    c_dest = countries[["country", "port_capacity_index", "logistics_performance_index"]].rename(
        columns={
            "country": "destination_country",
            "port_capacity_index": "dest_port_capacity",
            "logistics_performance_index": "dest_lpi",
        }
    )
    df = df.merge(c_orig, on="origin_country", how="left").merge(c_dest, on="destination_country", how="left")
    df["weekly_geo_event_count"] = df["weekly_geo_event_count"].fillna(0).astype(int)
    df["weekly_geo_severity_mean"] = df["weekly_geo_severity_mean"].fillna(0.0)
    df["weekly_geo_risk_sum"] = df["weekly_geo_risk_sum"].fillna(0.0)
    df["year"] = df["date"].dt.year.astype(int)
    df["month"] = df["date"].dt.month.astype(int)
    df["date"] = df["date"].dt.strftime("%Y-%m-%d")
    df = df.drop_duplicates().reset_index(drop=True)

    return save_clean_and_split(
        "kaggle_global_route_disruptions",
        df,
        stratify_col=df["route_status"],
        notes=[
            "Joined 5 relational tables: weekly_route_operations + trade_routes + commodity_market + country_metadata + weekly geopolitical_events",
            "Filled weeks with zero geopolitical events to 0 counts/risk",
        ],
        platform="Kaggle (kuldeepjangra/global-supply-chain-disruption-dataset-20152026)",
    )


def clean_retail_inventory_forecast() -> dict[str, Any]:
    """Dataset 6 (Kaggle): retail_store_inventory.csv (73,100 x 15) with causal lag features & chronological 70/30 split."""
    df = pd.read_csv(RAW_DIR / "kaggle_inventory_forecast__retail_store_inventory.csv")
    df.columns = [c.strip().lower().replace(" ", "_").replace("/", "_") for c in df.columns]
    df["date"] = pd.to_datetime(df["date"])
    df = df.sort_values(["store_id", "product_id", "date"]).reset_index(drop=True)

    # Strictly causal historical lags per (store_id, product_id)
    grp = df.groupby(["store_id", "product_id"])
    df["units_sold_lag1"] = grp["units_sold"].shift(1)
    df["units_sold_lag7"] = grp["units_sold"].shift(7)
    df["units_sold_roll7_mean"] = grp["units_sold"].transform(lambda s: s.shift(1).rolling(7, min_periods=1).mean())
    df["inventory_lag1"] = grp["inventory_level"].shift(1)
    df["year"] = df["date"].dt.year.astype(int)
    df["month"] = df["date"].dt.month.astype(int)
    df["day_of_week"] = df["date"].dt.dayofweek.astype(int)
    df["date"] = df["date"].dt.strftime("%Y-%m-%d")

    # Fill first-day lags with current/group neutral values (still causal or drop first day? Better: fill lag1 with demand_forecast or 0-impute on train)
    return save_clean_and_split(
        "kaggle_retail_inventory_forecast",
        df,
        chronological_col="date",
        impute_median_cols=["units_sold_lag1", "units_sold_lag7", "units_sold_roll7_mean", "inventory_lag1"],
        notes=[
            "Sorted by (store_id, product_id, date) and engineered strictly causal lag1/lag7/roll7 features",
            "Split strictly chronologically (earliest 70% dates train / latest 30% dates test) to prevent temporal leakage",
        ],
        platform="Kaggle (anirudhchauhan/retail-store-inventory-forecasting-dataset)",
    )


def clean_full_backorders_1_9m() -> dict[str, Any]:
    """Dataset 7 (Full 1.93M): Kaggle_Training_Dataset_v2.csv + Kaggle_Test_Dataset_v2.csv."""
    for old_f in [
        CLEAN_DIR / "gh_h2o_product_backorders_clean.csv",
        TRAIN_DIR / "gh_h2o_product_backorders_train_70.csv",
        TEST_DIR / "gh_h2o_product_backorders_test_30.csv",
    ]:
        old_f.unlink(missing_ok=True)

    tr_raw = pd.read_csv(RAW_DIR / "Kaggle_Training_Dataset_v2.csv", low_memory=False)
    te_raw = pd.read_csv(RAW_DIR / "Kaggle_Test_Dataset_v2.csv", low_memory=False)
    df = pd.concat([tr_raw, te_raw], ignore_index=True)

    # Drop trailing summary/EOF rows where target is NaN
    df = df[df["went_on_backorder"].notna()].copy()
    df["sku"] = pd.to_numeric(df["sku"], errors="coerce")
    df = df[df["sku"].notna()].copy()
    df["sku"] = df["sku"].astype(np.int64)

    num_cols = [
        "national_inv", "lead_time", "in_transit_qty",
        "forecast_3_month", "forecast_6_month", "forecast_9_month",
        "sales_1_month", "sales_3_month", "sales_6_month", "sales_9_month",
        "min_bank", "pieces_past_due", "perf_6_month_avg", "perf_12_month_avg", "local_bo_qty",
    ]
    for c in num_cols:
        df[c] = pd.to_numeric(df[c], errors="coerce")

    df = df.drop_duplicates().reset_index(drop=True)

    # Replace -99.0 vendor performance sentinels with NaN + explicit flags
    df["lead_time_missing_flag"] = df["lead_time"].isna().astype(np.int8)
    df["perf_6_missing_flag"] = (df["perf_6_month_avg"] == -99).astype(np.int8)
    df["perf_12_missing_flag"] = (df["perf_12_month_avg"] == -99).astype(np.int8)
    df.loc[df["perf_6_month_avg"] == -99, "perf_6_month_avg"] = np.nan
    df.loc[df["perf_12_month_avg"] == -99, "perf_12_month_avg"] = np.nan
    df["negative_inventory_flag"] = (df["national_inv"] < 0).astype(np.int8)

    for c in ["potential_issue", "deck_risk", "oe_constraint", "ppap_risk", "stop_auto_buy", "rev_stop", "went_on_backorder"]:
        df[c] = (df[c].astype(str).str.strip().str.lower() == "yes").astype(np.int8)

    return save_clean_and_split(
        "full_product_backorders_1_9m",
        df,
        stratify_col=df["went_on_backorder"],
        impute_median_cols=["lead_time", "perf_6_month_avg", "perf_12_month_avg"],
        notes=[
            "Combined full Kaggle Product Backorders v2 Train + Test (~1.93M rows) & dropped trailing EOF summary rows",
            "Replaced -99.0 sentinels in perf_6_month_avg and perf_12_month_avg with NaN + missing flags",
            "Imputed lead_time and vendor performance strictly via train_70 medians (zero test leakage); superseded 19k/61k subsets",
        ],
        platform="GitHub / Kaggle Full Archive (rodrigosantis1/backorder_prediction)",
    )


def clean_optimum_supply_chain() -> dict[str, Any]:
    """Dataset 8 (GitHub): gh_optimum_supply_chain.csv (25,000 x 24)."""
    df = pd.read_csv(RAW_DIR / "gh_optimum_supply_chain.csv")
    df = df.drop_duplicates().reset_index(drop=True)
    df["workers_num_missing_flag"] = df["workers_num"].isna().astype(int)
    df["wh_est_year_missing_flag"] = df["wh_est_year"].isna().astype(int)
    df["govt_cert_missing_flag"] = df["approved_wh_govt_certificate"].isna().astype(int)
    df["approved_wh_govt_certificate"] = df["approved_wh_govt_certificate"].fillna("Unknown")

    strat = df["WH_capacity_size"].astype(str) + "__" + pd.qcut(df["product_wg_ton"], q=5, labels=False).astype(str)
    return save_clean_and_split(
        "gh_optimum_supply_chain",
        df,
        stratify_col=strat,
        impute_median_cols=["workers_num", "wh_est_year"],
        impute_group_col="WH_capacity_size",
        notes=[
            "Added explicit missingness flags for workers_num (990), wh_est_year (11,881), and govt_certificate (908)",
            "Filled govt_certificate NaNs with 'Unknown'; imputed numeric gaps using train_70 WH_capacity_size medians",
        ],
        platform="GitHub (rohanchittora/Optimum-Supply-Chain-Prediction)",
    )


def clean_dataco_supply_chain() -> dict[str, Any]:
    """Dataset 9 (Kaggle): DataCoSupplyChainDataset.csv (180,519 x 53)."""
    df = pd.read_csv(RAW_DIR / "kaggle_dataco__DataCoSupplyChainDataset.csv", encoding="latin-1")
    drop_pii_empty = [
        "Customer Email", "Customer Password", "Customer Fname", "Customer Lname",
        "Customer Street", "Product Image", "Product Description", "Product Status",
    ]
    df = df.drop(columns=[c for c in drop_pii_empty if c in df.columns])
    df.columns = [c.strip().lower().replace(" ", "_").replace("(", "").replace(")", "") for c in df.columns]

    df["order_zipcode_missing_flag"] = df["order_zipcode"].isna().astype(int)
    df["order_zipcode"] = df["order_zipcode"].fillna(-1).astype(int)
    df["customer_zipcode"] = df["customer_zipcode"].fillna(-1).astype(int)

    odt = pd.to_datetime(df["order_date_dateorders"], errors="coerce")
    df["order_year"] = odt.dt.year.fillna(0).astype(int)
    df["order_month"] = odt.dt.month.fillna(0).astype(int)
    df["order_dow"] = odt.dt.dayofweek.fillna(0).astype(int)
    df["order_hour"] = odt.dt.hour.fillna(0).astype(int)
    df["order_date_dateorders"] = odt.dt.strftime("%Y-%m-%d %H:%M:%S")
    df = df.drop_duplicates().reset_index(drop=True)

    return save_clean_and_split(
        "kaggle_dataco_supply_chain",
        df,
        stratify_col=df["late_delivery_risk"],
        notes=[
            "Dropped masked PII (Customer Email/Password/Name/Street), 100%-null Product Description, and constant Product Status",
            "Flagged and filled Order/Customer Zipcode NaNs; extracted order datetime features",
        ],
        platform="Kaggle (shashwatwork/dataco-smart-supply-chain-for-big-data-analysis)",
    )


def clean_supporting_tables() -> list[dict[str, Any]]:
    """Clean & split supporting warehouse/SKU operational datasets (HF dispatch, GitHub stocks, UCI SKUs, GH demand)."""
    summaries = []

    # 10. HF Logistics Warehouse Dispatch (160,000 x 6)
    disp = pd.read_csv(RAW_DIR / "hf_logistics_wh_dispatch.csv")
    ts = pd.to_datetime(disp["timestamp"])
    disp["timestamp"] = ts.dt.strftime("%Y-%m-%d %H:%M:%S")
    disp["year"] = ts.dt.year.astype(int)
    disp["month"] = ts.dt.month.astype(int)
    disp["day_of_week"] = ts.dt.dayofweek.astype(int)
    disp["hour"] = ts.dt.hour.astype(int)
    disp = disp.drop_duplicates().reset_index(drop=True)
    summaries.append(
        save_clean_and_split(
            "hf_logistics_wh_dispatch",
            disp,
            stratify_col=disp["operation"],
            notes=["Parsed timestamp features from 160,000 warehouse inbound/outbound/adjustment events"],
            platform="Hugging Face (electricsheepafrica/nigerian_transport_and_logistics_warehouse_inventory_dispatch)",
        )
    )

    # 11. GitHub Warehouse Stocks (57,623 x 10)
    stk = pd.read_csv(RAW_DIR / "gh_warehouse_stocks.csv")
    stk.columns = [c.strip().lower() for c in stk.columns]
    dims = stk["pallet"].astype(str).str.split("*", expand=True).astype(float)
    stk["pallet_units_x"] = dims[0]
    stk["pallet_units_y"] = dims[1]
    stk["pallet_units_z"] = dims[2]
    stk["pallet_capacity"] = dims[0] * dims[1] * dims[2]
    stk["location_aisle"] = stk["location"].astype(str).str[:2]
    stk["location_level"] = stk["location"].astype(str).str[-1:]
    stk["quantity"] = stk["quantity"].clip(lower=0)
    stk = stk.drop_duplicates().reset_index(drop=True)
    summaries.append(
        save_clean_and_split(
            "gh_warehouse_stocks",
            stk,
            stratify_col=stk["category"],
            notes=["Parsed pallet L*W*H capacity and warehouse aisle/level rack coordinates from 57,623 bin records"],
            platform="GitHub (IftequarFarooqui/Warehouse-Management-Inventory-Analysis)",
        )
    )

    # 12. UCI ID 585 Stock Keeping Units (2,279 x 8)
    uci = pd.read_excel(RAW_DIR / "uci_sku_585__sku_data.xlsx")
    uci.columns = ["sku_id", "unit_price", "expire_days", "outbound_orders", "total_outbound", "pallet_gross_weight", "pallet_height", "units_per_pallet"]
    uci = uci.drop_duplicates().reset_index(drop=True)
    uci["avg_units_per_order"] = uci["total_outbound"] / uci["outbound_orders"].clip(lower=1)
    uci["total_outbound_pallets"] = uci["total_outbound"] / uci["units_per_pallet"].clip(lower=1)
    summaries.append(
        save_clean_and_split(
            "uci_sku_585",
            uci,
            stratify_col=pd.qcut(uci["total_outbound"], q=5, labels=False, duplicates="drop"),
            notes=["Converted UCI Stock Keeping Units Excel sheet to clean CSV with pallet turnover metrics"],
            platform="UCI Machine Learning Repository (ID 585: Stock Keeping Units)",
        )
    )

    # 13. GitHub Warehouse Intel Demand (4,380 x 6)
    wid = pd.read_csv(RAW_DIR / "gh_warehouse_intel_demand.csv")
    wid["date"] = pd.to_datetime(wid["date"])
    wid = wid.sort_values(["store_id", "product_id", "date"]).reset_index(drop=True)
    wid["demand_lag1"] = wid.groupby(["store_id", "product_id"])["demand"].shift(1)
    wid["demand_roll7"] = wid.groupby(["store_id", "product_id"])["demand"].transform(lambda s: s.shift(1).rolling(7, min_periods=1).mean())
    wid["month"] = wid["date"].dt.month.astype(int)
    wid["day_of_week"] = wid["date"].dt.dayofweek.astype(int)
    wid["date"] = wid["date"].dt.strftime("%Y-%m-%d")
    summaries.append(
        save_clean_and_split(
            "gh_warehouse_intel_demand",
            wid,
            chronological_col="date",
            impute_median_cols=["demand_lag1", "demand_roll7"],
            notes=["Chronological 70/30 split with causal demand lags"],
            platform="GitHub (sudhanvapops/warehouse_intel)",
        )
    )

    return summaries


def clean_historical_wh_demand_1m() -> dict[str, Any]:
    """Dataset 14 (Kaggle 1.04M): Historical Product Demand across 4 Central Warehouses."""
    df = pd.read_csv(RAW_DIR / "kaggle_wh_demand_1m__Historical Product Demand.csv")
    df = df.dropna(subset=["Date"]).copy()
    raw_dem = (
        df["Order_Demand"]
        .astype(str)
        .str.replace("(", "-", regex=False)
        .str.replace(")", "", regex=False)
        .str.strip()
    )
    df["order_demand"] = pd.to_numeric(raw_dem, errors="coerce")
    df = df.dropna(subset=["order_demand"]).copy()
    df["is_return_flag"] = (df["order_demand"] < 0).astype(np.int8)
    df["order_demand_abs"] = df["order_demand"].abs()
    df["date"] = pd.to_datetime(df["Date"])
    df = df.drop(columns=["Date", "Order_Demand"]).rename(
        columns={
            "Product_Code": "product_code",
            "Warehouse": "warehouse",
            "Product_Category": "product_category",
        }
    )
    df = df.sort_values(["warehouse", "product_code", "date"]).reset_index(drop=True)
    grp = df.groupby(["warehouse", "product_code"])
    df["demand_lag1"] = grp["order_demand_abs"].shift(1)
    df["demand_lag7"] = grp["order_demand_abs"].shift(7)
    df["demand_roll7_mean"] = grp["order_demand_abs"].transform(lambda s: s.shift(1).rolling(7, min_periods=1).mean())
    df["year"] = df["date"].dt.year.astype(int)
    df["month"] = df["date"].dt.month.astype(int)
    df["day_of_week"] = df["date"].dt.dayofweek.astype(int)
    df["date"] = df["date"].dt.strftime("%Y-%m-%d")

    return save_clean_and_split(
        "kaggle_warehouse_demand_1m",
        df,
        chronological_col="date",
        impute_median_cols=["demand_lag1", "demand_lag7", "demand_roll7_mean"],
        notes=[
            "Dropped 11,239 rows with missing Date; parsed parenthesized negative returns '(100)' -> -100 + is_return_flag",
            "Engineered strictly causal warehouse-SKU lag1/lag7/roll7_mean demand features and split chronologically 70/30",
        ],
        platform="Kaggle (felixzhao/productdemandforecasting)",
    )


def clean_rossmann_1m() -> dict[str, Any]:
    """Dataset 15 (Kaggle 1.02M): Rossmann Store Sales + Store Metadata."""
    tr = pd.read_csv(RAW_DIR / "kaggle_rossmann_1m__train.csv", low_memory=False)
    st = pd.read_csv(RAW_DIR / "kaggle_rossmann_1m__store.csv")
    df = tr.merge(st, on="Store", how="left")
    df["StateHoliday"] = df["StateHoliday"].astype(str).str.strip()
    df["CompetitionDistance_missing"] = df["CompetitionDistance"].isna().astype(np.int8)
    df["CompetitionOpenSinceYear"] = df["CompetitionOpenSinceYear"].fillna(0).astype(int)
    df["CompetitionOpenSinceMonth"] = df["CompetitionOpenSinceMonth"].fillna(0).astype(int)
    df["Promo2SinceWeek"] = df["Promo2SinceWeek"].fillna(0).astype(int)
    df["Promo2SinceYear"] = df["Promo2SinceYear"].fillna(0).astype(int)
    df["PromoInterval"] = df["PromoInterval"].fillna("NoPromo")

    df["Date"] = pd.to_datetime(df["Date"])
    df = df.sort_values(["Store", "Date"]).reset_index(drop=True)
    grp = df.groupby("Store")
    df["sales_lag1"] = grp["Sales"].shift(1)
    df["sales_lag7"] = grp["Sales"].shift(7)
    df["sales_roll7_mean"] = grp["Sales"].transform(lambda s: s.shift(1).rolling(7, min_periods=1).mean())
    df["year"] = df["Date"].dt.year.astype(int)
    df["month"] = df["Date"].dt.month.astype(int)
    df["day"] = df["Date"].dt.day.astype(int)
    df["Date"] = df["Date"].dt.strftime("%Y-%m-%d")

    return save_clean_and_split(
        "kaggle_rossmann_demand_1m",
        df,
        chronological_col="Date",
        impute_median_cols=["CompetitionDistance", "sales_lag1", "sales_lag7", "sales_roll7_mean"],
        notes=[
            "Joined 1,017,209 daily store demand records with 1,115 store metadata profiles",
            "Standardized mixed StateHoliday ('0'/0), flagged missing competition distance, and built causal sales lags",
            "Split chronologically 70/30 on Date",
        ],
        platform="Kaggle (pratyushakar/rossmann-store-sales)",
    )


def clean_walmart_421k() -> dict[str, Any]:
    """Dataset 16 (Kaggle 421k): Walmart Store x Dept Weekly Sales + Macro Features."""
    tr = pd.read_csv(RAW_DIR / "kaggle_walmart_421k__train.csv")
    feat = pd.read_csv(RAW_DIR / "kaggle_walmart_421k__features.csv").drop(columns=["IsHoliday"])
    sto = pd.read_csv(RAW_DIR / "kaggle_walmart_421k__stores.csv")
    df = tr.merge(feat, on=["Store", "Date"], how="left").merge(sto, on="Store", how="left")
    df["IsHoliday"] = df["IsHoliday"].astype(int)
    md_cols = ["MarkDown1", "MarkDown2", "MarkDown3", "MarkDown4", "MarkDown5"]
    df["has_markdown_flag"] = df[md_cols].notna().any(axis=1).astype(np.int8)
    for c in md_cols:
        df[c] = df[c].fillna(0.0)

    df["Date"] = pd.to_datetime(df["Date"])
    df = df.sort_values(["Store", "Dept", "Date"]).reset_index(drop=True)
    grp = df.groupby(["Store", "Dept"])
    df["weekly_sales_lag1"] = grp["Weekly_Sales"].shift(1)
    df["weekly_sales_lag4"] = grp["Weekly_Sales"].shift(4)
    df["weekly_sales_roll4_mean"] = grp["Weekly_Sales"].transform(lambda s: s.shift(1).rolling(4, min_periods=1).mean())
    df["year"] = df["Date"].dt.year.astype(int)
    df["month"] = df["Date"].dt.month.astype(int)
    df["week"] = df["Date"].dt.isocalendar().week.astype(int)
    df["Date"] = df["Date"].dt.strftime("%Y-%m-%d")

    return save_clean_and_split(
        "kaggle_walmart_demand_421k",
        df,
        chronological_col="Date",
        impute_median_cols=["weekly_sales_lag1", "weekly_sales_lag4", "weekly_sales_roll4_mean"],
        notes=[
            "Joined 421,570 store-department weekly records with store sizes and macro features (CPI, Fuel, Unemployment, MarkDown1-5)",
            "Built causal weekly sales lags and split chronologically 70/30",
        ],
        platform="Kaggle (aslanahmedov/walmart-sales-forecast)",
    )


def clean_uci_online_retail_ii() -> dict[str, Any]:
    """Dataset 17 (UCI ID 502): Online Retail II (~1.03M deduplicated warehouse SKU invoice lines)."""
    xl = pd.read_excel(RAW_DIR / "uci_online_retail_ii__online_retail_II.xlsx", sheet_name=None)
    df = pd.concat(xl.values(), ignore_index=True)
    df = df.drop_duplicates().reset_index(drop=True)
    df.columns = ["invoice", "stock_code", "description", "quantity", "invoice_date", "price", "customer_id", "country"]
    df["invoice"] = df["invoice"].astype(str).str.strip()
    df["stock_code"] = df["stock_code"].astype(str).str.strip()
    df["is_canceled"] = df["invoice"].str.startswith("C").astype(np.int8)
    df["customer_id_missing_flag"] = df["customer_id"].isna().astype(np.int8)
    df["customer_id"] = df["customer_id"].fillna(-1).astype(np.int64)
    df["description"] = df["description"].fillna("Unknown").astype(str).str.strip()
    df = df[df["price"] >= 0].copy()
    df["line_revenue"] = df["quantity"] * df["price"]

    dt = pd.to_datetime(df["invoice_date"])
    df["year"] = dt.dt.year.astype(int)
    df["month"] = dt.dt.month.astype(int)
    df["day_of_week"] = dt.dt.dayofweek.astype(int)
    df["hour"] = dt.dt.hour.astype(int)
    df["invoice_date"] = dt.dt.strftime("%Y-%m-%d %H:%M:%S")

    return save_clean_and_split(
        "uci_online_retail_ii",
        df,
        chronological_col="invoice_date",
        notes=[
            "Merged 2009-2010 and 2010-2011 Excel sheets (~1.07M raw) and removed ~34k exact duplicate rows",
            "Flagged canceled invoices ('C*'), removed negative price anomalies, filled missing Customer IDs/descriptions, and split chronologically 70/30",
        ],
        platform="UCI Machine Learning Repository (ID 502: Online Retail II)",
    )


def clean_vynfi_sc_events() -> dict[str, Any]:
    """Dataset 18 (Hugging Face 320k): VynFi Supply Chain OCEL Process Events & Anomalies."""
    ev = pd.read_parquet(RAW_DIR / "hf_vynfi_sc__events_train-00000-of-00001.parquet")
    df = pd.DataFrame({
        "event_id": ev["event_id"].astype(str),
        "activity_id": ev["activity_id"].astype(str),
        "lifecycle": ev["lifecycle"].astype(str),
        "resource_id": ev["resource_id"].astype(str),
        "company_code": ev["company_code"].astype(str),
        "from_state": ev["from_state"].fillna("none").astype(str),
        "to_state": ev["to_state"].fillna("none").astype(str),
        "resource_workload": pd.to_numeric(ev["resource_workload"], errors="coerce").fillna(0.0),
        "amount": pd.to_numeric(ev["attributes.amount"], errors="coerce"),
        "invoice_amount": pd.to_numeric(ev["attributes.invoice_amount"], errors="coerce"),
        "payment_amount": pd.to_numeric(ev["attributes.payment_amount"], errors="coerce"),
        "is_anomaly": ev["is_anomaly"].astype(np.int8),
    })
    df["amount_missing_flag"] = df["amount"].isna().astype(np.int8)
    df["invoice_missing_flag"] = df["invoice_amount"].isna().astype(np.int8)
    df["payment_missing_flag"] = df["payment_amount"].isna().astype(np.int8)
    df["amount"] = df["amount"].fillna(0.0)
    df["invoice_amount"] = df["invoice_amount"].fillna(0.0)
    df["payment_amount"] = df["payment_amount"].fillna(0.0)

    ts = pd.to_datetime(ev["timestamp"], errors="coerce")
    df["year"] = ts.dt.year.fillna(0).astype(int)
    df["month"] = ts.dt.month.fillna(0).astype(int)
    df["day_of_week"] = ts.dt.dayofweek.fillna(0).astype(int)
    df["hour"] = ts.dt.hour.fillna(0).astype(int)
    df = df.drop_duplicates().reset_index(drop=True)

    return save_clean_and_split(
        "hf_vynfi_sc_events",
        df,
        stratify_col=df["is_anomaly"],
        notes=[
            "Extracted 320,459 supply-chain OCEL process events with explicit amount missingness flags and parsed timestamps",
        ],
        platform="Hugging Face (VynFi/vynfi-supply-chain-ocel)",
    )


def archive_excluded_sources() -> list[dict[str, str]]:
    """Audit and cleanly archive redundant/noisy/out-of-scope datasets so training remains pure."""
    excluded = [
        ("hf_sc_disruption_recovery.csv", "Exact MD5 duplicate of Kaggle supply_chain_disruption_recovery.csv (deduplicated)"),
        ("kaggle_sc_general__dynamic_supply_chain_logistics_dataset_with_country.csv", "3.5x supplier-repeated expansion of kaggle_logistics_sc (excluded to avoid train/test memorization)"),
        ("kaggle_retail_sc_analytics__Retail_Supply_Chain_Analytics_Dataset.csv", "200,000-row synthetic uniform noise (CV R2=-0.012 across Stockout_Risk, Units_Sold, Demand_Forecast)"),
        ("gh_h2o_product_backorders.csv", "19,053-row subset superseded by full 1.93M-row Product Backorders dataset (excluded to prevent train/test overlap)"),
        ("kaggle_kush_backorder__BackOrders.csv", "61,589-row subset superseded by full 1.93M-row Product Backorders dataset (excluded to prevent train/test overlap)"),
        ("kaggle_wh_ops__iot_warehouse_optimization_dataset.csv", "Constant warehouse_operation_status='Optimized' & uniform random maintenance_alert (CV=48.9%); archived cleanly"),
        ("kaggle_strategic_demand__demand_forecasting_dataset.csv", "Uncorrelated random target future_demand (CV R2=-0.08); archived cleanly"),
        ("kaggle_stockout_risk__inventory_demand_stockout_risk.csv", "Weak/random synthetic target stockout_risk (CV=72.0% < majority 75.4%); archived cleanly"),
        ("gh_inventory_supply_chain.csv", "Weak/random synthetic Backorder (CV=89.8% < majority 90.3%); archived cleanly"),
        ("kaggle_dataco__tokenized_access_logs.csv", "Web click IP access logs (out of warehouse inventory scope)"),
        ("hf_sampoq_supply_chain_10k.csv", "SEC 10-K company ticker entity graph (no inventory/demand features)"),
    ]
    records = []
    for fname, reason in excluded:
        src = RAW_DIR / fname
        if not src.exists():
            continue
        if fname in (
            "kaggle_dataco__tokenized_access_logs.csv",
            "kaggle_sc_general__dynamic_supply_chain_logistics_dataset_with_country.csv",
            "kaggle_retail_sc_analytics__Retail_Supply_Chain_Analytics_Dataset.csv",
        ):
            # Record audit entry without duplicating huge excluded raw files
            records.append({"raw_file": fname, "reason": reason, "archived_copy": "referenced_in_raw_data_only"})
            continue
        df = pd.read_csv(src, low_memory=False).drop_duplicates()
        out = ARCHIVE_DIR / f"{src.stem}_archived.csv"
        df.to_csv(out, index=False)
        records.append({"raw_file": fname, "rows": int(len(df)), "reason": reason, "archived_copy": str(out.relative_to(ROOT))})
        print(f"[ARCHIVED] {fname:60s} | {reason}")
    return records


def main() -> None:
    manifest: list[dict[str, Any]] = []
    manifest.append(clean_ppt_core())
    manifest.append(clean_hf_3tier_warehouse())
    manifest.append(clean_disruption_recovery())
    manifest.append(clean_dynamic_logistics())
    manifest.append(clean_global_route_disruptions())
    manifest.append(clean_retail_inventory_forecast())
    manifest.append(clean_full_backorders_1_9m())
    manifest.append(clean_optimum_supply_chain())
    manifest.append(clean_dataco_supply_chain())
    manifest.extend(clean_supporting_tables())
    manifest.append(clean_historical_wh_demand_1m())
    manifest.append(clean_rossmann_1m())
    manifest.append(clean_walmart_421k())
    manifest.append(clean_uci_online_retail_ii())
    manifest.append(clean_vynfi_sc_events())

    archived = archive_excluded_sources()

    report = {
        "split_policy": "70% Training (clean data/train_70/) / 30% Held-Out Testing (clean data/test_30/)",
        "datasets": manifest,
        "excluded_or_deduplicated": archived,
        "total_clean_rows_active": int(sum(d["rows_total"] for d in manifest)),
        "total_train_70_rows": int(sum(d["train_70_rows"] for d in manifest)),
        "total_test_30_rows": int(sum(d["test_30_rows"] for d in manifest)),
    }
    out_json = CLEAN_DIR / "cleaning_and_split_manifest.json"
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)

    # Human-readable cleaning report (aligned with PPT Slide 10's cleaning_report.txt!)
    lines = [
        "SMART WAREHOUSE: INVENTORY ALLOCATION & DISRUPTION RECOVERY",
        "DATA CLEANING & 70/30 TRAIN-TEST SPLIT REPORT",
        "=" * 72,
        f"Active Cleaned Datasets : {len(manifest)}",
        f"Total Clean Rows        : {report['total_clean_rows_active']:,}",
        f"Total 70% Train Rows    : {report['total_train_70_rows']:,}",
        f"Total 30% Test Rows     : {report['total_test_30_rows']:,}",
        "",
    ]
    for d in manifest:
        lines.append(
            f"- {d['dataset']} [{d['platform']}]: {d['rows_total']:,} rows x {d['cols']} cols | "
            f"Train 70%={d['train_70_rows']:,} ({d['train_pct']}%) | Test 30%={d['test_30_rows']:,} ({d['test_pct']}%) | "
            f"Nulls={d['nulls_after_clean']} | Split={d['split_mode']}"
        )
        for n in d["notes"]:
            lines.append(f"    * {n}")
    lines.append("\nExcluded / Deduplicated Datasets (Zero-Leakage & Signal Audit):")
    for a in archived:
        lines.append(f"- {a['raw_file']}: {a['reason']}")

    (CLEAN_DIR / "cleaning_report.txt").write_text("\n".join(lines), encoding="utf-8")
    print(f"\nCleaning & 70/30 splits complete! Total active rows: {report['total_clean_rows_active']:,}")


if __name__ == "__main__":
    main()
