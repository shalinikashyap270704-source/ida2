"""Train and evaluate the 3-Module Reinforcement Learning (RL) System for
Smart Warehouse Inventory Allocation & Disruption Recovery, strictly trained on
'clean data/train_70/' and evaluated out-of-sample on 'clean data/test_30/'.

Modules:
  1. Double-DQN (PyTorch) + Tabular Q-Learning: Sequential 30-day multi-warehouse
     inventory allocation & disruption recovery agent.
  2. Policy-Gradient / Advantage Actor-Critic Contextual Bandit: Optimal disruption
     recovery strategy selector trained & evaluated via Doubly-Robust OPE on 100k events.
  3. LinUCB Contextual Bandit Meta-Router: Adaptive ML model selection across
     warehouse zones, demand patterns, and anomaly regimes.
"""

from __future__ import annotations

import json
import random
from collections import deque
from pathlib import Path
from typing import Any

import joblib
import numpy as np
import pandas as pd
import torch
import torch.nn as nn
from lightgbm import LGBMRegressor
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score
from sklearn.preprocessing import OneHotEncoder, StandardScaler

ROOT = Path(__file__).resolve().parent.parent
TRAIN_DIR = ROOT / "clean data" / "train_70"
TEST_DIR = ROOT / "clean data" / "test_30"
MODELS_DIR = ROOT / "models"
MODELS_DIR.mkdir(parents=True, exist_ok=True)

SEED = 42
np.random.seed(SEED)
random.seed(SEED)
torch.manual_seed(SEED)


# ==============================================================================
# MODULE 1: SEQUENTIAL MDP — DOUBLE-DQN & TABULAR Q-LEARNING FOR INVENTORY & RECOVERY
# ==============================================================================
ACTION_NAMES = [
    "Hold_Monitor",
    "Standard_Replenish",
    "Proactive_Buffer_Build",
    "Expedited_CrossWH_Transfer",
    "Clearance_Rebalance",
]


