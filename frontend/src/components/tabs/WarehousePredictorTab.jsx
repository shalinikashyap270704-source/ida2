import { useState } from "react";
import { ChevronDown, ChevronUp, Star } from "lucide-react";
import MiniZoneTwin3D from "../MiniZoneTwin3D";
import {
  buildPlainStatusSummary,
  formatAction,
  formatCurrency,
  formatDriverLabel,
  formatSampleLabel,
  formatWarehouse,
  formatZone,
  getActionNote,
  getStatusMeta,
} from "../../utils/formatters";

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
  const [showAdvanced, setShowAdvanced] = useState(false);

  const activeSample = selectedSampleIdx !== "" ? samples[Number(selectedSampleIdx)] : null;
  const fullStatus = result?.inventory_status_full?.prediction;
  const statusMeta = getStatusMeta(fullStatus);
  const soWarn = result?.stockout_early_warning;
  const rec = result?.rl_recommendation;
  const snap = result?.engineered_snapshot;

  const rankedOptions = rec?.q_values
    ? Object.entries(rec.q_values).sort((a, b) => b[1] - a[1])
    : [];
  const qMin = rankedOptions.length ? Math.min(...rankedOptions.map(([, v]) => v)) : 0;
  const qMax = rankedOptions.length ? Math.max(...rankedOptions.map(([, v]) => v)) : 1;
  const qSpan = Math.max(qMax - qMin, 1);

  return (
    <div className="dash-grid">
      {/* Left Input Card */}
      <div className="panel-card">
        <div className="panel-head" style={{ marginBottom: 14 }}>
          <div>
            <h2>Shelf Details</h2>
            <p className="panel-sub">Update stock and demand figures to check health.</p>
          </div>
        </div>

        <div className="field full" style={{ marginBottom: 10 }}>
          <label htmlFor="sample-select">Load an example warehouse record</label>
          <select id="sample-select" value={selectedSampleIdx} onChange={(e) => onSelectSample(e.target.value)}>
            <option value="">Custom entry</option>
            {samples.map((s, idx) => (
              <option key={idx} value={String(idx)}>
                {formatSampleLabel(s, idx)}
              </option>
            ))}
          </select>
        </div>

        {activeSample && (
          <div className="notice-banner" style={{ fontSize: 12.5, padding: "10px 12px" }}>
            <span>
              <strong>Recorded outcome:</strong> {getStatusMeta(activeSample.actual_inventory_status).label} ·{" "}
              {activeSample.actual_daily_demand} units/day · Typical step:{" "}
              {formatAction(activeSample.actual_optimization_action)}
            </span>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <div className="form-section-title">Location &amp; Item</div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="wh_id">Warehouse</label>
              <select
                id="wh_id"
                value={form.warehouse_id}
                onChange={(e) => onFieldChange("warehouse_id", e.target.value)}
              >
                {(options?.warehouse_id || ["WH_01", "WH_04"]).map((v) => (
                  <option key={v} value={v}>
                    {formatWarehouse(v)}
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
                    {formatZone(v)}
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
                    {formatZone(v)}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="wh_cls">Priority Tier</label>
              <select
                id="wh_cls"
                value={form.inventory_class}
                onChange={(e) => onFieldChange("inventory_class", e.target.value)}
              >
                <option value="A">Tier A (High value)</option>
                <option value="B">Tier B (Standard)</option>
                <option value="C">Tier C (Everyday)</option>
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
              <label htmlFor="wh_prio">Order Urgency</label>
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
          </div>

          <div className="form-section-title">Stock &amp; Thresholds</div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="cur_stock">Current Stock</label>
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
              <label htmlFor="max_cap">Shelf Capacity</label>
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
              <label htmlFor="min_stock">Minimum Safety Level</label>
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
              <label htmlFor="reord_qty">Standard Order Size</label>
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
              <label htmlFor="unit_cost">Unit Cost ($)</label>
              <input
                id="unit_cost"
                type="number"
                step="any"
                min="0.5"
                value={form.unit_product_cost}
                onChange={(e) => onFieldChange("unit_product_cost", e.target.value)}
              />
            </div>
          </div>

          <div className="form-section-title">Demand &amp; Deliveries</div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="daily_dem">Daily Demand (units)</label>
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
              <label htmlFor="lead_days">Supplier Lead Time (days)</label>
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
              <label htmlFor="in_qty">Incoming Shipments</label>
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
              <label htmlFor="out_qty">Outgoing Orders</label>
              <input
                id="out_qty"
                type="number"
                step="any"
                min="0"
                value={form.outgoing_quantity}
                onChange={(e) => onFieldChange("outgoing_quantity", e.target.value)}
              />
            </div>
          </div>

          <button
            type="button"
            className="accordion-btn"
            onClick={() => setShowAdvanced((v) => !v)}
            aria-expanded={showAdvanced}
          >
            <span>More operational details (averages, floor metrics &amp; seasonality)</span>
            {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {showAdvanced && (
            <div className="fade-in" style={{ marginBottom: 12 }}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="prev_dem">Previous Day Demand</label>
                  <input
                    id="prev_dem"
                    type="number"
                    step="any"
                    min="0"
                    value={form.previous_day_demand}
                    onChange={(e) => onFieldChange("previous_day_demand", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="dem_7">7-Day Average Demand</label>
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
                  <label htmlFor="dem_30">30-Day Average Demand</label>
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
                  <label htmlFor="f_dem">Planned Demand Estimate</label>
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
                  <label htmlFor="anom_score">Disruption Alert (0–1)</label>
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
                  <label htmlFor="rfid_acc">Scan Accuracy (%)</label>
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

              <label className="toggle-row" style={{ marginTop: 12 }}>
                <span>
                  Auto-estimate shelf &amp; cost figures
                  <small>Recommended unless you have exact floor readings</small>
                </span>
                <input
                  id="auto_derive_kpis"
                  className="switch-input"
                  type="checkbox"
                  checked={form.auto_derive_kpis}
                  onChange={(e) => onToggleChange("auto_derive_kpis", e.target.checked)}
                />
              </label>

              {!form.auto_derive_kpis && (
                <div className="form-grid" style={{ marginTop: 10 }}>
                  <div className="field">
                    <label htmlFor="shelf_occ">Shelf Space Used (%)</label>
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
                    <label htmlFor="stor_util">Storage Used (%)</label>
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
                    <label htmlFor="turn_ratio">Stock Turnover Rate</label>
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
            </div>
          )}

          <label className="toggle-row" style={{ marginBottom: 14 }}>
            <span>
              Include active supply delay
              <small>Test how recommendations shift under disruption</small>
            </span>
            <input
              id="disruption_active"
              className="switch-input"
              type="checkbox"
              checked={form.disruption_active}
              onChange={(e) => onToggleChange("disruption_active", e.target.checked)}
            />
          </label>

          {error && <div className="error-banner">{error}</div>}

          <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "12px 18px" }} disabled={loading}>
            {loading ? "Checking stock health…" : "Check Stock Health"}
          </button>
        </form>
      </div>

      {/* Right Results Panel */}
      <div className="dash-stack">
        <div className="panel-card">
          <div className="panel-head">
            <div>
              <h2>Live Shelf Assessment</h2>
              <p className="panel-sub">Clear status summary and practical replenishment guidance.</p>
            </div>
            {result && <span className={`pill ${statusMeta.pillClass}`}>{statusMeta.shortLabel}</span>}
          </div>

          <MiniZoneTwin3D
            stockPct={snap?.stock_to_max_pct ?? 13}
            status={fullStatus || "Optimal"}
            warehouseId={form.warehouse_id}
            storageZone={form.storage_zone}
          />

          <div className={`result-banner ${result ? statusMeta.tone : ""}`}>
            <div>
              <div className="result-kicker">Current Stock Status</div>
              <div className={`result-status ${result ? statusMeta.tone : ""}`}>
                {result ? statusMeta.label : "Waiting for check…"}
              </div>
              {result && <p className="result-summary">{buildPlainStatusSummary(result, form)}</p>}
            </div>
            {rec && (
              <div style={{ textAlign: "right" }}>
                <div className="result-kicker">Next Step</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "var(--brand)" }}>
                  {formatAction(rec.recommended_action)}
                </div>
                <div className="tabular" style={{ fontSize: 13, color: "var(--ink-muted)", fontWeight: 600 }}>
                  {rec.recommended_unit_delta >= 0 ? "+" : ""}
                  {rec.recommended_unit_delta.toLocaleString()} units
                </div>
              </div>
            )}
          </div>

          <div className="cards-row" style={{ marginBottom: 0 }}>
            <div className={`metric-tile ${soWarn?.risk_alert ? "danger" : "good"}`}>
              <span className="tile-label">Shortage Risk</span>
              <strong className="tile-value tabular">
                {soWarn ? `${(soWarn.stockout_probability * 100).toFixed(1)}%` : "—"}
              </strong>
              <span className="tile-note">
                {soWarn ? (soWarn.risk_alert ? "Attention recommended" : "Within safe limits") : "Pending"}
              </span>
            </div>

            <div className="metric-tile">
              <span className="tile-label">Expected Daily Demand</span>
              <strong className="tile-value tabular">
                {result ? `${Math.round(result.predicted_daily_demand).toLocaleString()}` : "—"}
              </strong>
              <span className="tile-note">units / day</span>
            </div>

            <div className="metric-tile brand">
              <span className="tile-label">Days of Stock Left</span>
              <strong className="tile-value tabular">{snap ? `${snap.days_of_supply} days` : "—"}</strong>
              <span className="tile-note">
                {snap ? `${snap.stock_to_max_pct}% of capacity used` : "Pending"}
              </span>
            </div>
          </div>
        </div>

        {result && (
          <>
            <div className="panel-card">
              <div className="panel-head" style={{ marginBottom: 14 }}>
                <div>
                  <h3>Recommended Options, Ranked</h3>
                  <p className="panel-sub">Based on balancing order fulfillment and daily holding costs.</p>
                </div>
              </div>

              <div className="mini-list" style={{ marginTop: 0 }}>
                {rankedOptions.map(([act, q], idx) => {
                  const normPct =
                    rankedOptions.length > 1
                      ? Math.round(18 + ((q - qMin) / qSpan) * 82)
                      : 100;
                  const isBest = idx === 0;
                  return (
                    <div
                      key={act}
                      className="zone-card"
                      style={{
                        borderColor: isBest ? "var(--brand-border)" : "var(--line)",
                        background: isBest ? "rgba(20, 83, 75, 0.04)" : "var(--bg-white)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          {isBest && <Star size={14} fill="#14534b" color="#14534b" />}
                          <strong style={{ fontSize: 13.5 }}>{formatAction(act)}</strong>
                          {isBest && <span className="pill brand">Best Fit</span>}
                        </div>
                        <span className="tabular" style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-muted)" }}>
                          {normPct}% fit
                        </span>
                      </div>
                      <div className="bar-track" style={{ height: 6, marginBottom: 6 }}>
                        <div
                          className={`bar-fill ${isBest ? "good" : ""}`}
                          style={{
                            width: `${normPct}%`,
                            background: isBest ? undefined : "rgba(23, 27, 25, 0.2)",
                          }}
                        />
                      </div>
                      <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>{getActionNote(act)}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="two-col-sub">
              <div className="panel-card">
                <h3 style={{ marginBottom: 12 }}>Status Confidence</h3>
                <div className="mini-list" style={{ marginTop: 0 }}>
                  {Object.entries(result.inventory_status_full.probabilities).map(([cls, p]) => {
                    const m = getStatusMeta(cls);
                    return (
                      <div key={cls} style={{ marginBottom: 8 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                          <span style={{ fontWeight: 600 }}>{m.label}</span>
                          <span className="tabular" style={{ color: "var(--ink-muted)", fontWeight: 700 }}>
                            {(p * 100).toFixed(1)}%
                          </span>
                        </div>
                        <div className="bar-track">
                          <div className={`bar-fill ${m.tone}`} style={{ width: `${Math.max(p * 100, 1.5)}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="panel-card">
                <h3 style={{ marginBottom: 12 }}>At a Glance</h3>
                <table className="data-table">
                  <tbody>
                    <tr>
                      <td>Shelf Space Used</td>
                      <td className="tabular" style={{ textAlign: "right" }}>
                        <strong>{snap.stock_to_max_pct}%</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Stock vs Reorder Level</td>
                      <td className="tabular" style={{ textAlign: "right" }}>
                        <strong>{snap.stock_to_reorder_ratio}×</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Lead-Time Coverage</td>
                      <td className="tabular" style={{ textAlign: "right" }}>
                        <strong>{snap.lead_time_coverage}×</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Daily Net Flow</td>
                      <td className="tabular" style={{ textAlign: "right" }}>
                        <strong>
                          {snap.net_stock_flow >= 0 ? "+" : ""}
                          {snap.net_stock_flow} units
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Est. Holding Cost</td>
                      <td className="tabular" style={{ textAlign: "right" }}>
                        <strong>{formatCurrency(snap.estimated_holding_cost)}</strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {result.key_drivers?.length > 0 && (
              <div className="panel-card">
                <h3 style={{ marginBottom: 12 }}>Why This Recommendation</h3>
                <div className="mini-list" style={{ marginTop: 0 }}>
                  {result.key_drivers.map((drv) => (
                    <div key={drv.feature} className="mini-row" style={{ background: "var(--bg-page)" }}>
                      <div>
                        <strong style={{ fontSize: 13 }}>{formatDriverLabel(drv.feature)}</strong>
                        <span style={{ display: "block", fontSize: 12, color: "var(--ink-muted)" }}>{drv.context}</span>
                      </div>
                      <span className="pill brand tabular">{drv.value}</span>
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
