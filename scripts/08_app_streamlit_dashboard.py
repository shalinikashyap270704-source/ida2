"""Interactive Smart Warehouse Decision-Support & RL Recovery Dashboard (Streamlit).
Implements PPT Slide 4 & Slide 9 deliverables: imbalance diagnostics, driver rankings,
cross-platform ML benchmarks, and live Reinforcement Learning allocation & disruption recovery.
"""

from __future__ import annotations

import json
from pathlib import Path

import lightgbm  # noqa: F401  # Import before sklearn/joblib on Windows to avoid OpenMP DLL init clash
import xgboost  # noqa: F401
import torch
import joblib
import numpy as np
import pandas as pd
import streamlit as st

ROOT = Path(__file__).resolve().parent.parent
CLEAN_DIR = ROOT / "clean data"
MODELS_DIR = ROOT / "models"

st.set_page_config(
    page_title="Smart Warehouse AI & RL Recovery",
    page_icon="📦",
    layout="wide",
)


@st.cache_data
def load_data() -> tuple[pd.DataFrame, pd.DataFrame, list[dict], dict]:
    te = pd.read_csv(CLEAN_DIR / "test_30" / "fused_warehouse_test_30.csv")
    full = pd.read_csv(CLEAN_DIR / "ppt_warehouse_inventory_clean.csv")
    ml_metrics = json.loads((MODELS_DIR / "ml_benchmark_metrics.json").read_text(encoding="utf-8"))
    rl_metrics = json.loads((MODELS_DIR / "rl_metrics.json").read_text(encoding="utf-8"))
    return full, te, ml_metrics, rl_metrics


@st.cache_resource
def load_models():
    ppt_bundle = joblib.load(MODELS_DIR / "ppt_core_ml_bundle.joblib")
    rl_bundle = joblib.load(MODELS_DIR / "rl_policies_bundle.joblib")
    return ppt_bundle, rl_bundle