class SmartWarehouseEnv:
    """Empirical 30-day Smart Warehouse Inventory & Disruption Recovery MDP."""

    def __init__(self, records_df: pd.DataFrame, horizon: int = 30, seed: int = 42) -> None:
        self.df = records_df.reset_index(drop=True)
        self.horizon = horizon
        self.rng = np.random.default_rng(seed)

        self.inv_map = {"A": 1.0, "B": 0.6, "C": 0.3}
        self.prio_map = {"Low": 0.25, "Medium": 0.5, "High": 0.75, "Urgent": 1.0}

        # State tracking per step
        self.row_idx = 0
        self.t = 0
        self.stock = 0.0
        self.max_cap = 1.0
        self.min_lvl = 1.0
        self.reorder_pt = 1.0
        self.reorder_qty = 1.0
        self.base_demand = 1.0
        self.lead_time = 5
        self.unit_cost = 10.0
        self.hold_rate = 0.01
        self.anomaly = 0.1
        self.downtime = 0.0
        self.inv_cls = 0.6
        self.prio = 0.5
        self.disruption_days_left = 0
        self.pipeline: list[tuple[int, float]] = []

    def reset(self, row_idx: int | None = None, inject_disruption: bool = False) -> np.ndarray:
        if row_idx is None:
            row_idx = int(self.rng.integers(0, len(self.df)))
        self.row_idx = row_idx
        r = self.df.iloc[row_idx]

        self.t = 0
        self.max_cap = float(max(r["maximum_stock_capacity"], 200.0))
        self.min_lvl = float(max(r["minimum_stock_level"], 20.0))
        self.reorder_pt = float(max(r["reorder_point"], self.min_lvl))
        self.reorder_qty = float(max(r["reorder_quantity"], 50.0))
        self.stock = float(np.clip(r["current_stock_level"], 0.0, self.max_cap))
        self.base_demand = float(max(r["daily_demand"], 10.0))
        self.lead_time = int(np.clip(round(float(r["supplier_lead_time_days"]) / 3.0), 2, 10))
        self.unit_cost = float(max(r["unit_product_cost"], 1.0))
        self.hold_rate = float(np.clip(r["inventory_holding_cost"] / max(self.stock * self.unit_cost, 100.0), 0.002, 0.05))
        self.anomaly = float(np.clip(r["anomaly_score"], 0.0, 1.0))
        self.downtime = float(np.clip(r["equipment_downtime_min"], 0.0, 60.0))
        self.inv_cls = self.inv_map.get(str(r["inventory_class"]), 0.6)
        self.prio = self.prio_map.get(str(r["order_priority"]), 0.5)
        self.pipeline = []

        if inject_disruption:
            self.disruption_days_left = int(self.rng.integers(4, 9))
            self.anomaly = max(self.anomaly, 0.55)
        else:
            self.disruption_days_left = 0

        return self._get_state()

    def _pending_qty(self) -> float:
        return float(sum(qty for _, qty in self.pipeline))

    def _get_state(self) -> np.ndarray:
        dos = min(self.stock / max(self.base_demand, 1.0), 30.0) / 30.0
        eff_demand = self.base_demand * (1.75 if self.disruption_days_left > 0 else 1.0)
        return np.array(
            [
                self.stock / self.max_cap,
                min(self.stock / max(self.reorder_pt, 1.0), 3.0) / 3.0,
                min(self.stock / max(self.min_lvl, 1.0), 5.0) / 5.0,
                dos,
                min(self._pending_qty() / self.max_cap, 1.0),
                min(eff_demand / self.max_cap, 1.0),
                self.anomaly,
                self.downtime / 60.0,
                self.lead_time / 10.0,
                self.inv_cls,
                self.prio,
                1.0 if self.disruption_days_left > 0 else 0.0,
            ],
            dtype=np.float32,
        )

    def step(self, action: int) -> tuple[np.ndarray, float, bool, dict[str, Any]]:
        self.t += 1

        # Stochastic disruption injection mid-episode (12% chance if not already disrupted)
        if self.disruption_days_left == 0 and self.rng.random() < 0.08:
            self.disruption_days_left = int(self.rng.integers(3, 7))
        elif self.disruption_days_left > 0:
            self.disruption_days_left -= 1

        disrupted = self.disruption_days_left > 0
        eff_lead = self.lead_time + (3 if disrupted else 0)

        # Receive pipeline arrivals due today
        arrived = sum(qty for arr_t, qty in self.pipeline if arr_t <= self.t)
        self.pipeline = [(arr_t, qty) for arr_t, qty in self.pipeline if arr_t > self.t]
        self.stock = min(self.max_cap, self.stock + arrived)

        # Execute action
        action_cost = 0.0
        rebalanced_qty = 0.0
        if action == 1:  # Standard Replenish
            qty = min(self.reorder_qty, max(self.max_cap * 0.65 - self.stock, 0.0))
            if qty > 0:
                self.pipeline.append((self.t + eff_lead, qty))
                action_cost = 35.0 + 0.01 * qty * self.unit_cost
        elif action == 2:  # Proactive Buffer Build
            qty = min(self.reorder_qty * 1.5, max(self.max_cap * 0.72 - self.stock, 0.0))
            if qty > 0:
                self.pipeline.append((self.t + eff_lead, qty))
                action_cost = 55.0 + 0.012 * qty * self.unit_cost
        elif action == 3:  # Expedited / Cross-Warehouse Emergency Transfer (1-day recovery!)
            target_lvl = 0.50 * self.max_cap
            qty = min(max(self.reorder_qty, target_lvl - self.stock), self.max_cap * 0.70 - self.stock)
            if qty > 0:
                self.pipeline.append((self.t + 1, qty))
                action_cost = 95.0 + 0.025 * qty * self.unit_cost
        elif action == 4:  # Clearance / Outbound Rebalance (cut overstock > 65% max)
            if self.stock > 0.65 * self.max_cap:
                rebalanced_qty = 0.30 * (self.stock - 0.50 * self.max_cap)
                self.stock -= rebalanced_qty
                action_cost = 20.0

        # Realize daily demand (with surge during disruptions)
        mult = self.rng.uniform(1.45, 2.15) if disrupted else self.rng.uniform(0.75, 1.25)
        demand_today = float(max(1.0, self.base_demand * mult))

        fulfilled = min(self.stock, demand_today)
        shortage = max(0.0, demand_today - self.stock)
        self.stock = max(0.0, self.stock - demand_today)
        is_stockout = shortage > 0.0

        # Economics grounded in PPT Slide 3 (Overstock holding ~1,345 vs Optimal ~824 + backorder penalty)
        util_ratio = self.stock / self.max_cap
        overstock_mult = 1.65 if util_ratio > 0.75 else 1.0
        holding_cost = (self.stock * self.unit_cost * self.hold_rate * overstock_mult) / 10.0
        holding_cost = float(np.clip(holding_cost, 5.0, 2200.0))
        stockout_penalty = shortage * self.unit_cost * (0.28 + 0.15 * self.prio)

        # Optimal operating band bonus [0.28 .. 0.72 capacity] and no stockout
        in_optimal = (not is_stockout) and (0.25 <= util_ratio <= 0.75) and (self.stock > self.reorder_pt)
        in_overstock = util_ratio > 0.75
        band_bonus = 85.0 if in_optimal else (-120.0 if in_overstock else 0.0)

        raw_cost = holding_cost + stockout_penalty + action_cost
        reward = float((band_bonus - raw_cost) / 500.0)

        done = self.t >= self.horizon
        info = {
            "holding_cost": holding_cost,
            "stockout_penalty": stockout_penalty,
            "action_cost": action_cost,
            "total_cost": raw_cost,
            "is_stockout": int(is_stockout),
            "is_overstock": int(in_overstock),
            "is_optimal": int(in_optimal),
            "demand": demand_today,
            "fulfilled": fulfilled,
            "rebalanced_qty": rebalanced_qty,
        }
        return self._get_state(), reward, done, info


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


