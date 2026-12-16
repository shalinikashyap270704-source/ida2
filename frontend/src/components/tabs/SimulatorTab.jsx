import { useState } from "react";
import { Play } from "lucide-react";
import { formatAction, formatCurrency, formatWarehouse, formatZone } from "../../utils/formatters";

export default function SimulatorTab({ onRunSimulation, loading, error, simResult, warehouseId, storageZone }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const dqn = simResult?.dqn_rl;
  const wms = simResult?.static_wms;

  const renderChart = () => {
    if (!dqn || !wms) return null;
    const width = 860;
    const height = 270;
    const padL = 56;
    const padR = 24;
    const padT = 30;
    const padB = 36;

    const allStocks = [...dqn.trajectory.map((d) => d.stock), ...wms.trajectory.map((d) => d.stock), 100];
    const maxVal = Math.max(...allStocks) * 1.08;
    const xPos = (i) => padL + (i / 29) * (width - padL - padR);
    const yPos = (val) => height - padB - (val / maxVal) * (height - padT - padB);

    const smartLine = dqn.trajectory.map((p, i) => `${xPos(i).toFixed(1)},${yPos(p.stock).toFixed(1)}`).join(" ");
    const stdLine = wms.trajectory.map((p, i) => `${xPos(i).toFixed(1)},${yPos(p.stock).toFixed(1)}`).join(" ");
    const areaPath = `M ${xPos(0).toFixed(1)},${height - padB} L ${dqn.trajectory
      .map((p, i) => `${xPos(i).toFixed(1)},${yPos(p.stock).toFixed(1)}`)
      .join(" L ")} L ${xPos(29).toFixed(1)},${height - padB} Z`;

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", height: "auto", display: "block" }}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        <defs>
          <linearGradient id="smartFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14534b" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#14534b" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const y = padT + (1 - frac) * (height - padT - padB);
          const lbl = Math.round(frac * maxVal);
          return (
            <g key={frac}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#ebe6db" strokeDasharray="3 4" />
              <text x={padL - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#6c7570">
                {lbl.toLocaleString()}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#smartFillGrad)" />
        <polyline
          fill="none"
          stroke="#c86432"
          strokeWidth="2.2"
          strokeDasharray="6 5"
          strokeLinecap="round"
          points={stdLine}
        />
        <polyline
          fill="none"
          stroke="#14534b"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={smartLine}
        />

        {hoveredIdx !== null && (
          <line
            x1={xPos(hoveredIdx)}
            y1={padT}
            x2={xPos(hoveredIdx)}
            y2={height - padB}
            stroke="rgba(20, 83, 75, 0.28)"
            strokeWidth="1.5"
          />
        )}

        {dqn.trajectory.map((p, i) => (
          <g key={p.day}>
            <circle
              cx={xPos(i)}
              cy={yPos(p.stock)}
              r={hoveredIdx === i ? 6 : 3.4}
              fill={p.stockout ? "#b83b2e" : "#14534b"}
              stroke="#ffffff"
              strokeWidth="1.6"
              style={{ transition: "r 0.14s ease" }}
            />
            <rect
              x={xPos(i) - 12}
              y={padT}
              width="24"
              height={height - padT - padB}
              fill="transparent"
              onMouseEnter={() => setHoveredIdx(i)}
              style={{ cursor: "crosshair" }}
            />
          </g>
        ))}

        {[1, 5, 10, 15, 20, 25, 30].map((dayNum) => (
          <text key={dayNum} x={xPos(dayNum - 1)} y={height - 12} textAnchor="middle" fontSize="11" fill="#6c7570">
            Day {dayNum}
          </text>
        ))}

        <text x={padL} y={16} fontSize="12.5" fontWeight="700" fill="#171b19">
          Projected Stock Level (units)
        </text>

        <g transform={`translate(${width - 310}, 6)`}>
          <rect width="14" height="4" rx="2" y="5" fill="#14534b" />
          <text x="20" y="11" fontSize="11.5" fontWeight="600" fill="#171b19">
            Smart Plan
          </text>
          <rect x="115" width="14" height="4" rx="2" y="5" fill="#c86432" />
          <text x="135" y="11" fontSize="11.5" fontWeight="600" fill="#171b19">
            Standard Reorder Rules
          </text>
        </g>
      </svg>
    );
  };

  const hoveredSmart = hoveredIdx !== null && dqn ? dqn.trajectory[hoveredIdx] : null;
  const hoveredStd = hoveredIdx !== null && wms ? wms.trajectory[hoveredIdx] : null;

  return (
    <div className="dash-stack">
      <div className="panel-card">
        <div className="panel-head">
          <div>
            <h2>30-Day Inventory Outlook</h2>
            <p className="panel-sub">
              See how our smart replenishment plan compares to fixed reorder rules for{" "}
              <strong>
                {formatWarehouse(warehouseId)} · {formatZone(storageZone)}
              </strong>{" "}
              using your Stock Check inputs.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={onRunSimulation} disabled={loading}>
            <Play size={14} />
            {loading ? "Projecting 30 days…" : simResult ? "Re-run Forecast" : "Run 30-Day Forecast"}
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="cards-row">
          <div className="metric-tile">
            <span className="tile-label">30-Day Operating Cost</span>
            <strong className="tile-value tabular">
              {simResult ? formatCurrency(dqn.total_30d_cost) : "—"}
            </strong>
            <span className="tile-note tabular">
              {simResult ? `vs ${formatCurrency(wms.total_30d_cost)} with standard rules` : "Run forecast to compare"}
            </span>
          </div>

          <div className={`metric-tile ${simResult?.cost_savings_pct >= 0 ? "good" : "warn"}`}>
            <span className="tile-label">Estimated Cost Savings</span>
            <strong className="tile-value tabular">
              {simResult ? `${simResult.cost_savings_pct >= 0 ? "+" : ""}${simResult.cost_savings_pct}%` : "—"}
            </strong>
            <span className="tile-note">
              {simResult
                ? `${formatCurrency(Math.max(0, wms.total_30d_cost - dqn.total_30d_cost))} saved over 30 days`
                : "Compared against fixed rules"}
            </span>
          </div>

          <div className="metric-tile brand">
            <span className="tile-label">Shortage Days</span>
            <strong className="tile-value tabular">
              {simResult ? `${dqn.stockout_days} days` : "—"}
            </strong>
            <span className="tile-note tabular">
              {simResult ? `vs ${wms.stockout_days} days with standard rules` : "Days below customer demand"}
            </span>
          </div>
        </div>

        <div className="chart-box">
          {simResult ? (
            <>
              {hoveredSmart && hoveredStd && (
                <div className="chart-tooltip tabular">
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>Day {hoveredSmart.day}</div>
                  <div>Smart Plan: {hoveredSmart.stock.toLocaleString()} units ({formatCurrency(hoveredSmart.daily_cost)})</div>
                  <div>Standard: {hoveredStd.stock.toLocaleString()} units ({formatCurrency(hoveredStd.daily_cost)})</div>
                  <div style={{ opacity: 0.8, marginTop: 3 }}>Action: {formatAction(hoveredSmart.action)}</div>
                </div>
              )}
              {renderChart()}
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "64px 20px" }}>
              <strong style={{ display: "block", fontSize: 15, marginBottom: 6 }}>No forecast run yet</strong>
              <p style={{ margin: "0 auto 18px", maxWidth: 420, fontSize: 13.5, color: "var(--ink-muted)" }}>
                Click <strong>Run 30-Day Forecast</strong> above to generate a day-by-day view of stock levels,
                shortage risk, and suggested replenishment moves.
              </p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={onRunSimulation} disabled={loading}>
                Generate outlook now
              </button>
            </div>
          )}
        </div>
      </div>

      {dqn && (
        <div className="panel-card">
          <div className="panel-head" style={{ marginBottom: 12 }}>
            <div>
              <h3>Day-by-Day Action Plan</h3>
              <p className="panel-sub">Hover over the chart above or scan each day’s suggested move below.</p>
            </div>
          </div>

          <div style={{ overflowX: "auto", maxHeight: 340, overflowY: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Ending Stock</th>
                  <th>Daily Demand</th>
                  <th>Suggested Action</th>
                  <th>Smart Plan Cost</th>
                  <th>Standard Cost</th>
                </tr>
              </thead>
              <tbody>
                {dqn.trajectory.map((pt, idx) => (
                  <tr key={pt.day}>
                    <td className="tabular">
                      <strong>Day {pt.day}</strong>
                    </td>
                    <td className="tabular">{pt.stock.toLocaleString()}</td>
                    <td className="tabular">{pt.demand.toLocaleString()}</td>
                    <td>
                      <span className={`pill ${pt.stockout ? "understock" : "brand"}`}>
                        {formatAction(pt.action)}
                      </span>
                    </td>
                    <td className="tabular">{formatCurrency(pt.daily_cost)}</td>
                    <td className="tabular" style={{ color: "var(--ink-muted)" }}>
                      {wms.trajectory[idx]?.daily_cost !== undefined ? formatCurrency(wms.trajectory[idx].daily_cost) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
