import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  BarChart3,
  MessageSquare,
  PackageCheck,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import { api } from "../api/client";
import { formatAction, formatWarehouse, formatZone, getStatusMeta } from "../utils/formatters";
import WarehousePredictorTab from "../components/tabs/WarehousePredictorTab";
import SimulatorTab from "../components/tabs/SimulatorTab";
import DisruptionTab from "../components/tabs/DisruptionTab";
import BackorderTab from "../components/tabs/BackorderTab";
import BenchmarksTab from "../components/tabs/BenchmarksTab";
import GeminiChatTab from "../components/tabs/GeminiChatTab";

const INITIAL_WAREHOUSE_FORM = {
  warehouse_id: "WH_04",
  storage_zone: "Ambient",
  product_category: "Electronics",
  inventory_class: "A",
  demand_pattern: "Volatile",
  order_priority: "High",
  current_stock_level: 650,
  maximum_stock_capacity: 5000,
  minimum_stock_level: 450,
  reorder_point: 800,
  reorder_quantity: 1200,
  daily_demand: 280,
  previous_day_demand: 265,
  demand_7day_avg: 260,
  demand_30day_avg: 250,
  forecasted_demand: 275,
  incoming_quantity: 120,
  outgoing_quantity: 280,
  supplier_lead_time_days: 12,
  unit_product_cost: 85,
  anomaly_score: 0.22,
  equipment_downtime_min: 6.5,
  rfid_tracking_accuracy: 98.2,
  month: 6,
  auto_derive_kpis: true,
  shelf_occupancy_pct: 13.0,
  storage_utilization_pct: 15.0,
  inventory_holding_cost: 190,
  inventory_turnover_ratio: 7.5,
  disruption_active: false,
};

const INITIAL_DISRUPTION_FORM = {
  disruption_type: "Port Congestion",
  industry: "Electronics",
  supplier_region: "Asia-Pacific",
  supplier_size: "Medium",
  supplier_tier: 1,
  disruption_severity: 3,
  production_impact_pct: 38,
  response_time_days: 5,
  has_backup_supplier: true,
};

const INITIAL_BACKORDER_FORM = {
  national_inv: 18,
  lead_time: 12,
  in_transit_qty: 0,
  min_bank: 20,
  sales_1_month: 60,
  sales_3_month: 165,
  forecast_3_month: 150,
  forecast_6_month: 300,
  pieces_past_due: 0,
  local_bo_qty: 0,
  perf_6_month_avg: 0.78,
  perf_12_month_avg: 0.82,
  deck_risk: false,
  ppap_risk: false,
  oe_constraint: false,
};

const TABS = [
  { id: "warehouse", label: "Stock Check", icon: PackageCheck },
  { id: "sim", label: "30-Day Outlook", icon: TrendingUp },
  { id: "disruption", label: "Supply Delays", icon: AlertTriangle },
  { id: "backorder", label: "Shortage Watch", icon: ShieldAlert },
  { id: "benchmarks", label: "Operations Report", icon: BarChart3 },
  { id: "chat", label: "Assistant", icon: MessageSquare },
];

