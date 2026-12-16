import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, CheckCircle2, Play, ShieldAlert, TrendingUp, Warehouse } from "lucide-react";
import WarehouseTwin3D from "../components/WarehouseTwin3D";
import { api } from "../api/client";
import {
  formatAction,
  formatCompactNumber,
  formatCurrency,
  formatWarehouse,
  formatZone,
  getStatusMeta,
} from "../utils/formatters";

const CHAPTERS = [
  { id: "ch-hero", num: "01", label: "Warehouse Overview" },
  { id: "ch-challenge", num: "02", label: "Why Stock Drifts" },
  { id: "ch-zones", num: "03", label: "Every Zone Covered" },
  { id: "ch-impact", num: "04", label: "Real-World Savings" },
  { id: "ch-try", num: "05", label: "Instant Stock Check" },
];

const FALLBACK_ZONES = [
  { storage_zone: "Ambient", Optimal: 230, Understock: 130, Overstock: 140 },
  { storage_zone: "Bulk", Optimal: 240, Understock: 120, Overstock: 140 },
  { storage_zone: "Cold", Optimal: 225, Understock: 135, Overstock: 140 },
  { storage_zone: "High_Value", Optimal: 215, Understock: 145, Overstock: 140 },
  { storage_zone: "Frozen", Optimal: 235, Understock: 125, Overstock: 140 },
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
      { threshold: 0.42 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const recordsCompact = overview?.totals?.clean_rows
    ? formatCompactNumber(overview.totals.clean_rows)
    : "6.47M";
  const nonOptimalPct = overview?.ppt_insights?.non_optimal_pct ?? 54.22;
  const stockoutEvents = overview?.ppt_insights?.stockout_events ?? 957;
  const stockoutPos = overview?.ppt_insights?.stockout_positive_stock ?? 952;
  const overCost = overview?.ppt_insights?.overstock_avg_holding_cost ?? 1344.57;
  const optCost = overview?.ppt_insights?.optimal_avg_holding_cost ?? 823.54;

  const mdp = overview?.rl_metrics?.module_1_inventory_mdp;
  const costSavingsPct = mdp?.dqn_cost_savings_vs_static_wms_pct ?? 84.8;
  const smartPolicy = mdp?.policies?.[0];
  const standardPolicy = mdp?.policies?.find((p) => p.policy === "Traditional_WMS_ReorderRule") || mdp?.policies?.[2];
  const fillRatePct = smartPolicy?.fill_rate_pct ?? 96.1;
  const smartDailyCost = smartPolicy?.mean_daily_total_cost ?? 6043;
  const stdDailyCost = standardPolicy?.mean_daily_total_cost ?? 39759;
  const smartStockoutPct = smartPolicy?.stockout_rate_pct ?? 6.08;
  const stdStockoutPct = standardPolicy?.stockout_rate_pct ?? 59.11;
  const daysSaved = overview?.rl_metrics?.module_2_disruption_recovery_bandit?.recovery_days_saved_per_event ?? 4.93;

  const zoneRows =
    overview?.ppt_insights?.zone_breakdown?.length > 0
      ? overview.ppt_insights.zone_breakdown
      : FALLBACK_ZONES;

  const handleQuickCheck = async () => {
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
      setQuickError(err.message || "We couldn't run that check right now. Please try again.");
    } finally {
      setQuickLoading(false);
    }
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const currentChapter = CHAPTERS[activeChapter] || CHAPTERS[0];
  const quickMeta = quickResult ? getStatusMeta(quickResult.inventory_status_full?.prediction) : null;

  return (
    <>
      <WarehouseTwin3D activeChapter={activeChapter} />
      <div className="landing-vignette" aria-hidden="true" />

      <div className="scene-indicator" aria-live="polite">
        <span className="scene-indicator-num">{currentChapter.num}</span>
        <span>/ 05</span>
        <span style={{ color: "var(--line-strong)" }}>•</span>
        <span>{currentChapter.label}</span>
      </div>

      <aside className="scroll-rail" aria-label="Section navigation">
        {CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            className={`rail-dot ${activeChapter === idx ? "active" : ""}`}
            onClick={() => scrollTo(ch.id)}
            title={ch.label}
            aria-label={`Jump to ${ch.label}`}
          />
        ))}
      </aside>

      <main className="scroll-content">
        {/* Scene 01 — Hero */}
        <section className="chapter align-left" id="ch-hero" data-chapter="0">
          <div className="story-card fade-in">
            <span className="eyebrow">
              <Warehouse size={13} /> Live Warehouse Operations
            </span>
            <h1>
              Know what to stock <em>before</em> shelves run empty.
            </h1>
            <p className="story-lead">
              Smart Warehouse gives operations teams a clear, calm view across 10 warehouses and 5 storage
              zones—flagging shortages early, cutting excess holding costs, and recommending practical next
              steps every day.
            </p>

            <div className="kpi-grid">
              <div className="kpi-box emerald">
                <span className="kpi-val tabular">{costSavingsPct.toFixed(1)}%</span>
                <span className="kpi-lbl">Lower daily operating cost</span>
              </div>
              <div className="kpi-box brand">
                <span className="kpi-val tabular">{fillRatePct.toFixed(1)}%</span>
                <span className="kpi-lbl">Customer order fill rate</span>
              </div>
              <div className="kpi-box warm">
                <span className="kpi-val tabular">{recordsCompact}</span>
                <span className="kpi-lbl">Historical records reviewed</span>
              </div>
              <div className="kpi-box info">
                <span className="kpi-val tabular">{daysSaved.toFixed(1)} days</span>
                <span className="kpi-lbl">Faster delay recovery</span>
              </div>
            </div>

            <div className="cta-row">
              <Link to="/dashboard" className="btn btn-primary">
                Open Operations Hub <ArrowRight size={16} />
              </Link>
              <button type="button" className="btn btn-secondary" onClick={() => scrollTo("ch-challenge")}>
                Take a quick tour <ArrowDown size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* Scene 02 — Problem */}
        <section className="chapter align-right" id="ch-challenge" data-chapter="1">
          <div className="story-card">
            <span className="eyebrow warm">
              <ShieldAlert size={13} /> The Everyday Challenge
            </span>
            <h2>
              Over <em>half</em> of warehouse stock drifts out of balance.
            </h2>
            <p className="story-lead">
              Fixed reorder rules wait until shelves are already low before reacting. When demand jumps or
              a shipment slips, teams end up scrambling with costly rush orders on one aisle while cash sits
              idle on another.
            </p>

            <div className="mini-list">
              <div className="mini-row">
                <span>Stock currently out of its ideal range</span>
                <span className="pill understock tabular">{nonOptimalPct}%</span>
              </div>
              <div className="mini-row">
                <span>Stockout alerts recorded</span>
                <span className="pill understock tabular">{stockoutEvents.toLocaleString()} events</span>
              </div>
              <div className="mini-row">
                <span>Alerts while stock still sat on shelves</span>
                <span className="pill warn tabular">{stockoutPos.toLocaleString()} of {stockoutEvents}</span>
              </div>
              <div className="mini-row">
                <span>Average holding cost when overstocked</span>
                <span className="pill overstock tabular">
                  {formatCurrency(overCost)} vs {formatCurrency(optCost)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Scene 03 — Zones */}
        <section className="chapter align-left" id="ch-zones" data-chapter="2">
          <div className="story-card">
            <span className="eyebrow">Every Storage Zone in One View</span>
            <h2>
              Ten warehouses, five zones, <em>one clear picture.</em>
            </h2>
            <p className="story-lead">
              Whether you track refrigerated goods, high-value electronics, or fast-moving bulk pallets,
              every bay is monitored in real time so your team knows which aisles need attention first.
            </p>

            <div className="mini-list">
              {zoneRows.map((z) => {
                const opt = Number(z.Optimal || 0);
                const low = Number(z.Understock || 0);
                const over = Number(z.Overstock || 0);
                const total = Math.max(opt + low + over, 1);
                const optPct = (opt / total) * 100;
                const lowPct = (low / total) * 100;
                const overPct = (over / total) * 100;
                return (
                  <div key={z.storage_zone} className="zone-card">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                      <strong style={{ fontSize: 13.5 }}>{formatZone(z.storage_zone)}</strong>
                      <span className="tabular" style={{ fontSize: 12, color: "var(--ink-muted)", fontWeight: 600 }}>
                        {Math.round(optPct)}% healthy
                      </span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-seg good" style={{ width: `${optPct}%` }} title={`Healthy: ${opt}`} />
                      <div className="bar-seg warn" style={{ width: `${overPct}%` }} title={`Overstock: ${over}`} />
                      <div className="bar-seg danger" style={{ width: `${lowPct}%` }} title={`Low stock: ${low}`} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="legend-row" style={{ marginTop: 12 }}>
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: "var(--good)" }} /> Healthy
              </span>
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: "#d4942e" }} /> Overstocked
              </span>
              <span className="legend-item">
                <span className="legend-swatch" style={{ background: "#cf5648" }} /> Running low
              </span>
            </div>
          </div>
        </section>

        {/* Scene 04 — Impact */}
        <section className="chapter align-right" id="ch-impact" data-chapter="3">
          <div className="story-card">
            <span className="eyebrow">
              <TrendingUp size={13} /> Measurable Impact
            </span>
            <h2>
              Fewer emergencies, <em>smoother</em> daily operations.
            </h2>
            <p className="story-lead">
              Compare standard fixed reorder schedules against proactive replenishment that adapts as
              demand shifts—balancing stockouts, transfer timing, and storage costs automatically.
            </p>

            <div className="comparison-duo">
              <div className="compare-card">
                <div className="compare-tag">Standard Reorder Rules</div>
                <div className="compare-big tabular">{formatCurrency(stdDailyCost)}</div>
                <div className="compare-sub">Average daily cost</div>
                <div style={{ marginTop: 12, fontSize: 13, color: "var(--danger)", fontWeight: 700 }} className="tabular">
                  {stdStockoutPct.toFixed(1)}% stockout rate
                </div>
              </div>
              <div className="compare-card highlight">
                <div className="compare-tag">Smart Warehouse Plan</div>
                <div className="compare-big tabular">{formatCurrency(smartDailyCost)}</div>
                <div className="compare-sub">Average daily cost</div>
                <div style={{ marginTop: 12, fontSize: 13, color: "#c9f2e1", fontWeight: 700 }} className="tabular">
                  {smartStockoutPct.toFixed(1)}% stockout rate · {fillRatePct.toFixed(1)}% fill
                </div>
              </div>
            </div>

            <div className="mini-list">
              <div className="mini-row">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <CheckCircle2 size={16} color="var(--good)" /> Suggests when to hold, restock, transfer, or rebalance
                </span>
              </div>
              <div className="mini-row">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <CheckCircle2 size={16} color="var(--good)" /> Plans backup responses during port or vendor delays
                </span>
              </div>
              <div className="mini-row">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <CheckCircle2 size={16} color="var(--good)" /> Built-in assistant to answer planning questions anytime
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Scene 05 — Quick Interactive Check */}
        <section className="chapter align-center" id="ch-try" data-chapter="4">
          <div className="story-card wide">
            <span className="eyebrow">Try It Right Now</span>
            <h2>
              Check any shelf in <em>seconds.</em>
            </h2>
            <p className="story-lead">
              Pick a warehouse, zone, current stock count, and daily demand to see an instant health check
              and recommended action—or jump straight into the full Operations Hub.
            </p>

            <div className="form-grid cols-4" style={{ marginBottom: 6 }}>
              <div className="field">
                <label htmlFor="quick-wh">Warehouse</label>
                <select id="quick-wh" value={quickWh} onChange={(e) => setQuickWh(e.target.value)}>
                  <option value="WH_01">Warehouse 1</option>
                  <option value="WH_04">Warehouse 4</option>
                  <option value="WH_06">Warehouse 6</option>
                  <option value="WH_10">Warehouse 10</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="quick-zone">Storage Zone</label>
                <select id="quick-zone" value={quickZone} onChange={(e) => setQuickZone(e.target.value)}>
                  <option value="Ambient">Ambient</option>
                  <option value="Bulk">Bulk</option>
                  <option value="Cold">Cold</option>
                  <option value="High_Value">High Value</option>
                  <option value="Frozen">Frozen</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="quick-stock">Units on Hand</label>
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

            <div className="cta-row">
              <button
                type="button"
                id="quick-predict-btn"
                className="btn btn-secondary"
                onClick={handleQuickCheck}
                disabled={quickLoading}
              >
                <Play size={15} />
                {quickLoading ? "Checking…" : "Check stock now"}
              </button>
              <Link to="/dashboard" className="btn btn-primary">
                Open Operations Hub <ArrowRight size={15} />
              </Link>
              <Link to="/dashboard?tab=chat" className="btn btn-ghost">
                Ask the Assistant →
              </Link>
            </div>

            {quickResult && quickMeta && (
              <div className="quick-result-strip fade-in">
                <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <span className={`pill ${quickMeta.pillClass}`}>{quickMeta.label}</span>
                  <span style={{ fontSize: 13.5, color: "var(--ink-secondary)" }}>
                    {formatWarehouse(quickWh)} · {formatZone(quickZone)}
                  </span>
                </div>
                <div style={{ display: "flex", gap: 20, flexWrap: "wrap", fontSize: 13.5 }}>
                  <span>
                    Shortage risk:{" "}
                    <strong className="tabular">
                      {(quickResult.stockout_early_warning.stockout_probability * 100).toFixed(0)}%
                    </strong>
                  </span>
                  <span>
                    Recommended:{" "}
                    <strong style={{ color: "var(--brand)" }}>
                      {formatAction(quickResult.rl_recommendation.recommended_action)}
                    </strong>{" "}
                    <span className="tabular" style={{ color: "var(--ink-muted)" }}>
                      ({quickResult.rl_recommendation.recommended_unit_delta >= 0 ? "+" : ""}
                      {quickResult.rl_recommendation.recommended_unit_delta.toLocaleString()} units)
                    </span>
                  </span>
                </div>
              </div>
            )}

            {quickError && (
              <div className="error-banner" style={{ marginTop: 14, marginBottom: 0 }}>
                {quickError}
              </div>
            )}
          </div>
        </section>

        <footer className="landing-footer">
          <div>
            <strong style={{ color: "var(--ink)" }}>Smart Warehouse</strong> — Inventory planning &amp; supply operations
          </div>
          <div className="landing-footer-links">
            <Link to="/dashboard">Stock Check</Link>
            <Link to="/dashboard?tab=sim">30-Day Outlook</Link>
            <Link to="/dashboard?tab=disruption">Supply Delays</Link>
            <Link to="/dashboard?tab=backorder">Shortage Watch</Link>
            <Link to="/dashboard?tab=benchmarks">Operations Report</Link>
            <Link to="/dashboard?tab=chat">Assistant</Link>
          </div>
        </footer>
      </main>
    </>
  );
}
