export default function BackorderTab({
  form,
  onFieldChange,
  onToggleChange,
  onSubmit,
  loading,
  error,
  result,
}) {
  return (
    <div className="dash-grid">
      <div className="panel-card">
        <h3>SKU Inventory &amp; Vendor Risk Inputs (1.93M / 2.01M Models)</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <div className="form-grid">
            <div className="field">
              <label htmlFor="bo_inv">National Inventory</label>
              <input
                id="bo_inv"
                type="number"
                step="any"
                value={form.national_inv}
                onChange={(e) => onFieldChange("national_inv", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_lead">Lead Time (days)</label>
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
              <label htmlFor="bo_transit">In-Transit Quantity</label>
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
              <label htmlFor="bo_min">Min Bank Buffer</label>
              <input
                id="bo_min"
                type="number"
                step="any"
                min="0"
                value={form.min_bank}
                onChange={(e) => onFieldChange("min_bank", e.target.value)}
              />
            </div>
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
              <label htmlFor="bo_f3">3-Month Forecast</label>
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
              <label htmlFor="bo_f6">6-Month Forecast</label>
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
              <label htmlFor="bo_past">Pieces Past Due</label>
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
              <label htmlFor="bo_local">Local Backorder Qty</label>
              <input
                id="bo_local"
                type="number"
                step="any"
                min="0"
                value={form.local_bo_qty}
                onChange={(e) => onFieldChange("local_bo_qty", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="bo_p6">Vendor 6M Perf (0–1)</label>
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
              <label htmlFor="bo_p12">Vendor 12M Perf (0–1)</label>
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

          <div className="toggle-row">
            <span>Deck Risk Flag</span>
            <input
              id="bo_deck"
              type="checkbox"
              checked={form.deck_risk}
              onChange={(e) => onToggleChange("deck_risk", e.target.checked)}
            />
          </div>
          <div className="toggle-row">
            <span>PPAP Risk Flag</span>
            <input
              id="bo_ppap"
              type="checkbox"
              checked={form.ppap_risk}
              onChange={(e) => onToggleChange("ppap_risk", e.target.checked)}
            />
          </div>
          <div className="toggle-row">
            <span>OE Constraint / Potential Issue Flag</span>
            <input
              id="bo_oe"
              type="checkbox"
              checked={form.oe_constraint}
              onChange={(e) => onToggleChange("oe_constraint", e.target.checked)}
            />
          </div>

          {error && (
            <div style={{ color: "var(--accent-crimson)", fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
            {loading ? "Scoring Risk..." : "Predict Backorder & Unified Risk"}
          </button>
        </form>
      </div>

      <div className="panel-card">
        <h3>Cross-Platform Mega-Model Verdict</h3>
        <div className="cards-row" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div className="metric-tile">
            <span>1.93M Product Backorder Probability (0.9630 AUC)</span>
            <strong
              className="tabular"
              style={{ color: result?.backorder_1_93m_alert ? "var(--accent-crimson)" : "var(--accent-emerald)" }}
            >
              {result
                ? `${(result.backorder_1_93m_probability * 100).toFixed(2)}% (${result.backorder_1_93m_alert ? "HIGH RISK" : "LOW RISK"})`
                : "--"}
            </strong>
          </div>
          <div className="metric-tile">
            <span>2.01M Unified Warehouse Risk (0.9781 AUC)</span>
            <strong
              className="tabular"
              style={{ color: result?.unified_2_01m_risk_alert ? "var(--accent-crimson)" : "var(--accent-emerald)" }}
            >
              {result
                ? `${(result.unified_2_01m_risk_probability * 100).toFixed(2)}% (${result.unified_2_01m_risk_alert ? "RISK ALERT" : "SAFE"})`
                : "--"}
            </strong>
          </div>
        </div>

        {result && (
          <div className="mini-list">
            <div className="mini-row">
              <span>Decision Thresholds (Backorder / Unified)</span>
              <strong className="tabular">
                {(result.backorder_threshold * 100).toFixed(0)}% / {(result.unified_threshold * 100).toFixed(0)}%
              </strong>
            </div>
            <div className="mini-row">
              <span>Inventory / 1-Month Sales</span>
              <strong className="tabular">{result.ratios.inv_to_sales_1m}×</strong>
            </div>
            <div className="mini-row">
              <span>Inventory / 3-Month Forecast</span>
              <strong className="tabular">{result.ratios.inv_to_forecast_3m}×</strong>
            </div>
            <div className="mini-row">
              <span>Days of Stock Cover</span>
              <strong className="tabular">{result.ratios.days_of_stock_cover} days</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
