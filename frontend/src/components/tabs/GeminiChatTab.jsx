import { useEffect, useRef, useState } from "react";
import { Bot, Check, Copy, KeyRound, Send, Sparkles, Trash2 } from "lucide-react";

const STARTER_PROMPTS = [
  "Explain my current Tab 1 warehouse prediction and Double-DQN RL action.",
  "How should I interpret backorder risk vs unified warehouse risk?",
  "How do I balance minimizing stockouts while keeping holding costs low?",
  "Give me a clean EOQ + safety stock formula with a worked numerical example.",
];

export default function GeminiChatTab({ chat, latestContext }) {
  const [input, setInput] = useState("");
  const [keyDraft, setKeyDraft] = useState("");
  const [showKeyForm, setShowKeyForm] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const endRef = useRef(null);

  const isConnected = Boolean(chat.sessionKey || chat.serverStatus?.configured);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.messages, chat.sending]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || chat.sending) return;
    setInput("");
    await chat.sendMessage(text, latestContext);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleConnectKey = async (e) => {
    e.preventDefault();
    const clean = keyDraft.trim();
    if (!clean) return;
    const ok = await chat.connectAndVerifyKey(clean);
    if (ok) {
      setKeyDraft("");
      setShowKeyForm(false);
    }
  };

  const copyMessage = async (text, idx) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <div className="dash-grid">
      {/* Left Configuration & Context Panel */}
      <div className="panel-card">
        <h3>Gemini AI Chatbot Settings</h3>

        <div className={`key-status-box ${isConnected ? "connected" : "missing"}`}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontWeight: 700, fontSize: 13 }}>
              <KeyRound size={15} />
              {chat.sessionKey
                ? "Gemini Connected (Session Key)"
                : chat.serverStatus?.configured
                  ? `Gemini Connected (${chat.serverStatus.source === "dotenv" ? ".env File" : "Server Env"})`
                  : "Gemini API Key Needed"}
            </span>
            <span className={`pill ${isConnected ? "optimal" : "overstock"}`}>
              {isConnected ? "Ready" : "Setup"}
            </span>
          </div>
          <p style={{ margin: "6px 0 0", fontSize: 12, color: "var(--text-secondary)" }}>
            {isConnected
              ? "Ask any general question or analyze live dashboard outputs directly."
              : "Connect your Gemini API key below (stays in browser memory only) or set GEMINI_API_KEY in .env."}
          </p>

          <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: "6px 12px", fontSize: 12 }}
              onClick={() => setShowKeyForm((v) => !v)}
            >
              {showKeyForm ? "Hide Key Input" : isConnected ? "Use Different Key" : "Connect Gemini API Key"}
            </button>
            {chat.sessionKey && (
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: "6px 12px", fontSize: 12, color: "var(--accent-crimson)" }}
                onClick={chat.clearSessionKey}
              >
                Disconnect Session Key
              </button>
            )}
          </div>

          {(showKeyForm || !isConnected) && (
            <form onSubmit={handleConnectKey} style={{ marginTop: 10 }}>
              <div className="field">
                <label htmlFor="tab-gemini-key">Gemini API Key (AIza...)</label>
                <input
                  id="tab-gemini-key"
                  type="password"
                  autoComplete="off"
                  value={keyDraft}
                  onChange={(e) => setKeyDraft(e.target.value)}
                  placeholder="Paste your Gemini API key..."
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%", marginTop: 8, padding: "8px 14px", fontSize: 12.5 }}
                disabled={chat.verifyingKey || !keyDraft.trim()}
              >
                {chat.verifyingKey ? "Verifying with Gemini..." : "Verify & Connect Key"}
              </button>
              {chat.verifyFeedback && (
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 12,
                    fontWeight: 600,
                    color: chat.verifyFeedback.ok ? "var(--accent-emerald)" : "var(--accent-crimson)",
                  }}
                >
                  {chat.verifyFeedback.text}
                </div>
              )}
            </form>
          )}
        </div>

        <div className="field" style={{ marginTop: 14 }}>
          <label htmlFor="chat-model-select">Gemini Model</label>
          <select
            id="chat-model-select"
            value={chat.selectedModel}
            onChange={(e) => chat.setSelectedModel(e.target.value)}
          >
            {(chat.serverStatus?.supported_models || ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash"]).map(
              (m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              )
            )}
          </select>
        </div>

        <div className="toggle-row">
          <span>Attach Live ML &amp; RL Dashboard Outputs</span>
          <input
            type="checkbox"
            checked={chat.includeContext}
            onChange={(e) => chat.setIncludeContext(e.target.checked)}
          />
        </div>

        {chat.includeContext && (
          <div
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              background: "var(--bg-page)",
              border: "1px solid var(--border-hairline)",
              fontSize: 11.5,
              color: "var(--text-secondary)",
              fontFamily: "var(--font-mono)",
              whiteSpace: "pre-wrap",
              marginBottom: 14,
            }}
          >
            {latestContext || "Run any prediction on Tabs 1–4 to stream live numbers into Gemini."}
          </div>
        )}

        <h3 style={{ fontSize: 14, marginTop: 14, marginBottom: 8 }}>
          <Sparkles size={14} style={{ verticalAlign: "text-bottom", marginRight: 5 }} />
          Quick Prompts (General &amp; Analytics)
        </h3>
        <div className="mini-list">
          {STARTER_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              className="chat-quick-chip"
              disabled={chat.sending}
              onClick={() => chat.sendMessage(q, latestContext)}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Right Interactive Conversation Workspace */}
      <div className="panel-card chat-workspace-card">
        <div className="chat-workspace-header">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="brand-mark" style={{ width: 34, height: 34 }}>
              <Bot size={18} />
            </div>
            <div>
              <h3 style={{ margin: 0 }}>Ask Smart Warehouse Gemini Chatbot Directly</h3>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                Model: <strong>{chat.selectedModel}</strong> • Multi-turn Q&amp;A across any topic or live ML/RL results
              </span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: "7px 12px", fontSize: 12.5 }}
            onClick={chat.clearMessages}
          >
            <Trash2 size={14} /> Clear Chat
          </button>
        </div>

        <div className="chat-workspace-messages">
          {chat.messages.map((m, idx) => (
            <div key={idx} className={`chat-bubble-row ${m.role}`}>
              <div className={`chat-bubble ${m.role}`} style={{ maxWidth: "82%" }}>
                {m.text}
              </div>
              {m.role === "model" && (
                <button
                  type="button"
                  className="chat-copy-btn"
                  onClick={() => copyMessage(m.text, idx)}
                  title="Copy response"
                  aria-label="Copy response"
                >
                  {copiedIdx === idx ? <Check size={13} color="#059669" /> : <Copy size={13} />}
                </button>
              )}
            </div>
          ))}
          {chat.sending && (
            <div className="chat-bubble-row model">
              <div className="chat-bubble model">Thinking with {chat.selectedModel}...</div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form className="chat-workspace-composer" onSubmit={handleSubmit}>
          <textarea
            className="chat-textarea"
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask any question directly — warehouse optimization, ML/RL scores, supply chain strategy, math, or code (Enter to send, Shift+Enter for new line)..."
            disabled={chat.sending}
          />
          <button type="submit" className="btn btn-primary" disabled={chat.sending || !input.trim()}>
            <Send size={15} />
            {chat.sending ? "Sending..." : "Ask Gemini"}
          </button>
        </form>
      </div>
    </div>
  );
}
