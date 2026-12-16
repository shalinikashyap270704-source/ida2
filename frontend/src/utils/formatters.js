export const STATUS_META = {
  Optimal: {
    label: "Healthy Stock",
    shortLabel: "Healthy",
    tone: "good",
    pillClass: "optimal",
    hex: 0x16794f,
    cssColor: "#16794f",
  },
  Understock: {
    label: "Running Low",
    shortLabel: "Low Stock",
    tone: "danger",
    pillClass: "understock",
    hex: 0xb83b2e,
    cssColor: "#b83b2e",
  },
  Overstock: {
    label: "Overstocked",
    shortLabel: "Overstock",
    tone: "warn",
    pillClass: "overstock",
    hex: 0xb77416,
    cssColor: "#b77416",
  },
};

export function getStatusMeta(raw) {
  return (
    STATUS_META[raw] || {
      label: raw || "Checking",
      shortLabel: raw || "—",
      tone: "brand",
      pillClass: "neutral",
      hex: 0x14534b,
      cssColor: "#14534b",
    }
  );
}

const ACTION_META = {
  Hold_Monitor: {
    label: "Hold & Monitor",
    note: "Current stock is well-paced for expected demand.",
  },
  Standard_Replenish: {
    label: "Standard Restock",
    note: "Schedule a routine replenishment order with your primary supplier.",
  },
  Proactive_Buffer_Build: {
    label: "Build Safety Buffer",
    note: "Order extra cushion ahead of volatile demand or delays.",
  },
  Expedited_CrossWH_Transfer: {
    label: "Urgent Transfer",
    note: "Shift inventory from another warehouse to cover immediate need.",
  },
  Clearance_Rebalance: {
    label: "Rebalance Excess",
    note: "Move surplus stock outward or slow incoming replenishment.",
  },
};

export function formatAction(raw) {
  if (!raw) return "—";
  if (ACTION_META[raw]) return ACTION_META[raw].label;
  return String(raw).replace(/_/g, " ");
}

export function getActionNote(raw) {
  return ACTION_META[raw]?.note || "Balanced option based on current stock and demand.";
}

export function formatZone(raw) {
  if (!raw) return "—";
  return String(raw).replace(/_/g, " ");
}

export function formatWarehouse(raw) {
  if (!raw) return "—";
  return String(raw).replace(/^WH_0?/, "Warehouse ");
}

export function formatSampleLabel(sample, idx) {
  const wh = formatWarehouse(sample?.inputs?.warehouse_id);
  const zone = formatZone(sample?.inputs?.storage_zone);
  const status = getStatusMeta(sample?.actual_inventory_status).shortLabel;
  const stockoutTag = sample?.actual_stockout_event === 1 ? " · Shortage" : "";
  return `Example ${idx + 1}: ${wh} (${zone}) — ${status}${stockoutTag}`;
}

export function formatDriverLabel(feature) {
  const map = {
    shelf_occupancy_pct: "Shelf Space Used",
    stock_to_reorder_ratio: "Stock vs Reorder Level",
    days_of_supply: "Days of Stock Left",
    lead_time_coverage: "Lead-Time Coverage",
    anomaly_score: "Disruption Alert Level",
  };
  return map[feature] || String(feature || "").replace(/_/g, " ");
}

export function buildPlainStatusSummary(result, form) {
  if (!result) return "";
  const status = result.inventory_status_full?.prediction;
  const daysLeft = result.engineered_snapshot?.days_of_supply;
  const action = formatAction(result.rl_recommendation?.recommended_action);
  const delta = result.rl_recommendation?.recommended_unit_delta ?? 0;
  const stockPct = result.engineered_snapshot?.stock_to_max_pct ?? 0;
  const riskPct = (result.stockout_early_warning?.stockout_probability ?? 0) * 100;

  if (status === "Understock") {
    return `${formatWarehouse(form.warehouse_id)} (${formatZone(form.storage_zone)}) has about ${daysLeft} days of stock left with a ${riskPct.toFixed(0)}% shortage risk. Best next step: ${action} (${delta > 0 ? `+${delta.toLocaleString()}` : delta.toLocaleString()} units).`;
  }
  if (status === "Overstock") {
    return `Shelves are ${stockPct}% full—higher than needed for current demand. Best next step: ${action}${delta < 0 ? ` (${delta.toLocaleString()} units)` : ""} to free up space and reduce holding costs.`;
  }
  return `Inventory is in a comfortable range with roughly ${daysLeft} days of supply on hand and low shortage risk. Suggested plan: ${action}.`;
}

export function formatGeminiModelLabel(id) {
  const map = {
    "gemini-3.5-flash-lite": "Fast & balanced (Default)",
    "gemini-3.1-flash-lite": "Lightweight & quick",
    "gemini-3.5-flash": "Deeper analysis",
  };
  return map[id] || id;
}

export function formatCurrency(num) {
  const n = Number(num);
  if (Number.isNaN(n)) return "—";
  return `$${Math.round(n).toLocaleString()}`;
}

export function formatCompactNumber(num) {
  const n = Number(num);
  if (Number.isNaN(n)) return "—";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return n.toLocaleString();
}