def main() -> None:
    st.title("Smart Warehouse: Inventory Allocation & Disruption Recovery")
    st.caption("Multi-Platform ML + Deep Reinforcement Learning Decision-Support Prototype (70% Train / 30% Held-Out Test)")

    full_df, test_df, ml_metrics, rl_metrics = load_data()
    ppt_bundle, rl_bundle = load_models()

    tab1, tab2, tab3, tab4 = st.tabs([
        "1. Warehouse Imbalance & Drivers (PPT Core)",
        "2. Multi-Platform ML Benchmarks (70/30)",
        "3. RL Inventory Allocation & Disruption Recovery",
        "4. Live Record Inspector & Action Recommender",
    ])

    with tab1:
        st.subheader("Portfolio Health Overview (15,000 Clean Records)")
        c1, c2, c3, c4 = st.columns(4)
        non_opt_pct = 100.0 * (full_df["inventory_status"] != "Optimal").mean()
        c1.metric("Non-Optimal Records", f"{non_opt_pct:.1f}%", "54.2% PPT baseline")
        c2.metric("Stockout Events", f"{int(full_df['stockout_event'].sum()):,}", f"{int(full_df['stockout_with_positive_stock_flag'].sum())} w/ stock > 0")
        c3.metric("Avg Overstock Holding Cost", f"${full_df.loc[full_df['inventory_status']=='Overstock', 'inventory_holding_cost'].mean():,.0f}")
        c4.metric("Avg Optimal Holding Cost", f"${full_df.loc[full_df['inventory_status']=='Optimal', 'inventory_holding_cost'].mean():,.0f}")

        col_a, col_b = st.columns(2)
        with col_a:
            st.markdown("**Inventory Status by Warehouse**")
            wh_tab = pd.crosstab(full_df["warehouse_id"], full_df["inventory_status"])
            st.bar_chart(wh_tab)
        with col_b:
            st.markdown("**Inventory Status by Storage Zone**")
            zn_tab = pd.crosstab(full_df["storage_zone"], full_df["inventory_status"])
            st.bar_chart(zn_tab)

        st.markdown("**Top Ranked Drivers of Inventory Imbalance (LightGBM + RandomForest Gain)**")
        drv_df = pd.DataFrame(ml_metrics[0]["top_drivers"][:15])
        st.bar_chart(drv_df.set_index("feature")["importance"])

    with tab2:
        st.subheader("Cross-Platform ML & Deep Learning Accuracy (Evaluated on Held-Out 30% Test Sets)")
        rows = []
        for item in ml_metrics:
            ens = item["ensemble"]
            metric_str = (
                f"Acc={ens['accuracy']:.4f} | MacroF1={ens['macro_f1']:.4f}"
                if item["type"] == "classification"
                else f"R²={ens['r2']:.4f} | MAE={ens['mae']:.3f}"
            )
            rows.append({
                "Task": item["task"],
                "Type": item["type"],
                "Train (70%)": item["train_rows"],
                "Test (30%)": item["test_rows"],
                "Features": item["n_features"],
                "Ensemble Performance": metric_str,
            })
        st.dataframe(pd.DataFrame(rows), use_container_width=True)

        sc_path = MODELS_DIR / "scaling_curve_1_93m.json"
        if sc_path.exists():
            st.markdown("**Data Scaling Curve (10K → 1.35M Training Rows on Fixed 578,981 Held-Out Test Rows)**")
            sc_df = pd.DataFrame(json.loads(sc_path.read_text(encoding="utf-8")))
            st.dataframe(sc_df, use_container_width=True)
            st.line_chart(sc_df.set_index("train_rows")[["roc_auc", "pr_auc", "macro_f1"]])

        sel_task = st.selectbox("Inspect Model Breakdown", [m["task"] for m in ml_metrics])
        chosen = next(m for m in ml_metrics if m["task"] == sel_task)
        st.json(chosen)

    with tab3:
        st.subheader("Reinforcement Learning: Inventory Allocation & Disruption Recovery")
        m1 = rl_metrics["module_1_inventory_mdp"]
        m2 = rl_metrics["module_2_disruption_recovery_bandit"]
        m3 = rl_metrics["module_3_linucb_router"]

        k1, k2, k3, k4 = st.columns(4)
        k1.metric("DQN Cost Savings vs Static WMS", f"{m1['dqn_cost_savings_vs_static_wms_pct']:+.1f}%")
        k2.metric("DQN Stockout Reduction vs WMS", f"{m1['dqn_stockout_reduction_vs_wms_pct']:+.1f}%")
        k3.metric("RL Disruption Days Saved", f"{m2['recovery_days_saved_per_event']:+.2f} days")
        k4.metric("LinUCB Router Test Accuracy", f"{m3['linucb_test_accuracy']:.4f}")

        st.markdown("**Module 1: 30-Day Sequential MDP Policy Comparison (300 Held-Out Test Episodes)**")
        st.dataframe(pd.DataFrame(m1["policies"]), use_container_width=True)

        st.markdown("**Module 2: Contextual Policy-Gradient Disruption Recovery (30,000 Held-Out Test Events)**")
        st.json(m2)

    with tab4:
        st.subheader("Live Held-Out Record Inspector & RL Action Recommendation")
        idx = st.slider("Select Test Record Index (from 30% Held-Out Set)", 0, len(test_df) - 1, 0)
        row = test_df.iloc[[idx]]

        b_status = ppt_bundle["inventory_status_full"]
        X_row = row[b_status["feature_cols"]].copy()
        for c in b_status["cat_cols"]:
            X_row[c] = X_row[c].astype(str)
        if b_status["cat_cols"]:
            X_row[b_status["cat_cols"]] = b_status["encoder"].transform(X_row[b_status["cat_cols"]])
        X_arr = X_row.to_numpy(dtype=np.float32)

        w_sum_cls = sum(b_status["weights"][k] for k in b_status["models"])
        proba = sum(
            (b_status["weights"][k] / w_sum_cls) * b_status["models"][k].predict_proba(X_arr)
            for k in b_status["models"]
        )
        pred_cls = b_status["label_encoder"].inverse_transform([int(np.argmax(proba[0]))])[0]

        b_so = ppt_bundle["stockout_event"]
        X_so = row[b_so["feature_cols"]].copy()
        for c in b_so["cat_cols"]:
            X_so[c] = X_so[c].astype(str)
        if b_so["cat_cols"]:
            X_so[b_so["cat_cols"]] = b_so["encoder"].transform(X_so[b_so["cat_cols"]])
        w_sum_so = sum(b_so["weights"][k] for k in b_so["models"])
        so_prob = float(sum(
            (b_so["weights"][k] / w_sum_so) * b_so["models"][k].predict_proba(X_so.to_numpy(dtype=np.float32))[:, 1]
            for k in b_so["models"]
        )[0])

        # RL Double-DQN Recommended Action
        r0 = row.iloc[0]
        mdp_art = rl_bundle["mdp"]
        inv_map = {"A": 1.0, "B": 0.6, "C": 0.3}
        prio_map = {"Low": 0.25, "Medium": 0.5, "High": 0.75, "Urgent": 1.0}
        max_cap = max(float(r0["maximum_stock_capacity"]), 200.0)
        state = np.array([
            float(r0["current_stock_level"]) / max_cap,
            min(float(r0["current_stock_level"]) / max(float(r0["reorder_point"]), 1.0), 3.0) / 3.0,
            min(float(r0["current_stock_level"]) / max(float(r0["minimum_stock_level"]), 1.0), 5.0) / 5.0,
            min(float(r0["current_stock_level"]) / max(float(r0["daily_demand"]), 1.0), 30.0) / 30.0,
            min(float(r0["incoming_quantity"]) / max_cap, 1.0),
            min(float(r0["forecasted_demand"]) / max_cap, 1.0),
            float(r0["anomaly_score"]),
            min(float(r0["equipment_downtime_min"]), 60.0) / 60.0,
            min(max(round(float(r0["supplier_lead_time_days"]) / 3.0), 2), 10) / 10.0,
            inv_map.get(str(r0["inventory_class"]), 0.6),
            prio_map.get(str(r0["order_priority"]), 0.5),
            1.0 if str(r0["anomaly_status"]) != "Normal" else 0.0,
        ], dtype=np.float32)

        # Inline DuelingDQN inference
        trunk = torch.nn.Sequential(
            torch.nn.Linear(12, 128), torch.nn.LayerNorm(128), torch.nn.ReLU(),
            torch.nn.Linear(128, 128), torch.nn.ReLU(),
        )
        val_net = torch.nn.Sequential(torch.nn.Linear(128, 64), torch.nn.ReLU(), torch.nn.Linear(64, 1))
        adv_net = torch.nn.Sequential(torch.nn.Linear(128, 64), torch.nn.ReLU(), torch.nn.Linear(64, 5))

        class _DQN(torch.nn.Module):
            def __init__(self):
                super().__init__()
                self.trunk, self.val, self.adv = trunk, val_net, adv_net
            def forward(self, x):
                h = self.trunk(x)
                v, a = self.val(h), self.adv(h)
                return v + (a - a.mean(dim=-1, keepdim=True))

        dqn = _DQN()
        dqn.load_state_dict(mdp_art["dqn_state_dict"])
        dqn.eval()
        with torch.no_grad():
            q_vals = dqn(torch.from_numpy(state).unsqueeze(0))[0].numpy()
        rl_action = mdp_art["action_names"][int(np.argmax(q_vals))]

        st.write({
            "record_id": r0["record_id"],
            "warehouse_id": r0["warehouse_id"],
            "storage_zone": r0["storage_zone"],
            "product_category": r0["product_category"],
            "actual_status": r0["inventory_status"],
            "predicted_status": pred_cls,
            "stockout_probability": round(so_prob, 4),
            "rl_recommended_action": rl_action,
            "current_stock": int(r0["current_stock_level"]),
            "daily_demand": int(r0["daily_demand"]),
            "reorder_point": int(r0["reorder_point"]),
        })


if __name__ == "__main__":
    main()
