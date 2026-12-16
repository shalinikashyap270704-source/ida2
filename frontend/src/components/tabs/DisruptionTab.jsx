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
        <div className="panel-head" style={{ marginBottom: 12 }}>
          <div>
            <h2>Delay Scenario</h2>
            <p className="panel-sub">Describe the disruption to compare practical recovery options.</p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="dis_type">Type of Disruption</label>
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
              <label htmlFor="dis_sev">Severity Level (1–5)</label>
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
            <div className="field full">
              <label htmlFor="dis_resp">Time Before Action Begins (days)</label>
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

          <label className="toggle-row" style={{ marginTop: 14, marginBottom: 14 }}>
            <span>
              Backup supplier available
              <small>Unlocks faster alternative sourcing plans</small>
            </span>
            <input
              id="dis_backup"
              className="switch-input"
              type="checkbox"
              checked={form.has_backup_supplier}
              onChange={(e) => onToggleBackup(e.target.checked)}
            />
          </label>

          {error && <div className="error-banner">{error}</div>}

          <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "12px 18px" }} disabled={loading}>
            {loading ? "Comparing plans…" : "Compare Response Plans"}
          </button>
        </form>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <div>
            <h2>Recovery Plan Comparison</h2>
            <p className="panel-sub">Estimated time to return to normal operations under each response.</p>
          </div>
        </div>

        <div className="result-banner good">
          <div>
            <div className="result-kicker">Recommended Response</div>
            <div className="result-status good">{result?.rl_recommended_strategy || "—"}</div>
            {result && (
              <p className="result-summary">
                Based on your severity level and supplier setup, <strong>{result.rl_recommended_strategy}</strong> offers
                the strongest balance of speed and stability.
              </p>
            )}
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="result-kicker">Fastest Recovery</div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "var(--ink)" }}>
              {result?.fastest_predicted_strategy || "—"}
            </div>
          </div>
        </div>

        <div className="mini-list" style={{ marginTop: 0 }}>
          {(result?.strategies || []).map((s, idx) => {
            const pct = Math.max(4, Math.min(100, s.rl_policy_score * 100));
            const isTop = idx === 0;
            return (
              <div
                key={s.strategy}
                className="zone-card"
                style={{
                  borderColor: isTop ? "rgba(22, 121, 79, 0.28)" : "var(--line)",
                  background: isTop ? "rgba(22, 121, 79, 0.045)" : "var(--bg-white)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <strong style={{ fontSize: 14.5 }}>{s.strategy}</strong>
                    {isTop && <span className="pill optimal">Top Pick</span>}
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <strong className="tabular" style={{ fontSize: 14.5 }}>
                      {s.predicted_full_recovery_days} days
                    </strong>
                    <span style={{ display: "block", fontSize: 11.5, color: "var(--ink-muted)" }}>
                      est. recovery
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div className="bar-track" style={{ height: 7 }}>
                    <div
                      className={`bar-fill ${isTop ? "good" : ""}`}
                      style={{
                        width: `${pct}%`,
                        background: isTop ? undefined : "rgba(23, 27, 25, 0.22)",
                      }}
                    />
                  </div>
                  <span className="tabular" style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-muted)", minWidth: 46, textAlign: "right" }}>
                    {pct.toFixed(0)}% fit
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