def discretize_state(s: np.ndarray) -> tuple[int, int, int, int]:
    """Compact state binning for Tabular Q-Learning comparison."""
    util_bin = int(min(max(s[0] * 4.0, 0), 3))       # 0..3
    reord_bin = 0 if s[1] < 0.34 else (1 if s[1] < 0.5 else 2)
    pend_bin = 1 if s[4] > 0.05 else 0
    dis_bin = int(s[11] > 0.5)
    return (util_bin, reord_bin, pend_bin, dis_bin)


def train_dqn_and_tabular_q(train_df: pd.DataFrame, test_df: pd.DataFrame) -> tuple[dict[str, Any], dict[str, Any]]:
    env = SmartWarehouseEnv(train_df, horizon=30, seed=SEED)
    q_net = DuelingDQN(12, 5)
    tgt_net = DuelingDQN(12, 5)
    tgt_net.load_state_dict(q_net.state_dict())
    opt = torch.optim.Adam(q_net.parameters(), lr=1.5e-3)
    loss_fn = nn.SmoothL1Loss()

    replay: deque = deque(maxlen=40000)
    gamma = 0.94
    batch_size = 128
    n_episodes = 550

    # Tabular Q-table trained alongside on the same train_70 env
    q_table: dict[tuple[int, int, int, int], np.ndarray] = {}
    env_tab = SmartWarehouseEnv(train_df, horizon=30, seed=SEED + 1)
    alpha_q = 0.15

    episode_rewards = []
    for ep in range(n_episodes):
        eps = max(0.05, 0.85 * (0.992 ** ep))
        s = env.reset(inject_disruption=(ep % 3 == 0))
        st_tab = env_tab.reset(inject_disruption=(ep % 3 == 0))
        ep_rew = 0.0

        for _ in range(30):
            # DQN step
            if random.random() < eps:
                a = random.randrange(5)
            else:
                with torch.no_grad():
                    a = int(q_net(torch.from_numpy(s).unsqueeze(0)).argmax(dim=1).item())
            ns, r, done, _ = env.step(a)
            replay.append((s, a, r, ns, float(done)))
            s = ns
            ep_rew += r

            # Tabular Q step
            kb = discretize_state(st_tab)
            if kb not in q_table:
                q_table[kb] = np.zeros(5, dtype=np.float64)
            atab = random.randrange(5) if random.random() < eps else int(np.argmax(q_table[kb]))
            nst, rtab, dtab, _ = env_tab.step(atab)
            nkb = discretize_state(nst)
            if nkb not in q_table:
                q_table[nkb] = np.zeros(5, dtype=np.float64)
            q_table[kb][atab] += alpha_q * (rtab + gamma * (0.0 if dtab else np.max(q_table[nkb])) - q_table[kb][atab])
            st_tab = nst

            if len(replay) >= 512:
                batch = random.sample(replay, batch_size)
                bs = torch.tensor(np.array([b[0] for b in batch]), dtype=torch.float32)
                ba = torch.tensor([b[1] for b in batch], dtype=torch.int64).unsqueeze(1)
                br = torch.tensor([b[2] for b in batch], dtype=torch.float32).unsqueeze(1)
                bns = torch.tensor(np.array([b[3] for b in batch]), dtype=torch.float32)
                bd = torch.tensor([b[4] for b in batch], dtype=torch.float32).unsqueeze(1)

                q_sa = q_net(bs).gather(1, ba)
                with torch.no_grad():
                    next_a = q_net(bns).argmax(dim=1, keepdim=True)
                    q_next = tgt_net(bns).gather(1, next_a)
                    target = br + gamma * (1.0 - bd) * q_next
                loss = loss_fn(q_sa, target)
                opt.zero_grad()
                loss.backward()
                torch.nn.utils.clip_grad_norm_(q_net.parameters(), 2.0)
                opt.step()

        episode_rewards.append(ep_rew)
        if (ep + 1) % 20 == 0:
            tgt_net.load_state_dict(q_net.state_dict())

    # Evaluate strictly out-of-sample on 300 test_30 episodes (normal + disruption scenarios)
    q_net.eval()

    def eval_policy(policy_name: str, chooser) -> dict[str, Any]:
        eval_env = SmartWarehouseEnv(test_df, horizon=30, seed=999)
        tot_rew, tot_cost, tot_hold, tot_so_pen = [], [], [], []
        so_events, over_steps, opt_steps, dem_tot, ful_tot = 0, 0, 0, 0.0, 0.0
        action_hist = np.zeros(5, dtype=int)
        n_eval = 300
        for i in range(n_eval):
            row_i = int((i * 13) % len(test_df))
            s = eval_env.reset(row_idx=row_i, inject_disruption=(i % 3 == 0))
            er = 0.0
            for _ in range(30):
                a = chooser(s, eval_env)
                action_hist[a] += 1
                s, r, _, inf = eval_env.step(a)
                er += r
                tot_cost.append(inf["total_cost"])
                tot_hold.append(inf["holding_cost"])
                tot_so_pen.append(inf["stockout_penalty"])
                so_events += inf["is_stockout"]
                over_steps += inf["is_overstock"]
                opt_steps += inf["is_optimal"]
                dem_tot += inf["demand"]
                ful_tot += inf["fulfilled"]
            tot_rew.append(er)

        steps = n_eval * 30
        return {
            "policy": policy_name,
            "mean_episode_reward": round(float(np.mean(tot_rew)), 3),
            "mean_daily_total_cost": round(float(np.mean(tot_cost)), 2),
            "mean_daily_holding_cost": round(float(np.mean(tot_hold)), 2),
            "mean_daily_stockout_penalty": round(float(np.mean(tot_so_pen)), 2),
            "stockout_rate_pct": round(100.0 * so_events / steps, 2),
            "overstock_rate_pct": round(100.0 * over_steps / steps, 2),
            "optimal_band_pct": round(100.0 * opt_steps / steps, 2),
            "fill_rate_pct": round(100.0 * ful_tot / max(dem_tot, 1.0), 2),
            "action_distribution": {ACTION_NAMES[k]: int(action_hist[k]) for k in range(5)},
        }

    def static_wms_rule(s: np.ndarray, env_obj: SmartWarehouseEnv) -> int:
        # Traditional WMS static reorder-point rule (Slide 7 baseline)
        if env_obj.stock <= env_obj.reorder_pt and env_obj._pending_qty() == 0:
            return 1
        return 0

    def heuristic_action_rule(s: np.ndarray, env_obj: SmartWarehouseEnv) -> int:
        if s[0] > 0.75:
            return 4
        if s[1] <= 0.34 and env_obj._pending_qty() < env_obj.reorder_qty * 0.5:
            return 3 if s[11] > 0.5 else 1
        return 0

    def dqn_policy(s: np.ndarray, _: SmartWarehouseEnv) -> int:
        with torch.no_grad():
            return int(q_net(torch.from_numpy(s).unsqueeze(0)).argmax(dim=1).item())

    def tab_q_policy(s: np.ndarray, _: SmartWarehouseEnv) -> int:
        kb = discretize_state(s)
        return int(np.argmax(q_table[kb])) if kb in q_table else 0

    rng_eval = np.random.default_rng(77)
    res_dqn = eval_policy("PyTorch_Dueling_DoubleDQN_RL", dqn_policy)
    res_tab = eval_policy("Tabular_QLearning_RL", tab_q_policy)
    res_heu = eval_policy("PPT_Threshold_Heuristic", heuristic_action_rule)
    res_wms = eval_policy("Traditional_WMS_ReorderRule", static_wms_rule)
    res_rnd = eval_policy("Random_Baseline", lambda _s, _e: int(rng_eval.integers(0, 5)))

    cost_saved_pct = 100.0 * (res_wms["mean_daily_total_cost"] - res_dqn["mean_daily_total_cost"]) / max(res_wms["mean_daily_total_cost"], 1.0)
    so_cut_pct = 100.0 * (res_wms["stockout_rate_pct"] - res_dqn["stockout_rate_pct"]) / max(res_wms["stockout_rate_pct"], 0.01)

    print(
        f"[RL-MDP] Double-DQN Cost/day={res_dqn['mean_daily_total_cost']:.2f} vs WMS={res_wms['mean_daily_total_cost']:.2f} "
        f"({cost_saved_pct:+.1f}% savings) | Stockout={res_dqn['stockout_rate_pct']:.2f}% vs WMS={res_wms['stockout_rate_pct']:.2f}% | "
        f"FillRate={res_dqn['fill_rate_pct']:.2f}%"
    )

    metrics = {
        "module": "Module_1_Sequential_Inventory_Allocation_Disruption_RL",
        "train_episodes": n_episodes,
        "eval_episodes_test30": 300,
        "dqn_cost_savings_vs_static_wms_pct": round(float(cost_saved_pct), 2),
        "dqn_stockout_reduction_vs_wms_pct": round(float(so_cut_pct), 2),
        "policies": [res_dqn, res_tab, res_heu, res_wms, res_rnd],
        "reward_learning_curve_50ep_avg": [
            round(float(np.mean(episode_rewards[i : i + 50])), 3)
            for i in range(0, len(episode_rewards), 50)
        ],
    }
    artifacts = {
        "dqn_state_dict": q_net.state_dict(),
        "q_table": q_table,
        "action_names": ACTION_NAMES,
    }
    return metrics, artifacts


