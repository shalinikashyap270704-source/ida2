import { useState } from "react";

export default function BenchmarksTab({ overview }) {
  const [filterType, setFilterType] = useState("all");

  const benchmarks = (overview?.ml_metrics || []).filter((m) =>
    filterType === "all" ? true : m.type === filterType
  );
  const datasets = overview?.datasets || [];

  return (
    <>
      <div className="panel-card" style={{ marginBottom: 20 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 14,
          }}
        >
          <h3 style={{ margin: 0 }}>
            All {overview?.ml_metrics?.length || 17} Benchmarked Models (Evaluated on Held-Out 30% Test Splits)
          </h3>
          <div style={{ display: "flex", gap: 6 }}>
            {["all", "classification", "regression"].map((t) => (
              <button
                key={t}
                type="button"
                className={`dash-tab ${filterType === t ? "active" : ""}`}
                onClick={() => setFilterType(t)}
              >
                {t === "all" ? "All Tasks" : t === "classification" ? "Classification" : "Regression"}
              </button>
            ))}
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Type</th>
                <th>Train (70%)</th>
                <th>Test (30%)</th>
                <th>Features</th>
                <th>Held-Out Ensemble Performance</th>
              </tr>
            </thead>
            <tbody>
              {benchmarks.map((m) => {
                const e = m.ensemble;
                const perf =
                  m.type === "classification"
                    ? `Acc ${(e.accuracy * 100).toFixed(2)}% • MacroF1 ${e.macro_f1.toFixed(4)}` +
                      (e.roc_auc ? ` • AUC ${e.roc_auc.toFixed(4)}` : "")
                    : `R² ${e.r2.toFixed(4)} • MAE ${e.mae}`;
                return (
                  <tr key={m.task}>
                    <td><strong>{m.task}</strong></td>
                    <td>{m.type}</td>
                    <td className="tabular">{m.train_rows.toLocaleString()}</td>
                    <td className="tabular">{m.test_rows.toLocaleString()}</td>
                    <td className="tabular">{m.n_features}</td>
                    <td><span className="pill optimal">{perf}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel-card">
        <h3>
          {datasets.length} Clean Multi-Platform Datasets ({(overview?.totals?.clean_rows || 6470806).toLocaleString()} Active Rows • Zero Nulls)
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Dataset</th>
                <th>Platform</th>
                <th>Total Rows</th>
                <th>Cols</th>
                <th>Train (70%)</th>
                <th>Test (30%)</th>
              </tr>
            </thead>
            <tbody>
              {datasets.map((d) => (
                <tr key={d.dataset}>
                  <td><strong>{d.dataset}</strong></td>
                  <td>{d.platform}</td>
                  <td className="tabular">{d.rows_total.toLocaleString()}</td>
                  <td className="tabular">{d.cols}</td>
                  <td className="tabular">{d.train_70_rows.toLocaleString()} ({d.train_pct}%)</td>
                  <td className="tabular">{d.test_30_rows.toLocaleString()} ({d.test_pct}%)</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
