export default function SimulatorTab({ onRunSimulation, loading, error, simResult, warehouseId, storageZone }) {
  const dqn = simResult?.dqn_rl;
  const wms = simResult?.static_wms;

  const renderSvgChart = () => {
    if (!dqn || !wms) return null;
    const width = 820;
    const height = 250;
    const padL = 52;
    const padR = 20;
    const padT = 26;
    const padB = 34;

    const allStocks = [...dqn.trajectory.map((d) => d.stock), ...wms.trajectory.map((d) => d.stock), 100];
    const maxVal = Math.max(...allStocks);
    const xPos = (i) => padL + (i / 29) * (width - padL - padR);
    const yPos = (val) => height - padB - (val / maxVal) * (height - padT - padB);

    const dqnPoints = dqn.trajectory.map((p, i) => `${xPos(i).toFixed(1)},${yPos(p.stock).toFixed(1)}`).join(" ");
    const wmsPoints = wms.trajectory.map((p, i) => `${xPos(i).toFixed(1)},${yPos(p.stock).toFixed(1)}`).join(" ");

    return (
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto", display: "block" }}>
        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const y = padT + (1 - frac) * (height - padT - padB);
          const lbl = Math.round(frac * maxVal);
          return (
            <g key={frac}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
              <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#64748b">
                {lbl}
              </text>
            </g>
          );
        })}

        <polyline fill="none" stroke="#dc2626" strokeWidth="2.4" strokeDasharray="6 4" points={wmsPoints} />
        <polyline fill="none" stroke="#059669" strokeWidth="3" points={dqnPoints} />

        {dqn.trajectory.map((p, i) => (
          <circle key={p.day} cx={xPos(i)} cy={yPos(p.stock)} r="3.4" fill={p.stockout ? "#dc2626" : "#059669"}>
            <title>
              Day {p.day}: Stock {p.stock} | Action: {p.action} | Cost: ${p.daily_cost}
            </title>
          </circle>
        ))}

        {[1, 5, 10, 15, 20, 25, 30].map((dayNum) => (
          <text key={dayNum} x={xPos(dayNum - 1)} y={height - 10} textAnchor="middle" fontSize="11" fill="#64748b">
            D{dayNum}
          </text>
        ))}

        <text x={padL} y={15} fontSize="12" fontWeight="700" fill="#0f172a">
          30-Day Inventory Trajectory (Units)
        </text>
        <g transform={`translate(${width - 335}, 6)`}>
          <rect width="12" height="4" y="5" fill="#059669" />
          <text x="18" y="10" fontSize="11.5" fontWeight="600" fill="#0f172a">
            PyTorch Double-DQN RL
          </text>
          <rect x="172" width="12" height="4" y="5" fill="#dc2626" />
          <text x="190" y="10" fontSize="11.5" fontWeight="600" fill="#0f172a">
            Static WMS Baseline
          </text>
        </g>
      </svg>
    );
  };

  return (
    <div className="panel-card">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div>
          <h3 style={{ margin: 0 }}>Live 30-Day Episode Simulator: PyTorch Dueling Double-DQN vs Static WMS</h3>
          <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "var(--text-secondary)" }}>
            Simulates 30 operational days for <strong>{warehouseId} / {storageZone}</strong> using your Tab 1 settings under demand volatility and disruption shocks.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onRunSimulation} disabled={loading}>
          {loading ? "Simulating 30 Days..." : "Run 30-Day RL Simulation"}
        </button>
      </div>

      {error && (
        <div style={{ color: "var(--accent-crimson)", fontSize: 13, fontWeight: 600, marginBottom: 12 }}>
          {error}
        </div>
      )}

      <div className="cards-row">
        <div className="metric-tile">
          <span>RL 30-Day Total Cost vs Static WMS</span>
          <strong className="tabular">
            {simResult
              ? `$${dqn.total_30d_cost.toLocaleString()} vs $${wms.total_30d_cost.toLocaleString()}`
              : "--"}
          </strong>
        </div>
        <div className="metric-tile">
          <span>Cost Savings Achieved by RL</span>
          <strong className="tabular" style={{ color: "var(--accent-emerald)" }}>
            {simResult ? `${simResult.cost_savings_pct >= 0 ? "+" : ""}${simResult.cost_savings_pct}%` : "--"}
          </strong>
        </div>
        <div className="metric-tile">
          <span>Stockout Days (RL vs WMS)</span>
          <strong className="tabular">
            {simResult ? `${dqn.stockout_days} days vs ${wms.stockout_days} days` : "--"}
          </strong>
        </div>
      </div>

      <div className="chart-box">
        {simResult ? (
          renderSvgChart()
        ) : (
          <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center", padding: "64px 0" }}>
            Click <strong>Run 30-Day RL Simulation</strong> to compare day-by-day inventory levels &amp; RL actions.
          </div>
        )}
      </div>

      {dqn && (
        <div style={{ marginTop: 18, overflowX: "auto", maxHeight: 290, overflowY: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Day</th>
                <th>RL End Stock</th>
                <th>Demand</th>
                <th>DQN Policy Action</th>
                <th>RL Daily Cost</th>
                <th>WMS Daily Cost</th>
              </tr>
            </thead>
            <tbody>
              {dqn.trajectory.map((pt, idx) => (
                <tr key={pt.day}>
                  <td className="tabular">Day {pt.day}</td>
                  <td className="tabular">{pt.stock}</td>
                  <td className="tabular">{pt.demand}</td>
                  <td>
                    <span className={`pill ${pt.stockout ? "understock" : "info"}`}>{pt.action}</span>
                  </td>
                  <td className="tabular">${pt.daily_cost.toLocaleString()}</td>
                  <td className="tabular">${wms.trajectory[idx]?.daily_cost?.toLocaleString() ?? "--"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
