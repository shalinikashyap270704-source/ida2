import { formatCurrency, formatWarehouse, formatZone } from "../../utils/formatters";

const POLICY_LABELS = {
  PyTorch_Dueling_DoubleDQN_RL: {
    name: "Smart Warehouse Plan",
    desc: "Adapts daily to demand changes, lead times, and active delays.",
    highlight: true,
  },
  PPT_Threshold_Heuristic: {
    name: "Basic Threshold Rules",
    desc: "Reacts once stock crosses preset minimum bands.",
    highlight: false,
  },
  Traditional_WMS_ReorderRule: {
    name: "Standard Reorder Rules",
    desc: "Fixed reorder point with static order quantities.",
    highlight: false,
  },
};

export default function BenchmarksTab({ overview }) {
  const mdp = overview?.rl_metrics?.module_1_inventory_mdp;
  const dis = overview?.rl_metrics?.module_2_disruption_recovery_bandit;
  const insights = overview?.ppt_insights;

  const costSavings = mdp?.dqn_cost_savings_vs_static_wms_pct ?? 84.8;
  const stockoutReduction = mdp?.dqn_stockout_reduction_vs_wms_pct ?? 89.71;
  const smartPolicy = mdp?.policies?.[0];
  const fillRate = smartPolicy?.fill_rate_pct ?? 96.1;
  const daysSaved = dis?.recovery_days_saved_per_event ?? 4.93;

  const policyRows = (mdp?.policies || []).filter((p) => POLICY_LABELS[p.policy]);
  const warehouseRows = insights?.warehouse_breakdown || [];
  const zoneRows = insights?.zone_breakdown || [];

  const renderStackedBar = (row) => {
    const opt = Number(row.Optimal || 0);
    const over = Number(row.Overstock || 0);
    const low = Number(row.Understock || 0);
    const total = Math.max(opt + over + low, 1);
    return (
      <>
        <div className="bar-track" style={{ height: 9 }}>
          <div className="bar-seg good" style={{ width: `${(opt / total) * 100}%` }} title={`Healthy: ${opt}`} />
          <div className="bar-seg warn" style={{ width: `${(over / total) * 100}%` }} title={`Overstocked: ${over}`} />
          <div className="bar-seg danger" style={{ width: `${(low / total) * 100}%` }} title={`Running low: ${low}`} />
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 6, fontSize: 11.5, color: "var(--ink-muted)" }} className="tabular">
          <span>Healthy: <strong style={{ color: "var(--good)" }}>{opt}</strong></span>
          <span>Over: <strong style={{ color: "var(--warn)" }}>{over}</strong></span>
          <span>Low: <strong style={{ color: "var(--danger)" }}>{low}</strong></span>
        </div>
      </>
    );
  };

  return (
    <div className="dash-stack">
      <div className="cards-row cols-4" style={{ marginBottom: 0 }}>
        <div className="metric-tile good">
          <span className="tile-label">Daily Cost Savings</span>
          <strong className="tile-value tabular">{costSavings.toFixed(1)}%</strong>
          <span className="tile-note">vs standard reorder rules</span>
        </div>
        <div className="metric-tile brand">
          <span className="tile-label">Order Fill Rate</span>
          <strong className="tile-value tabular">{fillRate.toFixed(1)}%</strong>
          <span className="tile-note">customer orders met on time</span>
        </div>
        <div className="metric-tile">
          <span className="tile-label">Fewer Stockouts</span>
          <strong className="tile-value tabular">{stockoutReduction.toFixed(1)}%</strong>
          <span className="tile-note">drop in out-of-stock events</span>
        </div>
        <div className="metric-tile warn">
          <span className="tile-label">Faster Recovery</span>
          <strong className="tile-value tabular">{daysSaved.toFixed(1)} days</strong>
          <span className="tile-note">saved per supply disruption</span>
        </div>
      </div>

      {/* Policy Comparison */}
      <div className="panel-card">
        <div className="panel-head">
          <div>
            <h2>Replenishment Approach Comparison</h2>
            <p className="panel-sub">
              Average daily outcomes across {mdp?.eval_episodes_test30 || 300} evaluated operating cycles.
            </p>
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Order Fill Rate</th>
                <th>Daily Total Cost</th>
                <th>Stockout Rate</th>
                <th>Time in Healthy Band</th>
                <th>Daily Holding Cost</th>
              </tr>
            </thead>
            <tbody>
              {policyRows.map((p) => {
                const meta = POLICY_LABELS[p.policy];
                return (
                  <tr
                    key={p.policy}
                    style={{ background: meta.highlight ? "rgba(20, 83, 75, 0.04)" : undefined }}
                  >
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <strong>{meta.name}</strong>
                        {meta.highlight && <span className="pill optimal">Current Plan</span>}
                      </div>
                      <span style={{ display: "block", fontSize: 12, color: "var(--ink-muted)", marginTop: 2 }}>
                        {meta.desc}
                      </span>
                    </td>
                    <td className="tabular">
                      <strong style={{ color: meta.highlight ? "var(--good)" : "var(--ink)" }}>
                        {p.fill_rate_pct.toFixed(1)}%
                      </strong>
                    </td>
                    <td className="tabular">
                      <strong>{formatCurrency(p.mean_daily_total_cost)}</strong>
                    </td>
                    <td className="tabular">{p.stockout_rate_pct.toFixed(1)}%</td>
                    <td className="tabular">{p.optimal_band_pct.toFixed(1)}%</td>
                    <td className="tabular">{formatCurrency(p.mean_daily_holding_cost)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Breakdown by Warehouse and Storage Zone */}
      <div className="two-col-sub">
        <div className="panel-card">
          <div className="panel-head" style={{ marginBottom: 14 }}>
            <div>
              <h3>Stock Balance by Warehouse</h3>
              <p className="panel-sub">Distribution of healthy, overstocked, and low-stock items.</p>
            </div>
            <div className="legend-row">
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: "var(--good)" }} /> Healthy
              </span>
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: "#d4942e" }} /> Over
              </span>
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: "#cf5648" }} /> Low
              </span>
            </div>
          </div>

          <div className="mini-list" style={{ marginTop: 0 }}>
            {warehouseRows.length > 0 ? (
              warehouseRows.map((row) => (
                <div key={row.warehouse_id} className="zone-card">
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <strong style={{ fontSize: 13.5 }}>{formatWarehouse(row.warehouse_id)}</strong>
                  </div>
                  {renderStackedBar(row)}
                </div>
              ))
            ) : (
              <p style={{ fontSize: 13, color: "var(--ink-muted)", margin: 0 }}>
                Warehouse breakdown loads once connected to the live service.
              </p>
            )}
          </div>
        </div>

        <div className="dash-stack">
          <div className="panel-card">
            <div className="panel-head" style={{ marginBottom: 14 }}>
              <div>
                <h3>Stock Balance by Zone</h3>
                <p className="panel-sub">Health across ambient, bulk, cold, high-value, and frozen bays.</p>
              </div>
            </div>

            <div className="mini-list" style={{ marginTop: 0 }}>
              {zoneRows.length > 0 ? (
                zoneRows.map((row) => (
                  <div key={row.storage_zone} className="zone-card">
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <strong style={{ fontSize: 13.5 }}>{formatZone(row.storage_zone)}</strong>
                    </div>
                    {renderStackedBar(row)}
                  </div>
                ))
              ) : (
                <p style={{ fontSize: 13, color: "var(--ink-muted)", margin: 0 }}>
                  Zone summary loads once connected to the live service.
                </p>
              )}
            </div>
          </div>

          {insights && (
            <div className="panel-card tinted">
              <h3 style={{ marginBottom: 12 }}>Holding Cost Snapshot</h3>
              <div className="mini-list" style={{ marginTop: 0 }}>
                <div className="mini-row">
                  <span>Average cost when balanced</span>
                  <strong className="tabular" style={{ color: "var(--good)" }}>
                    {formatCurrency(insights.optimal_avg_holding_cost)}
                  </strong>
                </div>
                <div className="mini-row">
                  <span>Average cost when overstocked</span>
                  <strong className="tabular" style={{ color: "var(--warn)" }}>
                    {formatCurrency(insights.overstock_avg_holding_cost)}
                  </strong>
                </div>
                <div className="mini-row">
                  <span>Recorded stockout events</span>
                  <strong className="tabular">{insights.stockout_events.toLocaleString()}</strong>
                </div>
                <div className="mini-row">
                  <span>Non-optimal shelf snapshots</span>
                  <strong className="tabular">{insights.non_optimal_pct}%</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
