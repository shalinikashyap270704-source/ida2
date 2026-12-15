export default function DisruptionTab({
  options,
  form,
  onFieldChange,
  onToggleBackup,
  onSubmit,
  loading,
  error,
  result,
}) {
  return (
    <div className="dash-grid">
      <div className="panel-card">
        <h3>Supply Chain Disruption Parameters</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="dis_type">Disruption Type</label>
              <select
                id="dis_type"
                value={form.disruption_type}
                onChange={(e) => onFieldChange("disruption_type", e.target.value)}
              >
                {(options?.disruption_type || ["Port Congestion"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="dis_ind">Industry</label>
              <select id="dis_ind" value={form.industry} onChange={(e) => onFieldChange("industry", e.target.value)}>
                {(options?.industry || ["Electronics"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="dis_reg">Supplier Region</label>
              <select
                id="dis_reg"
                value={form.supplier_region}
                onChange={(e) => onFieldChange("supplier_region", e.target.value)}
              >
                {(options?.supplier_region || ["Asia-Pacific"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="dis_size">Supplier Size</label>
              <select
                id="dis_size"
                value={form.supplier_size}
                onChange={(e) => onFieldChange("supplier_size", e.target.value)}
              >
                {(options?.supplier_size || ["Medium"]).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="dis_tier">Supplier Tier (1–4)</label>
              <input
                id="dis_tier"
                type="number"
                step="1"
                min="1"
                max="4"
                value={form.supplier_tier}
                onChange={(e) => onFieldChange("supplier_tier", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="dis_sev">Disruption Severity (1–5)</label>
              <input
                id="dis_sev"
                type="number"
                step="1"
                min="1"
                max="5"
                value={form.disruption_severity}
                onChange={(e) => onFieldChange("disruption_severity", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="dis_imp">Production Impact (%)</label>
              <input
                id="dis_imp"
                type="number"
                step="any"
                min="0"
                max="100"
                value={form.production_impact_pct}
                onChange={(e) => onFieldChange("production_impact_pct", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="dis_resp">Initial Response Time (days)</label>
              <input
                id="dis_resp"
                type="number"
                step="1"
                min="0"
                max="60"
                value={form.response_time_days}
                onChange={(e) => onFieldChange("response_time_days", e.target.value)}
              />
            </div>
          </div>

          <div className="toggle-row">
            <span>Has Backup Supplier Available</span>
            <input
              id="dis_backup"
              type="checkbox"
              checked={form.has_backup_supplier}
              onChange={(e) => onToggleBackup(e.target.checked)}
            />
          </div>

          {error && (
            <div style={{ color: "var(--accent-crimson)", fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
            {loading ? "Optimizing Strategy..." : "Optimize Recovery Strategy (RL Bandit)"}
          </button>
        </form>
      </div>

      <div className="panel-card">
        <h3>Policy-Gradient RL Recovery Strategy Comparison (100k Events Trained)</h3>
        <div className="result-banner">
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
              RL Optimal Recovery Policy
            </div>
            <div className="result-status Optimal">{result?.rl_recommended_strategy || "--"}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)" }}>
              Fastest Recovery Days Strategy
            </div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{result?.fastest_predicted_strategy || "--"}</div>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Recovery Strategy</th>
              <th>RL Policy Preference Score</th>
              <th>Predicted Full Recovery Days</th>
            </tr>
          </thead>
          <tbody>
            {(result?.strategies || []).map((s, idx) => (
              <tr key={s.strategy}>
                <td>
                  <strong>{s.strategy}</strong>{" "}
                  {idx === 0 && <span className="pill optimal">RL Pick</span>}
                </td>
                <td className="tabular">{(s.rl_policy_score * 100).toFixed(2)}%</td>
                <td className="tabular"><strong>{s.predicted_full_recovery_days} days</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