# ==============================================================================
# MODULE 2: CONTEXTUAL POLICY-GRADIENT RL FOR DISRUPTION RECOVERY (100k EVENTS)
# ==============================================================================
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


def train_disruption_recovery_rl() -> tuple[dict[str, Any], dict[str, Any]]:
    tr = pd.read_csv(TRAIN_DIR / "sc_disruption_recovery_train_70.csv")
    te = pd.read_csv(TEST_DIR / "sc_disruption_recovery_test_30.csv")

    ctx_cats = ["disruption_type", "industry", "supplier_region", "supplier_size"]
    ctx_nums = ["supplier_tier", "has_backup_supplier", "disruption_severity", "production_impact_pct"]
    actions = sorted(tr["response_type"].unique().tolist())
    a2i = {a: i for i, a in enumerate(actions)}

    ohe = OneHotEncoder(sparse_output=False, handle_unknown="ignore")
    scaler = StandardScaler()

    X_tr_ctx = np.hstack([ohe.fit_transform(tr[ctx_cats]), scaler.fit_transform(tr[ctx_nums])]).astype(np.float32)
    X_te_ctx = np.hstack([ohe.transform(te[ctx_cats]), scaler.transform(te[ctx_nums])]).astype(np.float32)

    y_tr_act = tr["response_type"].map(a2i).to_numpy()
    y_te_act = te["response_type"].map(a2i).to_numpy()

    # Composite disruption cost utility (minimize recovery days & revenue loss)
    def compute_utility(df_sub: pd.DataFrame) -> np.ndarray:
        cost = df_sub["full_recovery_days"] * 2500.0 + df_sub["revenue_loss_usd"] / 100.0 + 3000.0 * df_sub["permanent_supplier_change"]
        return (-cost / 100000.0).to_numpy(dtype=np.float32)

    u_tr = compute_utility(tr)
    u_te = compute_utility(te)

    # Fit outcome & recovery-days regressors strictly on train_70 (context + action -> outcome)
    X_tr_ca = np.hstack([X_tr_ctx, np.eye(len(actions), dtype=np.float32)[y_tr_act]])
    q_util_mdl = LGBMRegressor(n_estimators=220, num_leaves=47, learning_rate=0.05, random_state=SEED, n_jobs=-1, verbose=-1)
    q_days_mdl = LGBMRegressor(n_estimators=220, num_leaves=47, learning_rate=0.05, random_state=SEED, n_jobs=-1, verbose=-1)
    q_loss_mdl = LGBMRegressor(n_estimators=220, num_leaves=47, learning_rate=0.05, random_state=SEED, n_jobs=-1, verbose=-1)
    q_util_mdl.fit(X_tr_ca, u_tr)
    q_days_mdl.fit(X_tr_ca, tr["full_recovery_days"].to_numpy())
    q_loss_mdl.fit(X_tr_ca, tr["revenue_loss_usd"].to_numpy())

    # Logging propensity model on train_70 for Doubly-Robust Off-Policy Evaluation (OPE)
    prop_mdl = LogisticRegression(max_iter=300, random_state=SEED)
    prop_mdl.fit(X_tr_ctx, y_tr_act)
    te_prop = np.clip(prop_mdl.predict_proba(X_te_ctx), 0.03, 1.0)

    # Counterfactual action value table on train_70 & test_30
    q_tr_all = np.column_stack([
        q_util_mdl.predict(np.hstack([X_tr_ctx, np.tile(np.eye(len(actions), dtype=np.float32)[a], (len(X_tr_ctx), 1))]))
        for a in range(len(actions))
    ])
    q_te_all = np.column_stack([
        q_util_mdl.predict(np.hstack([X_te_ctx, np.tile(np.eye(len(actions), dtype=np.float32)[a], (len(X_te_ctx), 1))]))
        for a in range(len(actions))
    ])
    days_te_all = np.column_stack([
        q_days_mdl.predict(np.hstack([X_te_ctx, np.tile(np.eye(len(actions), dtype=np.float32)[a], (len(X_te_ctx), 1))]))
        for a in range(len(actions))
    ])
    loss_te_all = np.column_stack([
        q_loss_mdl.predict(np.hstack([X_te_ctx, np.tile(np.eye(len(actions), dtype=np.float32)[a], (len(X_te_ctx), 1))]))
        for a in range(len(actions))
    ])

    # Train PyTorch Contextual Policy Network via Advantage-Weighted Policy Gradient on train_70
    pol = DisruptionPolicyNet(X_tr_ctx.shape[1], len(actions))
    opt = torch.optim.AdamW(pol.parameters(), lr=2e-3, weight_decay=1e-4)
    X_t = torch.from_numpy(X_tr_ctx)
    Q_t = torch.from_numpy(q_tr_all.astype(np.float32))
    V_t = Q_t.mean(dim=1, keepdim=True)
    adv_t = torch.softmax((Q_t - V_t) * 8.0, dim=1)  # Soft policy-gradient target distribution

    pol.train()
    for _ in range(120):
        logits = pol(X_t)
        logp = torch.log_softmax(logits, dim=1)
        # Expected reward maximization + entropy bonus
        probs = torch.softmax(logits, dim=1)
        exp_q = (probs * Q_t).sum(dim=1).mean()
        kl_reg = -(adv_t * logp).sum(dim=1).mean()
        loss = -exp_q + 0.15 * kl_reg
        opt.zero_grad()
        loss.backward()
        opt.step()

    pol.eval()
    with torch.no_grad():
        te_probs = torch.softmax(pol(torch.from_numpy(X_te_ctx)), dim=1).numpy()
    rl_act_te = np.argmax(te_probs, axis=1)

    # Doubly-Robust (DR) Off-Policy Evaluation on held-out 30,000 test_30 events
    logged_q = q_te_all[np.arange(len(te)), y_te_act]
    logged_p = te_prop[np.arange(len(te)), y_te_act]
    pi_target = (rl_act_te == y_te_act).astype(np.float64)
    dr_vals = q_te_all[np.arange(len(te)), rl_act_te] + (pi_target / logged_p) * (u_te - logged_q)

    hist_util = float(np.mean(u_te))
    dr_util = float(np.mean(dr_vals))
    rl_days = float(np.mean(days_te_all[np.arange(len(te)), rl_act_te]))
    hist_days = float(te["full_recovery_days"].mean())
    rl_loss = float(np.mean(loss_te_all[np.arange(len(te)), rl_act_te]))
    hist_loss = float(te["revenue_loss_usd"].mean())

    days_saved = hist_days - rl_days
    loss_saved_pct = 100.0 * (hist_loss - rl_loss) / max(hist_loss, 1.0)
    util_gain_pct = 100.0 * (dr_util - hist_util) / max(abs(hist_util), 1e-6)

    print(
        f"[RL-DR] Disruption Recovery (30k test): RecoveryDays {hist_days:.2f} -> {rl_days:.2f} "
        f"({days_saved:+.2f}d saved) | RevLoss ${hist_loss:,.0f} -> ${rl_loss:,.0f} ({loss_saved_pct:+.1f}%) | "
        f"DR-OPE Utility Gain={util_gain_pct:+.1f}%"
    )

    metrics = {
        "module": "Module_2_Contextual_PolicyGradient_Disruption_Recovery",
        "train_events": int(len(tr)),
        "test_events": int(len(te)),
        "historical_mean_recovery_days": round(hist_days, 2),
        "rl_policy_mean_recovery_days": round(rl_days, 2),
        "recovery_days_saved_per_event": round(days_saved, 2),
        "historical_mean_revenue_loss_usd": round(hist_loss, 2),
        "rl_policy_mean_revenue_loss_usd": round(rl_loss, 2),
        "revenue_loss_reduction_pct": round(loss_saved_pct, 2),
        "doubly_robust_ope_utility_gain_pct": round(util_gain_pct, 2),
        "rl_selected_strategy_counts": {actions[i]: int((rl_act_te == i).sum()) for i in range(len(actions))},
    }
    artifacts = {
        "policy_state_dict": pol.state_dict(),
        "ohe": ohe,
        "scaler": scaler,
        "actions": actions,
        "ctx_cats": ctx_cats,
        "ctx_nums": ctx_nums,
        "in_dim": int(X_tr_ctx.shape[1]),
    }
    return metrics, artifacts


