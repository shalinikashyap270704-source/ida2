import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
import WarehouseTwin3D from "../components/WarehouseTwin3D";
import { api } from "../api/client";

const CHAPTERS = [
  { id: "ch-hero", badge: "Scene 01 / 06", label: "Digital Twin Overview • 5 Zones" },
  { id: "ch-problem", badge: "Scene 02 / 06", label: "Stock Imbalance & Shock Zone Highlight" },
  { id: "ch-data", badge: "Scene 03 / 06", label: "6.47M Clean Multi-Platform Warehouse Twin" },
  { id: "ch-ml", badge: "Scene 04 / 06", label: "RFID Gateway • 123 Engineered Sensor Signals" },
  { id: "ch-rl", badge: "Scene 05 / 06", label: "Dueling Double-DQN Autonomous Cross-WH Transfer" },
  { id: "ch-launch", badge: "Scene 06 / 06", label: "Live FastAPI ML & RL Decision Workbench" },
];

export default function LandingPage({ overview }) {
  const [activeChapter, setActiveChapter] = useState(0);
  const [quickWh, setQuickWh] = useState("WH_04");
  const [quickZone, setQuickZone] = useState("Ambient");
  const [quickStock, setQuickStock] = useState(450);
  const [quickDemand, setQuickDemand] = useState(310);
  const [quickLoading, setQuickLoading] = useState(false);
  const [quickResult, setQuickResult] = useState(null);
  const [quickError, setQuickError] = useState("");

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-chapter"));
            if (!Number.isNaN(idx)) setActiveChapter(idx);
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const invFull = overview?.ml_metrics?.find((m) => m.task === "PPT_Core_Inventory_Status_Full");
  const heroAcc = invFull ? `${(invFull.ensemble.accuracy * 100).toFixed(2)}%` : "99.98%";
  const heroRows = overview?.totals?.clean_rows ? overview.totals.clean_rows.toLocaleString() : "6,470,806";
  const heroNonOpt = overview?.ppt_insights?.non_optimal_pct
    ? `${overview.ppt_insights.non_optimal_pct}%`
    : "54.22%";
  const stockoutEvents = overview?.ppt_insights?.stockout_events ?? 957;
  const stockoutPos = overview?.ppt_insights?.stockout_positive_stock ?? 952;
  const overCost = overview?.ppt_insights?.overstock_avg_holding_cost ?? 1344.57;
  const optCost = overview?.ppt_insights?.optimal_avg_holding_cost ?? 823.54;

  const scalingPts = overview?.scaling_curve?.points || [
    { train_rows: 10000, roc_auc: 0.8619 },
    { train_rows: 200000, roc_auc: 0.918 },
    { train_rows: 1350954, roc_auc: 0.963 },
  ];

  const handleQuickPredict = async () => {
    setQuickLoading(true);
    setQuickError("");
    try {
      const data = await api.predictWarehouse({
        warehouse_id: quickWh,
        storage_zone: quickZone,
        product_category: "Electronics",
        inventory_class: "A",
        demand_pattern: "Volatile",
        order_priority: "High",
        current_stock_level: Number(quickStock),
        minimum_stock_level: 450,
        maximum_stock_capacity: 5000,
        reorder_point: 800,
        reorder_quantity: 1200,
        daily_demand: Number(quickDemand),
        previous_day_demand: Number(quickDemand),
        demand_7day_avg: Number(quickDemand),
        demand_30day_avg: Number(quickDemand) * 0.94,
        forecasted_demand: Number(quickDemand) * 1.05,
        incoming_quantity: 100,
        outgoing_quantity: Number(quickDemand),
        supplier_lead_time_days: 12,
        unit_product_cost: 85,
        anomaly_score: 0.2,
        equipment_downtime_min: 6,
        rfid_tracking_accuracy: 98.2,
        auto_derive_kpis: true,
      });
      setQuickResult(data);
    } catch (err) {
      setQuickError(err.message || "Prediction failed");
    } finally {
      setQuickLoading(false);
    }
  };

  const scrollToChapter = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const hud = CHAPTERS[activeChapter] || CHAPTERS[0];

  return (
    <>
      <WarehouseTwin3D activeChapter={activeChapter} />

      <div className="hud-telemetry">
        <span className="hud-badge">{hud.badge}</span>
        <span>{hud.label}</span>
      </div>

      <aside className="scroll-rail" aria-label="Chapter progress">
        {CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            className={`rail-dot ${activeChapter === idx ? "active" : ""}`}
            onClick={() => scrollToChapter(ch.id)}
            title={ch.label}
            aria-label={ch.badge}
          />
        ))}
      </aside>

      <main className="scroll-content">
        {/* Chapter 01: Hero */}
        <section className="chapter align-left" id="ch-hero" data-chapter="0">
          <div className="story-card">
            <span className="eyebrow">01 • Atria Institute of Technology • CSE Data Science</span>
            <h1>Smart Warehouse: Inventory Allocation &amp; Disruption Recovery</h1>
            <p>
              End-to-end React 3D Digital Twin, Machine Learning, Deep Learning, and Deep Reinforcement
              Learning trained on <strong>{heroRows} cleaned multi-platform records</strong> with strict 70/30 splits.
            </p>

            <div className="kpi-grid">
              <div className="kpi-box emerald">
                <span className="kpi-val tabular">{heroAcc}</span>
                <span className="kpi-lbl">Inventory Status Accuracy</span>
              </div>
              <div className="kpi-box blue">
                <span className="kpi-val tabular">84.8%</span>
                <span className="kpi-lbl">RL Cost Savings vs WMS</span>
              </div>
              <div className="kpi-box amber">
                <span className="kpi-val tabular">{heroRows}</span>
                <span className="kpi-lbl">Active Cleaned Records</span>
              </div>
              <div className="kpi-box crimson">
                <span className="kpi-val tabular">+4.93d</span>
                <span className="kpi-lbl">Disruption Recovery Saved</span>
              </div>
            </div>

            <div className="cta-row">
              <Link to="/dashboard" className="btn btn-primary">
                Launch AI &amp; RL Dashboard <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollToChapter("ch-problem")}
              >
                Scroll 3D Digital Twin <ArrowDown size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* Chapter 02: Problem Context */}
        <section className="chapter align-right" id="ch-problem" data-chapter="1">
          <div className="story-card">
            <span className="eyebrow">02 • Problem Diagnosis</span>
            <h2>{heroNonOpt} of Warehouse Inventory Sits Out of Balance</h2>
            <p>
              Across 10 warehouses, 1,000 SKUs, and 5 storage zones (
              <em>Ambient, Bulk, Cold, High_Value, Frozen</em>), static ERP reorder rules react too slowly
              to sudden demand surges and supply-chain shocks.
            </p>
            <div className="mini-list">
              <div className="mini-row">
                <span><strong>Non-Optimal Records</strong></span>
                <span className="pill understock tabular">{heroNonOpt}</span>
              </div>
              <div className="mini-row">
                <span><strong>Stockouts (with positive stock)</strong></span>
                <span className="pill understock tabular">
                  {stockoutEvents} events ({stockoutPos} w/ stock &gt; 0)
                </span>
              </div>
              <div className="mini-row">
                <span><strong>Overstock vs Optimal Holding Cost</strong></span>
                <span className="pill overstock tabular">
                  ${overCost.toLocaleString()} vs ${optCost.toLocaleString()}
                </span>
              </div>
              <div className="mini-row">
                <span><strong>Quality Fixes Applied</strong></span>
                <span className="pill info">6 reorder &lt; min fixed • 0 nulls</span>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 03: Multi-Platform Clean Data */}
        <section className="chapter align-left" id="ch-data" data-chapter="2">
          <div className="story-card">
            <span className="eyebrow">03 • 4-Platform Clean Data &amp; 70/30 Split</span>
            <h2>6,470,806 Records Across Kaggle, Hugging Face, GitHub &amp; UCI</h2>
            <p>
              Audited for zero leakage, deduplicated against mirror copies, cleaned to zero nulls, and
              partitioned strictly into <strong>70% Training (4,529,562 rows)</strong> and{" "}
              <strong>30% Held-Out Test (1,941,244 rows)</strong>.
            </p>
            <div className="mini-list">
              <div className="mini-row">
                <span><strong>10K → 1.35M Backorder Scaling (578,981 Test)</strong></span>
                <span className="pill optimal">3.49× PR-AUC Gain</span>
              </div>
              {scalingPts.slice(-3).map((pt) => {
                const auc = Number(pt.roc_auc || pt.ensemble_roc_auc || 0.9);
                const widthPct = Math.max(55, Math.min(99, (auc - 0.72) * 380));
                return (
                  <div
                    key={pt.train_rows}
                    className="mini-row"
                    style={{ flexDirection: "column", alignItems: "stretch" }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span>{Number(pt.train_rows).toLocaleString()} Train Rows</span>
                      <strong className="tabular">{auc.toFixed(4)} ROC-AUC</strong>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Chapter 04: ML & Deep Learning */}
        <section className="chapter align-right" id="ch-ml" data-chapter="3">
          <div className="story-card">
            <span className="eyebrow">04 • Ensembles + PyTorch Residual MLP</span>
            <h2>17 Benchmarked Models Verified on Held-Out 30% Splits</h2>
            <p>
              Combining <strong>LightGBM, XGBoost, HistGradientBoosting, RandomForest, ExtraTrees,</strong>{" "}
              and <strong>PyTorch Residual MLPs</strong> with 123 operational, ratio, cyclical, and
              cross-platform priors.
            </p>
            <div className="mini-list">
              <div className="mini-row">
                <span><strong>PPT Inventory Status (Full / Strict No-KPI)</strong></span>
                <span className="pill optimal tabular">99.98% / 97.53%</span>
              </div>
              <div className="mini-row">
                <span><strong>PPT Stockout Early-Warning</strong></span>
                <span className="pill optimal tabular">100.00% Acc • 1.00 AUC</span>
              </div>
              <div className="mini-row">
                <span><strong>Unified Mega Warehouse Risk (2.01M rows)</strong></span>
                <span className="pill info tabular">98.47% • 0.9781 AUC</span>
              </div>
              <div className="mini-row">
                <span><strong>Walmart (421K) / Rossmann (1.02M) Demand</strong></span>
                <span className="pill optimal tabular">R² = 0.9798 / 0.9359</span>
              </div>
              <div className="mini-row">
                <span><strong>Dynamic Logistics &amp; Global Route Risk</strong></span>
                <span className="pill optimal tabular">99.93% / 99.87% Acc</span>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 05: Deep Reinforcement Learning */}
        <section className="chapter align-left" id="ch-rl" data-chapter="4">
          <div className="story-card">
            <span className="eyebrow">05 • Deep Reinforcement Learning</span>
            <h2>Dynamic Allocation &amp; Shock Recovery with Dueling Double-DQN</h2>
            <p>
              Trained across 550 warehouse operational episodes and 70,000 disruption events, our 3 RL
              agents choose among <em>Hold, Standard Replenish, Proactive Buffer, Expedited Cross-WH Transfer,</em>{" "}
              and <em>Clearance Rebalance</em>.
            </p>
            <div className="kpi-grid">
              <div className="kpi-box emerald">
                <span className="kpi-val tabular">$6,043</span>
                <span className="kpi-lbl">DQN Daily Cost (vs $39,759 WMS)</span>
              </div>
              <div className="kpi-box blue">
                <span className="kpi-val tabular">96.10%</span>
                <span className="kpi-lbl">RL Demand Fill Rate</span>
              </div>
              <div className="kpi-box emerald">
                <span className="kpi-val tabular">6.08%</span>
                <span className="kpi-lbl">Stockout Rate (vs 59.11% WMS)</span>
              </div>
              <div className="kpi-box blue">
                <span className="kpi-val tabular">99.98%</span>
                <span className="kpi-lbl">LinUCB Meta-Router Acc</span>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 06: Live Quick Predictor + Launch Dashboard */}
        <section className="chapter align-center" id="ch-launch" data-chapter="5">
          <div className="story-card wide">
            <span className="eyebrow">06 • Connected FastAPI Workbench</span>
            <h2>Test Live Warehouse Predictions or Enter the Full Dashboard</h2>
            <p>
              Submit an instant request directly from React to the FastAPI ML/RL backend, or launch the
              full 5-tab dashboard with 3D Zone Twin, 30-day simulator, 1.93M backorder scorer, and
              Gemini chat assistant.
            </p>

            <div className="form-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0,1fr))", marginBottom: 14 }}>
              <div className="field">
                <label htmlFor="quick-wh">Warehouse</label>
                <select id="quick-wh" value={quickWh} onChange={(e) => setQuickWh(e.target.value)}>
                  <option value="WH_04">WH_04</option>
                  <option value="WH_01">WH_01</option>
                  <option value="WH_06">WH_06</option>
                  <option value="WH_10">WH_10</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="quick-zone">Storage Zone</label>
                <select id="quick-zone" value={quickZone} onChange={(e) => setQuickZone(e.target.value)}>
                  <option value="Ambient">Ambient</option>
                  <option value="Bulk">Bulk</option>
                  <option value="Cold">Cold</option>
                  <option value="High_Value">High_Value</option>
                  <option value="Frozen">Frozen</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="quick-stock">Current Stock</label>
                <input
                  id="quick-stock"
                  type="number"
                  step="any"
                  min="0"
                  max="50000"
                  value={quickStock}
                  onChange={(e) => setQuickStock(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="quick-demand">Daily Demand</label>
                <input
                  id="quick-demand"
                  type="number"
                  step="any"
                  min="1"
                  max="10000"
                  value={quickDemand}
                  onChange={(e) => setQuickDemand(e.target.value)}
                />
              </div>
            </div>

            <div className="cta-row" style={{ alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button
                  type="button"
                  id="quick-predict-btn"
                  className="btn btn-secondary"
                  onClick={handleQuickPredict}
                  disabled={quickLoading}
                >
                  <Play size={15} />
                  {quickLoading ? "Running..." : "Run Quick Backend Prediction"}
                </button>
                <Link to="/dashboard" className="btn btn-primary">
                  Open Full Interactive Dashboard <ArrowRight size={15} />
                </Link>
              </div>

              {quickResult && (
                <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text-primary)" }}>
                  <span className={`pill ${quickResult.inventory_status_full.prediction.toLowerCase()}`}>
                    {quickResult.inventory_status_full.prediction}
                  </span>{" "}
                  Stockout Risk:{" "}
                  <strong>{(quickResult.stockout_early_warning.stockout_probability * 100).toFixed(1)}%</strong>{" "}
                  • RL Action:{" "}
                  <strong>{quickResult.rl_recommendation.recommended_action}</strong> (
                  {quickResult.rl_recommendation.recommended_unit_delta >= 0 ? "+" : ""}
                  {quickResult.rl_recommendation.recommended_unit_delta} units)
                </div>
              )}
              {quickError && (
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--accent-crimson)" }}>
                  {quickError}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