export default function DashboardPage({ overview, backendOnline, onContextUpdate, latestContext, chat }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState(
    TABS.some((t) => t.id === urlTab) ? urlTab : "warehouse"
  );

  useEffect(() => {
    if (urlTab && TABS.some((t) => t.id === urlTab) && urlTab !== activeTab) {
      setActiveTab(urlTab);
    }
  }, [urlTab, activeTab]);

  const handleTabSelect = (tabId) => {
    setActiveTab(tabId);
    if (tabId === "warehouse") {
      setSearchParams({});
    } else {
      setSearchParams({ tab: tabId });
    }
  };

  const [samples, setSamples] = useState([]);
  const [selectedSampleIdx, setSelectedSampleIdx] = useState("");
  const [sampleExtras, setSampleExtras] = useState(null);

  const [whForm, setWhForm] = useState(INITIAL_WAREHOUSE_FORM);
  const [whLoading, setWhLoading] = useState(false);
  const [whError, setWhError] = useState("");
  const [whResult, setWhResult] = useState(null);

  const [simLoading, setSimLoading] = useState(false);
  const [simError, setSimError] = useState("");
  const [simResult, setSimResult] = useState(null);

  const [disForm, setDisForm] = useState(INITIAL_DISRUPTION_FORM);
  const [disLoading, setDisLoading] = useState(false);
  const [disError, setDisError] = useState("");
  const [disResult, setDisResult] = useState(null);

  const [boForm, setBoForm] = useState(INITIAL_BACKORDER_FORM);
  const [boLoading, setBoLoading] = useState(false);
  const [boError, setBoError] = useState("");
  const [boResult, setBoResult] = useState(null);

  const buildWarehousePayload = (formObj, extrasObj) => {
    const payload = {
      warehouse_id: formObj.warehouse_id,
      storage_zone: formObj.storage_zone,
      product_category: formObj.product_category,
      inventory_class: formObj.inventory_class,
      demand_pattern: formObj.demand_pattern,
      order_priority: formObj.order_priority,
      current_stock_level: Number(formObj.current_stock_level),
      maximum_stock_capacity: Number(formObj.maximum_stock_capacity),
      minimum_stock_level: Number(formObj.minimum_stock_level),
      reorder_point: Number(formObj.reorder_point),
      reorder_quantity: Number(formObj.reorder_quantity),
      daily_demand: Number(formObj.daily_demand),
      previous_day_demand: Number(formObj.previous_day_demand),
      demand_7day_avg: Number(formObj.demand_7day_avg),
      demand_30day_avg: Number(formObj.demand_30day_avg),
      forecasted_demand: Number(formObj.forecasted_demand),
      incoming_quantity: Number(formObj.incoming_quantity),
      outgoing_quantity: Number(formObj.outgoing_quantity),
      supplier_lead_time_days: Number(formObj.supplier_lead_time_days),
      unit_product_cost: Number(formObj.unit_product_cost),
      anomaly_score: Number(formObj.anomaly_score),
      equipment_downtime_min: Number(formObj.equipment_downtime_min),
      rfid_tracking_accuracy: Number(formObj.rfid_tracking_accuracy),
      month: Number(formObj.month),
      auto_derive_kpis: Boolean(formObj.auto_derive_kpis),
      disruption_active: Boolean(formObj.disruption_active),
    };
    if (extrasObj) {
      payload.product_id = extrasObj.product_id;
      payload.order_count = extrasObj.order_count;
      payload.rfid_mismatch_count = extrasObj.rfid_mismatch_count;
      payload.year = extrasObj.year;
      payload.day_of_week = extrasObj.day_of_week;
      payload.hour = extrasObj.hour;
    }
    if (!payload.auto_derive_kpis) {
      payload.shelf_occupancy_pct = Number(formObj.shelf_occupancy_pct);
      payload.storage_utilization_pct = Number(formObj.storage_utilization_pct);
      payload.inventory_holding_cost = Number(formObj.inventory_holding_cost);
      payload.inventory_turnover_ratio = Number(formObj.inventory_turnover_ratio);
      if (extrasObj) {
        payload.layout_utilization_score = extrasObj.layout_utilization_score;
        payload.smart_shelf_weight = extrasObj.smart_shelf_weight;
      }
    }
    return payload;
  };

  const runWarehousePredict = async (formOverride = whForm, extrasOverride = sampleExtras) => {
    setWhLoading(true);
    setWhError("");
    try {
      const res = await api.predictWarehouse(buildWarehousePayload(formOverride, extrasOverride));
      setWhResult(res);
    } catch (err) {
      setWhError(err.message || "We couldn't complete this stock check.");
    } finally {
      setWhLoading(false);
    }
  };

  const runSimulation = async () => {
    setSimLoading(true);
    setSimError("");
    try {
      const res = await api.simulateRlEpisode(buildWarehousePayload(whForm, sampleExtras));
      setSimResult(res);
    } catch (err) {
      setSimError(err.message || "We couldn't run the 30-day outlook right now.");
    } finally {
      setSimLoading(false);
    }
  };

  const runDisruptionPredict = async () => {
    setDisLoading(true);
    setDisError("");
    try {
      const res = await api.predictDisruption({
        disruption_type: disForm.disruption_type,
        industry: disForm.industry,
        supplier_region: disForm.supplier_region,
        supplier_size: disForm.supplier_size,
        supplier_tier: Number(disForm.supplier_tier),
        disruption_severity: Number(disForm.disruption_severity),
        production_impact_pct: Number(disForm.production_impact_pct),
        response_time_days: Number(disForm.response_time_days),
        has_backup_supplier: Boolean(disForm.has_backup_supplier),
      });
      setDisResult(res);
    } catch (err) {
      setDisError(err.message || "We couldn't compare response plans right now.");
    } finally {
      setDisLoading(false);
    }
  };

  const runBackorderPredict = async () => {
    setBoLoading(true);
    setBoError("");
    try {
      const s3 = Number(boForm.sales_3_month);
      const res = await api.predictBackorder({
        national_inv: Number(boForm.national_inv),
        lead_time: Number(boForm.lead_time),
        in_transit_qty: Number(boForm.in_transit_qty),
        min_bank: Number(boForm.min_bank),
        sales_1_month: Number(boForm.sales_1_month),
        sales_3_month: s3,
        sales_6_month: s3 * 2.0,
        sales_9_month: s3 * 3.0,
        forecast_3_month: Number(boForm.forecast_3_month),
        forecast_6_month: Number(boForm.forecast_6_month),
        forecast_9_month: Number(boForm.forecast_6_month) * 1.5,
        pieces_past_due: Number(boForm.pieces_past_due),
        local_bo_qty: Number(boForm.local_bo_qty),
        perf_6_month_avg: Number(boForm.perf_6_month_avg),
        perf_12_month_avg: Number(boForm.perf_12_month_avg),
        deck_risk: Boolean(boForm.deck_risk),
        ppap_risk: Boolean(boForm.ppap_risk),
        oe_constraint: Boolean(boForm.oe_constraint),
        potential_issue: Boolean(boForm.oe_constraint),
      });
      setBoResult(res);
    } catch (err) {
      setBoError(err.message || "We couldn't complete the shortage check right now.");
    } finally {
      setBoLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    async function bootstrap() {
      try {
        const smpRes = await api.getSampleRecords();
        if (mounted) setSamples(smpRes.samples || []);
      } catch {
        // Status pill reflects offline state
      }
      await Promise.all([runWarehousePredict(), runDisruptionPredict(), runBackorderPredict()]);
    }
    bootstrap();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectSample = async (idxStr) => {
    setSelectedSampleIdx(idxStr);
    if (idxStr === "") {
      setSampleExtras(null);
      return;
    }
    const smp = samples[Number(idxStr)];
    if (!smp) return;
    const inp = smp.inputs;
    const nextExtras = {
      product_id: inp.product_id,
      order_count: inp.order_count,
      rfid_mismatch_count: inp.rfid_mismatch_count,
      layout_utilization_score: inp.layout_utilization_score,
      smart_shelf_weight: inp.smart_shelf_weight,
      year: inp.year,
      day_of_week: inp.day_of_week,
      hour: inp.hour,
    };
    const nextForm = {
      ...whForm,
      warehouse_id: inp.warehouse_id,
      storage_zone: inp.storage_zone,
      product_category: inp.product_category,
      inventory_class: inp.inventory_class,
      demand_pattern: inp.demand_pattern,
      order_priority: inp.order_priority,
      current_stock_level: inp.current_stock_level,
      maximum_stock_capacity: inp.maximum_stock_capacity,
      minimum_stock_level: inp.minimum_stock_level,
      reorder_point: inp.reorder_point,
      reorder_quantity: inp.reorder_quantity,
      daily_demand: inp.daily_demand,
      previous_day_demand: inp.previous_day_demand,
      demand_7day_avg: inp.demand_7day_avg,
      demand_30day_avg: inp.demand_30day_avg,
      forecasted_demand: inp.forecasted_demand,
      incoming_quantity: inp.incoming_quantity,
      outgoing_quantity: inp.outgoing_quantity,
      supplier_lead_time_days: inp.supplier_lead_time_days,
      unit_product_cost: inp.unit_product_cost,
      anomaly_score: inp.anomaly_score,
      equipment_downtime_min: inp.equipment_downtime_min,
      rfid_tracking_accuracy: inp.rfid_tracking_accuracy,
      month: inp.month,
      auto_derive_kpis: Boolean(inp.auto_derive_kpis),
      shelf_occupancy_pct: inp.shelf_occupancy_pct ?? whForm.shelf_occupancy_pct,
      storage_utilization_pct: inp.storage_utilization_pct ?? whForm.storage_utilization_pct,
      inventory_holding_cost: inp.inventory_holding_cost ?? whForm.inventory_holding_cost,
      inventory_turnover_ratio: inp.inventory_turnover_ratio ?? whForm.inventory_turnover_ratio,
    };
    setSampleExtras(nextExtras);
    setWhForm(nextForm);
    await runWarehousePredict(nextForm, nextExtras);
  };

  const combinedTelemetry = useMemo(() => {
    const lines = [];
    if (whResult) {
      const stLabel = getStatusMeta(whResult.inventory_status_full?.prediction).label;
      lines.push(
        `Stock Check — ${formatWarehouse(whForm.warehouse_id)} (${formatZone(whForm.storage_zone)}): ${Number(
          whForm.current_stock_level
        ).toLocaleString()} of ${Number(whForm.maximum_stock_capacity).toLocaleString()} units on hand, ${
          whForm.daily_demand
        } daily demand. Status: ${stLabel}. Shortage risk: ${(
          whResult.stockout_early_warning.stockout_probability * 100
        ).toFixed(1)}%. Expected daily demand: ${whResult.predicted_daily_demand}. Recommended action: ${formatAction(
          whResult.rl_recommendation.recommended_action
        )} (${whResult.rl_recommendation.recommended_unit_delta} units).`
      );
    }
    if (simResult) {
      lines.push(
        `30-Day Outlook — Smart Plan cost $${simResult.dqn_rl.total_30d_cost.toLocaleString()} (${simResult.dqn_rl.stockout_days} shortage days) vs Standard Rules $${simResult.static_wms.total_30d_cost.toLocaleString()} (${simResult.static_wms.stockout_days} shortage days). Savings: ${simResult.cost_savings_pct}%.`
      );
    }
    if (disResult) {
      lines.push(
        `Supply Delays — Recommended plan: ${disResult.rl_recommended_strategy}. Fastest recovery: ${disResult.fastest_predicted_strategy} (${disResult.strategies?.[0]?.predicted_full_recovery_days} days).`
      );
    }
    if (boResult) {
      lines.push(
        `Shortage Watch — Backorder risk: ${(boResult.backorder_1_93m_probability * 100).toFixed(1)}% (${
          boResult.backorder_1_93m_alert ? "High risk" : "Low risk"
        }). Overall supply risk: ${(boResult.unified_2_01m_risk_probability * 100).toFixed(1)}% (${
          boResult.unified_2_01m_risk_alert ? "Watch closely" : "Healthy"
        }).`
      );
    }
    return lines.join("\n");
  }, [whResult, simResult, disResult, boResult, whForm]);

  useEffect(() => {
    onContextUpdate?.(combinedTelemetry);
  }, [combinedTelemetry, onContextUpdate]);

  return (
    <div className="dash-page-bg">
      <main className="dash-shell">
        <div className="dash-header">
          <div className="dash-title-row">
            <div>
              <h1>Operations Hub</h1>
              <p>
                Check shelf health, review 30-day stock trends, plan around supplier delays, and ask the
                assistant for practical guidance.
              </p>
            </div>
          </div>

          {!backendOnline && (
            <div className="notice-banner" role="status">
              <span>
                Connecting to the live warehouse service. Once ready, your latest figures will appear
                automatically.
              </span>
            </div>
          )}

          <div className="dash-tabs-scroll">
            <div className="dash-tabs" role="tablist" aria-label="Operations tools">
              {TABS.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === t.id}
                    className={`dash-tab ${activeTab === t.id ? "active" : ""}`}
                    onClick={() => handleTabSelect(t.id)}
                  >
                    <Icon size={15} strokeWidth={2.1} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div key={activeTab} className="fade-in">
          {activeTab === "warehouse" && (
            <WarehousePredictorTab
              options={overview?.options}
              samples={samples}
              selectedSampleIdx={selectedSampleIdx}
              onSelectSample={handleSelectSample}
              form={whForm}
              onFieldChange={(k, v) => setWhForm((prev) => ({ ...prev, [k]: v }))}
              onToggleChange={(k, v) => setWhForm((prev) => ({ ...prev, [k]: v }))}
              onSubmit={() => runWarehousePredict(whForm, sampleExtras)}
              loading={whLoading}
              error={whError}
              result={whResult}
            />
          )}

          {activeTab === "sim" && (
            <SimulatorTab
              onRunSimulation={runSimulation}
              loading={simLoading}
              error={simError}
              simResult={simResult}
              warehouseId={whForm.warehouse_id}
              storageZone={whForm.storage_zone}
            />
          )}

          {activeTab === "disruption" && (
            <DisruptionTab
              options={overview?.options}
              form={disForm}
              onFieldChange={(k, v) => setDisForm((prev) => ({ ...prev, [k]: v }))}
              onToggleBackup={(v) => setDisForm((prev) => ({ ...prev, has_backup_supplier: v }))}
              onSubmit={runDisruptionPredict}
              loading={disLoading}
              error={disError}
              result={disResult}
            />
          )}

          {activeTab === "backorder" && (
            <BackorderTab
              form={boForm}
              onFieldChange={(k, v) => setBoForm((prev) => ({ ...prev, [k]: v }))}
              onToggleChange={(k, v) => setBoForm((prev) => ({ ...prev, [k]: v }))}
              onSubmit={runBackorderPredict}
              loading={boLoading}
              error={boError}
              result={boResult}
            />
          )}

          {activeTab === "benchmarks" && <BenchmarksTab overview={overview} />}

          {activeTab === "chat" && (
            <GeminiChatTab chat={chat} latestContext={latestContext ?? combinedTelemetry} />
          )}
        </div>
      </main>
    </div>
  );
}