# ==============================================================================
# MODULE 3: RL CONTEXTUAL BANDIT ADAPTIVE MODEL ROUTER (LINUCB)
# ==============================================================================
def train_linucb_model_router() -> dict[str, Any]:
    """Learn a Contextual LinUCB RL router over ML base models on PPT fused 70/30 split."""
    bundle = joblib.load(MODELS_DIR / "ppt_core_ml_bundle.joblib")["inventory_status_full"]
    tr = pd.read_csv(TRAIN_DIR / "fused_warehouse_train_70.csv")
    te = pd.read_csv(TEST_DIR / "fused_warehouse_test_30.csv")

    fcols = bundle["feature_cols"]
    cat_cols = bundle["cat_cols"]
    enc = bundle["encoder"]
    le = bundle["label_encoder"]
    models = bundle["models"]
    arm_names = [k for k in ["LightGBM", "XGBoost", "HistGradientBoosting", "RandomForest", "ExtraTrees"] if k in models]

    def prep(df_in: pd.DataFrame) -> np.ndarray:
        X = df_in[fcols].copy()
        for c in cat_cols:
            X[c] = X[c].astype(str)
        if cat_cols:
            X[cat_cols] = enc.transform(X[cat_cols])
        return X.to_numpy(dtype=np.float32)

    X_tr = prep(tr)
    X_te = prep(te)
    y_tr = le.transform(tr["inventory_status"].astype(str))
    y_te = le.transform(te["inventory_status"].astype(str))

    # Context vector for bandit: standardized key operational context + model max-confidence signals
    ctx_cols = ["stock_to_max_ratio", "stock_to_reorder_ratio", "days_of_supply", "anomaly_score", "storage_utilization_pct"]
    sc = StandardScaler()
    C_tr_raw = sc.fit_transform(tr[ctx_cols].to_numpy(dtype=np.float64))
    C_te_raw = sc.transform(te[ctx_cols].to_numpy(dtype=np.float64))

    # Get out-of-sample style probabilities on test_30 and train_70 (using half-split on train_70 for bandit fitting)
    half = len(X_tr) // 2
    arm_preds_tr2 = {}
    arm_preds_te = {}
    arm_probs_te = {}
    for arm in arm_names:
        m_clone = models[arm].__class__(**models[arm].get_params())
        m_clone.fit(X_tr[:half], y_tr[:half])
        arm_preds_tr2[arm] = m_clone.predict(X_tr[half:])
        arm_probs_te[arm] = models[arm].predict_proba(X_te)
        arm_preds_te[arm] = np.argmax(arm_probs_te[arm], axis=1)

    # Disjoint LinUCB updated on second half of train_70 (out-of-sample rewards!)
    d = C_tr_raw.shape[1] + 1
    alpha = 0.35
    A = [np.eye(d) for _ in arm_names]
    b = [np.zeros(d) for _ in arm_names]
    C_tr2 = np.hstack([C_tr_raw[half:], np.ones((len(X_tr) - half, 1))])
    y_tr2 = y_tr[half:]

    for i in range(len(C_tr2)):
        x = C_tr2[i]
        # Explore/update across arms sequentially with OOF reward feedback
        scores = []
        for k in range(len(arm_names)):
            A_inv = np.linalg.inv(A[k])
            theta = A_inv @ b[k]
            ucb = float(theta @ x + alpha * np.sqrt(x @ A_inv @ x))
            scores.append(ucb)
        chosen = int(np.argmax(scores))
        reward = 1.0 if arm_preds_tr2[arm_names[chosen]][i] == y_tr2[i] else 0.0
        A[chosen] += np.outer(x, x)
        b[chosen] += reward * x

    # Evaluate LinUCB router on held-out test_30 (with online test-then-train feedback option)
    C_te = np.hstack([C_te_raw, np.ones((len(X_te), 1))])
    routed_preds = np.zeros(len(y_te), dtype=int)
    routed_arms = np.zeros(len(y_te), dtype=int)
    for i in range(len(C_te)):
        x = C_te[i]
        scores = []
        for k in range(len(arm_names)):
            A_inv = np.linalg.inv(A[k])
            theta = A_inv @ b[k]
            scores.append(float(theta @ x + 0.10 * np.sqrt(x @ A_inv @ x)))
        k_best = int(np.argmax(scores))
        routed_arms[i] = k_best
        routed_preds[i] = arm_preds_te[arm_names[k_best]][i]
        # Online test-then-train bandit update
        r_obs = 1.0 if routed_preds[i] == y_te[i] else 0.0
        A[k_best] += np.outer(x, x)
        b[k_best] += r_obs * x

    acc_rl = float(accuracy_score(y_te, routed_preds))
    f1_rl = float(f1_score(y_te, routed_preds, average="macro"))
    base_accs = {arm: round(float(accuracy_score(y_te, arm_preds_te[arm])), 5) for arm in arm_names}

    print(f"[RL-Bandit] LinUCB Meta-Router Test Acc={acc_rl:.5f} | MacroF1={f1_rl:.5f} | Base={base_accs}")
    return {
        "module": "Module_3_LinUCB_Adaptive_Model_Router",
        "test_rows": int(len(y_te)),
        "linucb_test_accuracy": round(acc_rl, 5),
        "linucb_test_macro_f1": round(f1_rl, 5),
        "base_model_test_accuracies": base_accs,
        "arm_selection_counts": {arm_names[k]: int((routed_arms == k).sum()) for k in range(len(arm_names))},
    }


def main() -> None:
    tr_fused = pd.read_csv(TRAIN_DIR / "fused_warehouse_train_70.csv")
    te_fused = pd.read_csv(TEST_DIR / "fused_warehouse_test_30.csv")

    m1_metrics, m1_art = train_dqn_and_tabular_q(tr_fused, te_fused)
    m2_metrics, m2_art = train_disruption_recovery_rl()
    m3_metrics = train_linucb_model_router()

    rl_summary = {
        "module_1_inventory_mdp": m1_metrics,
        "module_2_disruption_recovery_bandit": m2_metrics,
        "module_3_linucb_router": m3_metrics,
    }
    (MODELS_DIR / "rl_metrics.json").write_text(json.dumps(rl_summary, indent=2), encoding="utf-8")
    joblib.dump({"mdp": m1_art, "disruption_bandit": m2_art}, MODELS_DIR / "rl_policies_bundle.joblib", compress=3)
    print(f"\nAll 3 RL modules trained & saved -> {MODELS_DIR / 'rl_policies_bundle.joblib'}")


if __name__ == "__main__":
    main()
