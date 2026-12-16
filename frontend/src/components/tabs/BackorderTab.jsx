export default function BackorderTab({
  form,
  onFieldChange,
  onToggleChange,
  onSubmit,
  loading,
  error,
  result,
}) {
  const boPct = result ? result.backorder_1_93m_probability * 100 : 0;
  const uniPct = result ? result.unified_2_01m_risk_probability * 100 : 0;

  return (
    <div className="dash-grid">
      <div className="panel-card">
        <div className="panel-head" style={{ marginBottom: 12 }}>
          <div>
            <h2>Item &amp; Vendor Inputs</h2>
            <p className="panel-sub">Review current coverage and supplier reliability for any item.</p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <div className="form-section-title">Stock &amp; Lead Time</div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="bo_inv">Available Stock</label>
              <input
                id="bo_inv"
                type="number"
                step="any"
                value={form.national_inv}
                onChange={(e) => onFieldChange("national_inv", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_lead">Supplier Lead Time (days)</label>
              <input
                id="bo_lead"
                type="number"
                step="any"
                min="0"
                max="120"
                value={form.lead_time}
                onChange={(e) => onFieldChange("lead_time", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_transit">In Transit</label>
              <input
                id="bo_transit"
                type="number"
                step="any"
                min="0"
                value={form.in_transit_qty}
                onChange={(e) => onFieldChange("in_transit_qty", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_min">Minimum Reserve</label>
              <input
                id="bo_min"
                type="number"
                step="any"
                min="0"
                value={form.min_bank}
                onChange={(e) => onFieldChange("min_bank", e.target.value)}
              />
            </div>
          </div>

          <div className="form-section-title">Recent Sales &amp; Outlook</div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="bo_s1">1-Month Sales</label>
              <input
                id="bo_s1"
                type="number"
                step="any"
                min="0"
                value={form.sales_1_month}
                onChange={(e) => onFieldChange("sales_1_month", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_s3">3-Month Sales</label>
              <input
                id="bo_s3"
                type="number"
                step="any"
                min="0"
                value={form.sales_3_month}
                onChange={(e) => onFieldChange("sales_3_month", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_f3">3-Month Expected Orders</label>
              <input
                id="bo_f3"
                type="number"
                step="any"
                min="0"
                value={form.forecast_3_month}
                onChange={(e) => onFieldChange("forecast_3_month", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_f6">6-Month Expected Orders</label>
              <input
                id="bo_f6"
                type="number"
                step="any"
                min="0"
                value={form.forecast_6_month}
                onChange={(e) => onFieldChange("forecast_6_month", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_past">Overdue Units</label>
              <input
                id="bo_past"
                type="number"
                step="any"
                min="0"
                value={form.pieces_past_due}
                onChange={(e) => onFieldChange("pieces_past_due", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_local">Local Backorders</label>
              <input
                id="bo_local"
                type="number"
                step="any"
                min="0"
                value={form.local_bo_qty}
                onChange={(e) => onFieldChange("local_bo_qty", e.target.value)}
              />
            </div>
          </div>

          <div className="form-section-title">Vendor Reliability</div>
          <div className="form-grid" style={{ marginBottom: 8 }}>
            <div className="field">
              <label htmlFor="bo_p6">6-Month Score (0–1)</label>
              <input
                id="bo_p6"
                type="number"
                step="any"
                min="0"
                max="1"
                value={form.perf_6_month_avg}
                onChange={(e) => onFieldChange("perf_6_month_avg", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_p12">12-Month Score (0–1)</label>
              <input
                id="bo_p12"
                type="number"
                step="any"
                min="0"
                max="1"
                value={form.perf_12_month_avg}
                onChange={(e) => onFieldChange("perf_12_month_avg", e.target.value)}
              />
            </div>
          </div>

          <label className="toggle-row">
            <span>
              Staging / dock risk flagged
              <small>Mark if shipments face staging or handling delays</small>
            </span>
            <input
              id="bo_deck"
              className="switch-input"
              type="checkbox"
              checked={form.deck_risk}
              onChange={(e) => onToggleChange("deck_risk", e.target.checked)}
            />
          </label>
          <label className="toggle-row">
            <span>
              Quality approval pending
              <small>Production part approval not yet cleared</small>
            </span>
            <input
              id="bo_ppap"
              className="switch-input"
              type="checkbox"
              checked={form.ppap_risk}
              onChange={(e) => onToggleChange("ppap_risk", e.target.checked)}
            />
          </label>
          <label className="toggle-row" style={{ marginBottom: 14 }}>
            <span>
              Supplier capacity constraint
              <small>Known upstream shortage or allocation limit</small>
            </span>
            <input
              id="bo_oe"
              className="switch-input"
              type="checkbox"
              checked={form.oe_constraint}
              onChange={(e) => onToggleChange("oe_constraint", e.target.checked)}
            />
          </label>

          {error && <div className="error-banner">{error}</div>}

          <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "12px 18px" }} disabled={loading}>
            {loading ? "Checking shortage risk…" : "Assess Shortage Risk"}
          </button>
        </form>
      </div>

      <div className="dash-stack">
        <div className="panel-card">
          <div className="panel-head">
            <div>
              <h2>Shortage Risk Summary</h2>
              <p className="panel-sub">Early warning view combining stock coverage and vendor signals.</p>
            </div>
          </div>

          <div className="cards-row cols-2">
            <div className={`metric-tile ${result ? (result.backorder_1_93m_alert ? "danger" : "good") : ""}`}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span className="tile-label">Backorder Likelihood</span>
                {result && (
                  <span className={`pill ${result.backorder_1_93m_alert ? "understock" : "optimal"}`}>
                    {result.backorder_1_93m_alert ? "High Risk" : "Low Risk"}
                  </span>
                )}
              </div>
              <strong className="tile-value tabular" style={{ fontSize: 28, marginTop: 8 }}>
                {result ? `${boPct.toFixed(1)}%` : "—"}
              </strong>
              <div className="bar-track" style={{ marginTop: 10 }}>
                <div
                  className={`bar-fill ${result?.backorder_1_93m_alert ? "danger" : "good"}`}
                  style={{ width: `${Math.max(boPct, result ? 2 : 0)}%` }}
                />
              </div>
              <span className="tile-note" style={{ marginTop: 8 }}>
                {result
                  ? `Alert triggers at ${(result.backorder_threshold * 100).toFixed(0)}% or above`
                  : "Enter item details to calculate"}
              </span>
            </div>

            <div className={`metric-tile ${result ? (result.unified_2_01m_risk_alert ? "warn" : "good") : ""}`}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span className="tile-label">Overall Supply Risk</span>
                {result && (
                  <span className={`pill ${result.unified_2_01m_risk_alert ? "overstock" : "optimal"}`}>
                    {result.unified_2_01m_risk_alert ? "Watch Closely" : "Healthy"}
                  </span>
                )}
              </div>
              <strong className="tile-value tabular" style={{ fontSize: 28, marginTop: 8 }}>
                {result ? `${uniPct.toFixed(1)}%` : "—"}
              </strong>
              <div className="bar-track" style={{ marginTop: 10 }}>
                <div
                  className={`bar-fill ${result?.unified_2_01m_risk_alert ? "warn" : "good"}`}
                  style={{ width: `${Math.max(uniPct, result ? 2 : 0)}%` }}
                />
              </div>
              <span className="tile-note" style={{ marginTop: 8 }}>
                {result
                  ? `Alert triggers at ${(result.unified_threshold * 100).toFixed(0)}% or above`
                  : "Enter item details to calculate"}
              </span>
            </div>
          </div>

          {result && (
            <div className="panel-card tinted" style={{ padding: 18 }}>
              <h3 style={{ fontSize: 14.5, marginBottom: 10 }}>Coverage Breakdown</h3>
              <div className="mini-list" style={{ marginTop: 0 }}>
                <div className="mini-row">
                  <span>Stock vs 1-month sales</span>
                  <strong className="tabular">{result.ratios.inv_to_sales_1m}×</strong>
                </div>
                <div className="mini-row">
                  <span>Stock vs 3-month expected orders</span>
                  <strong className="tabular">{result.ratios.inv_to_forecast_3m}×</strong>
                </div>
                <div className="mini-row">
                  <span>Days of stock cover</span>
                  <strong className="tabular">{result.ratios.days_of_stock_cover} days</strong>
                </div>
                <div className="mini-row">
                  <span>Suggested next step</span>
                  <span className={`pill ${result.backorder_1_93m_alert || result.unified_2_01m_risk_alert ? "understock" : "optimal"}`}>
                    {result.backorder_1_93m_alert || result.unified_2_01m_risk_alert
                      ? "Expedite restock & check backup vendor"
                      : "Continue standard monitoring"}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
