async function request(path, options = {}) {
  const res = await fetch(path, options);
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (typeof data?.detail === "string") {
        message = data.detail;
      } else if (Array.isArray(data?.detail)) {
        message = data.detail
          .map((d) => `${d.loc?.slice(1).join(".") || "input"}: ${d.msg}`)
          .join("; ");
      }
    } catch {
      const txt = await res.text();
      if (txt) message = txt;
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export const api = {
  getOverview: () => request("/api/overview"),
  getSampleRecords: () => request("/api/sample-records"),
  predictWarehouse: (payload) =>
    request("/api/predict/warehouse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  simulateRlEpisode: (payload) =>
    request("/api/simulate/rl-episode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  predictDisruption: (payload) =>
    request("/api/predict/disruption", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  predictBackorder: (payload) =>
    request("/api/predict/backorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  getChatStatus: () => request("/api/chat/status"),
  verifyGeminiKey: (apiKey) =>
    request("/api/chat/verify", {
      method: "POST",
      headers: apiKey ? { "X-Gemini-Api-Key": apiKey } : {},
    }),
  chatAssistant: ({ message, history, model, dashboardContext, apiKey }) => {
    const headers = { "Content-Type": "application/json" };
    if (apiKey) headers["X-Gemini-Api-Key"] = apiKey;
    return request("/api/chat", {
      method: "POST",
      headers,
      body: JSON.stringify({
        message,
        history,
        model: model || undefined,
        dashboard_context: dashboardContext || undefined,
      }),
    });
  },
};
