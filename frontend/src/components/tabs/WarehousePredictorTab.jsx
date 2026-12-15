import MiniZoneTwin3D from "../MiniZoneTwin3D";

export default function WarehousePredictorTab({
  options,
  samples,
  selectedSampleIdx,
  onSelectSample,
  form,
  onFieldChange,
  onToggleChange,
  onSubmit,
  loading,
  error,
  result,
}) {
  const activeSample = selectedSampleIdx !== "" ? samples[Number(selectedSampleIdx)] : null;
  const fullPred = result?.inventory_status_full?.prediction;
  const strictPred = result?.inventory_status_strict?.prediction;
  const soWarn = result?.stockout_early_warning;
  const rlRec = result?.rl_recommendation;
  const snap = result?.engineered_snapshot;

  return (
    <div className="dash-grid">
      <div className="panel-card">
        <h3>Operational &amp; Sensor Inputs</h3>

        <div className="field full" style={{ marginBottom: 12 }}>
          <label htmlFor="sample-select">Quick-Load Held-Out 30% Test Record (Ground Truth Check)</label>
          <select id="sample-select" value={selectedSampleIdx} onChange={(e) => onSelectSample(e.target.value)}>
            <option value="">-- Custom Manual Input --</option>
            {samples.map((s, idx) => (
              <option key={idx} value={String(idx)}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {activeSample && (
          <div
            style={{
              marginBottom: 12,
              padding: "9px 12px",
              borderRadius: 10,
              background: "var(--accent-blue-soft)",
              fontSize: 12.5,
              fontWeight: 600,
              color: "var(--text-primary)",
            }}
          >
            Ground Truth (Held-Out 30% Test): <strong>{activeSample.actual_inventory_status}</strong> | Stockout Event:{" "}
            <strong>{activeSample.actual_stockout_event}</strong> | Actual Daily Demand:{" "}
            <strong>{activeSample.actual_daily_demand}</strong> | Logged Action:{" "}
            <strong>{activeSample.actual_optimization_action}</strong>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <div className="form-grid">
            <div className="field">
              <label htmlFor="wh_id">Warehouse ID</label>
              <select
                id="wh_id"
                value={form.warehouse_id}
                onChange={(e) => onFieldChange("warehouse_id", e.target.value)}
              >
                {(options?.warehouse_id || ["WH_01", "WH_04"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="wh_zone">Storage Zone</label>
              <select
                id="wh_zone"
                value={form.storage_zone}
                onChange={(e) => onFieldChange("storage_zone", e.target.value)}
              >
                {(options?.storage_zone || ["Ambient", "Bulk", "Cold", "High_Value", "Frozen"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="wh_cat">Product Category</label>
              <select
                id="wh_cat"
                value={form.product_category}
                onChange={(e) => onFieldChange("product_category", e.target.value)}
              >
                {(options?.product_category || ["Electronics"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="wh_cls">Inventory Class (ABC)</label>
              <select
                id="wh_cls"
                value={form.inventory_class}
                onChange={(e) => onFieldChange("inventory_class", e.target.value)}
              >
                {(options?.inventory_class || ["A", "B", "C"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="wh_pat">Demand Pattern</label>
              <select
                id="wh_pat"
                value={form.demand_pattern}
                onChange={(e) => onFieldChange("demand_pattern", e.target.value)}
              >
                {(options?.demand_pattern || ["Volatile", "Stable"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="wh_prio">Order Priority</label>
              <select
                id="wh_prio"
                value={form.order_priority}
                onChange={(e) => onFieldChange("order_priority", e.target.value)}
              >
                {(options?.order_priority || ["Low", "Medium", "High", "Urgent"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="cur_stock">Current Stock Level</label>
              <input
                id="cur_stock"
                type="number"
                step="any"
                min="0"
                max="50000"
                required
                value={form.current_stock_level}
                onChange={(e) => onFieldChange("current_stock_level", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="max_cap">Max Stock Capacity</label>
              <input
                id="max_cap"
                type="number"
                step="any"
                min="100"
                max="50000"
                required
                value={form.maximum_stock_capacity}
                onChange={(e) => onFieldChange("maximum_stock_capacity", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="min_stock">Minimum Stock Level</label>
              <input
                id="min_stock"
                type="number"
                step="any"
                min="0"
                max="20000"
                required
                value={form.minimum_stock_level}
                onChange={(e) => onFieldChange("minimum_stock_level", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="reord_pt">Reorder Point</label>
              <input
                id="reord_pt"
                type="number"
                step="any"
                min="0"
                max="20000"
                required
                value={form.reorder_point}
                onChange={(e) => onFieldChange("reorder_point", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="reord_qty">Reorder Quantity</label>
              <input
                id="reord_qty"
                type="number"
                step="any"
                min="0"
                max="25000"
                required
                value={form.reorder_quantity}
                onChange={(e) => onFieldChange("reorder_quantity", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="daily_dem">Daily Demand (Units)</label>
              <input
                id="daily_dem"
                type="number"
                step="any"
                min="1"
                max="10000"
                required
                value={form.daily_demand}
                onChange={(e) => onFieldChange("daily_demand", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="prev_dem">Previous Day Demand</label>
              <input
                id="prev_dem"
                type="number"
                step="any"
                min="0"
                max="10000"
                value={form.previous_day_demand}
                onChange={(e) => onFieldChange("previous_day_demand", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="dem_7">7-Day Avg Demand</label>
              <input
                id="dem_7"
                type="number"
                step="any"
                min="0"
                value={form.demand_7day_avg}
                onChange={(e) => onFieldChange("demand_7day_avg", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="dem_30">30-Day Avg Demand</label>
              <input
                id="dem_30"
                type="number"
                step="any"
                min="0"
                value={form.demand_30day_avg}
                onChange={(e) => onFieldChange("demand_30day_avg", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="f_dem">Forecasted Demand</label>
              <input
                id="f_dem"
                type="number"
                step="any"
                min="0"
                value={form.forecasted_demand}
                onChange={(e) => onFieldChange("forecasted_demand", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="in_qty">Incoming Quantity</label>
              <input
                id="in_qty"
                type="number"
                step="any"
                min="0"
                value={form.incoming_quantity}
                onChange={(e) => onFieldChange("incoming_quantity", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="out_qty">Outgoing Quantity</label>
              <input
                id="out_qty"
                type="number"
                step="any"
                min="0"
                value={form.outgoing_quantity}
                onChange={(e) => onFieldChange("outgoing_quantity", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="lead_days">Supplier Lead Time (Days)</label>
              <input
                id="lead_days"
                type="number"
                step="any"
                min="0.5"
                max="60"
                value={form.supplier_lead_time_days}
                onChange={(e) => onFieldChange("supplier_lead_time_days", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="unit_cost">Unit Product Cost ($)</label>
              <input
                id="unit_cost"
                type="number"
                step="any"
                min="0.5"
                value={form.unit_product_cost}
                onChange={(e) => onFieldChange("unit_product_cost", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="anom_score">Anomaly Score (0–1)</label>
              <input
                id="anom_score"
                type="number"
                step="any"
                min="0"
                max="1"
                value={form.anomaly_score}
                onChange={(e) => onFieldChange("anomaly_score", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="downtime">Equipment Downtime (min)</label>
              <input
                id="downtime"
                type="number"
                step="any"
                min="0"
                max="240"
                value={form.equipment_downtime_min}
                onChange={(e) => onFieldChange("equipment_downtime_min", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="rfid_acc">RFID Accuracy (%)</label>
              <input
                id="rfid_acc"
                type="number"
                step="any"
                min="0"
                max="100"
                value={form.rfid_tracking_accuracy}
                onChange={(e) => onFieldChange("rfid_tracking_accuracy", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="wh_month">Month (1–12)</label>
              <input
                id="wh_month"
                type="number"
                step="1"
                min="1"
                max="12"
                value={form.month}
                onChange={(e) => onFieldChange("month", e.target.value)}
              />
            </div>
          </div>

          <div className="toggle-row">
            <span>Auto-derive Sensor KPIs (Shelf Occupancy, Storage Util, Holding Cost)</span>
            <input
              id="auto_derive_kpis"
              type="checkbox"
              checked={form.auto_derive_kpis}
              onChange={(e) => onToggleChange("auto_derive_kpis", e.target.checked)}
            />
          </div>

          {!form.auto_derive_kpis && (
            <div className="form-grid" style={{ marginBottom: 12 }}>
              <div className="field">
                <label htmlFor="shelf_occ">Shelf Occupancy (%)</label>
                <input
                  id="shelf_occ"
                  type="number"
                  step="any"
                  min="0"
                  max="100"
                  value={form.shelf_occupancy_pct}
                  onChange={(e) => onFieldChange("shelf_occupancy_pct", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="stor_util">Storage Utilization (%)</label>
                <input
                  id="stor_util"
                  type="number"
                  step="any"
                  min="0"
                  max="100"
                  value={form.storage_utilization_pct}
                  onChange={(e) => onFieldChange("storage_utilization_pct", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="hold_cost">Holding Cost ($)</label>
                <input
                  id="hold_cost"
                  type="number"
                  step="any"
                  min="0"
                  value={form.inventory_holding_cost}
                  onChange={(e) => onFieldChange("inventory_holding_cost", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="turn_ratio">Inventory Turnover Ratio</label>
                <input
                  id="turn_ratio"
                  type="number"
                  step="any"
                  min="0"
                  max="12"
                  value={form.inventory_turnover_ratio}
                  onChange={(e) => onFieldChange("inventory_turnover_ratio", e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="toggle-row">
            <span>Simulate Active Supply Disruption Shock</span>
            <input
              id="disruption_active"
              type="checkbox"
              checked={form.disruption_active}
              onChange={(e) => onToggleChange("disruption_active", e.target.checked)}
            />
          </div>

          {error && (
            <div style={{ color: "var(--accent-crimson)", fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
            {loading ? "Running ML + Deep RL..." : "Run ML + Deep RL Prediction"}
          </button>
        </form>
      </div>

      <div className="panel-card">
        <h3>Real-Time AI &amp; Reinforcement Learning Answer</h3>

        <MiniZoneTwin3D
          stockPct={snap?.stock_to_max_pct ?? 13}
          status={fullPred || "Optimal"}
          rlAction={rlRec?.recommended_action || "Standard_Replenish"}
          warehouseId={form.warehouse_id}
          storageZone={form.storage_zone}
        />

        <div className="result-banner">
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
              Predicted Inventory Status (Full 123-Feature Ensemble)
            </div>
            <div className={`result-status ${fullPred || ""}`}>{fullPred || "--"}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)" }}>Strict Pre-Sensor Check</div>
            <div>
              {strictPred ? <span className={`pill ${strictPred.toLowerCase()}`}>{strictPred}</span> : "--"}
            </div>
          </div>
        </div>

        <div className="cards-row">
          <div className="metric-tile">
            <span>Stockout Early-Warning Prob</span>
            <strong
              className="tabular"
              style={{ color: soWarn?.risk_alert ? "var(--accent-crimson)" : "var(--accent-emerald)" }}
            >
              {soWarn
                ? `${(soWarn.stockout_probability * 100).toFixed(2)}% (${soWarn.risk_alert ? "ALERT" : "SAFE"})`
                : "--"}
            </strong>
          </div>
          <div className="metric-tile">
            <span>Predicted Daily Demand</span>
            <strong className="tabular">{result ? `${result.predicted_daily_demand} units/day` : "--"}</strong>
          </div>
          <div className="metric-tile">
            <span>RL Optimal Action (Double-DQN)</span>
            <strong style={{ color: "var(--accent-blue)", fontSize: 14.5 }}>
              {rlRec
                ? `${rlRec.recommended_action} (${rlRec.recommended_unit_delta >= 0 ? "+" : ""}${rlRec.recommended_unit_delta} units)`
                : "--"}
            </strong>
          </div>
        </div>

        {result && (
          <>
            <div
              className="panel-card"
              style={{ padding: 16, background: "var(--bg-page)", boxShadow: "none", marginBottom: 16 }}
            >
              <h3 style={{ fontSize: 14, marginBottom: 10 }}>Class Probabilities &amp; RL Q-Value Ranking</h3>
              <div className="mini-list">
                {Object.entries(result.inventory_status_full.probabilities).map(([cls, p]) => (
                  <div key={cls} className="mini-row" style={{ flexDirection: "column", alignItems: "stretch" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span><strong>{cls}</strong> Probability</span>
                      <span className="tabular">{(p * 100).toFixed(2)}%</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${Math.max(p * 100, 1.5)}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mini-list" style={{ marginTop: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", marginBottom: 4 }}>
                  PYTORCH DUELING DOUBLE-DQN Q-VALUES (HIGHER = BETTER LONG-TERM REWARD)
                </div>
                {Object.entries(rlRec.q_values)
                  .sort((a, b) => b[1] - a[1])
                  .map(([act, q], idx) => (
                    <div key={act} className="mini-row">
                      <span>
                        {idx === 0 ? "★ " : ""}
                        <strong>{act}</strong>
                      </span>
                      <span className={`pill ${idx === 0 ? "info" : "neutral"}`}>Q = {q}</span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="form-grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <h3 style={{ fontSize: 14, marginBottom: 8 }}>Engineered Feature Snapshot</h3>
                <table className="data-table">
                  <tbody>
                    <tr><td>Capacity Occupancy</td><td className="tabular"><strong>{snap.stock_to_max_pct}%</strong></td></tr>
                    <tr><td>Stock / Reorder Ratio</td><td className="tabular"><strong>{snap.stock_to_reorder_ratio}×</strong></td></tr>
                    <tr><td>Days of Supply</td><td className="tabular"><strong>{snap.days_of_supply} days</strong></td></tr>
                    <tr><td>Lead-Time Coverage</td><td className="tabular"><strong>{snap.lead_time_coverage}×</strong></td></tr>
                    <tr><td>Net Flow (In − Out)</td><td className="tabular"><strong>{snap.net_stock_flow >= 0 ? "+" : ""}{snap.net_stock_flow}</strong></td></tr>
                    <tr><td>Est. Holding Cost</td><td className="tabular"><strong>${snap.estimated_holding_cost}</strong></td></tr>
                  </tbody>
                </table>
              </div>

              <div>
                <h3 style={{ fontSize: 14, marginBottom: 8 }}>Per-Model Votes (6 Families)</h3>
                <table className="data-table">
                  <tbody>
                    {Object.entries(result.inventory_status_full.per_model_votes).map(([mdl, v]) => (
                      <tr key={mdl}>
                        <td>{mdl}</td>
                        <td><span className={`pill ${v.prediction.toLowerCase()}`}>{v.prediction}</span></td>
                        <td className="tabular">{(v.confidence * 100).toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {result.key_drivers?.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <h3 style={{ fontSize: 14, marginBottom: 8 }}>Key Operational Explainability Drivers</h3>
                <div className="mini-list">
                  {result.key_drivers.map((drv) => (
                    <div key={drv.feature} className="mini-row">
                      <span><strong>{drv.feature}</strong> ({drv.context})</span>
                      <span className="pill info tabular">{drv.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
