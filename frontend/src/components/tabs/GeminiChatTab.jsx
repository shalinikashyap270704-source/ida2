import { useEffect, useRef, useState } from "react";
import { Check, Copy, KeyRound, MessageSquare, Send, Settings2, Sparkles, Trash2 } from "lucide-react";
import FormattedMessage from "../FormattedMessage";
import { formatGeminiModelLabel } from "../../utils/formatters";

const STARTER_PROMPTS = [
  "Summarize my latest stock check and what I should do next.",
  "How should I prepare for a port delay affecting an important item?",
  "Explain safety stock with a simple real-world example.",
  "How can we lower holding costs without risking empty shelves?",
];

export default function GeminiChatTab({ chat, latestContext }) {
  const [input, setInput] = useState("");
  const [keyDraft, setKeyDraft] = useState("");
  const [showSettings, setShowSettings] = useState(false);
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
      setShowSettings(false);
    }
  };

  const copyMessage = async (text, idx) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <div className="dash-grid">
      {/* Left Helper Panel */}
      <div className="panel-card">
        <div className="panel-head" style={{ marginBottom: 14 }}>
          <div>
            <h2>Warehouse Assistant</h2>
            <p className="panel-sub">Ask questions about your shelves, orders, or planning.</p>
          </div>
        </div>

        <div className={`key-status-box ${isConnected ? "connected" : "missing"}`}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontWeight: 700, fontSize: 13 }}>
              <span className={`status-dot ${isConnected ? "" : "offline"}`} />
              {isConnected ? "Ready to chat" : "Connection needed"}
            </span>
            <span className={`pill ${isConnected ? "optimal" : "overstock"}`}>
              {isConnected ? "Connected" : "Setup"}
            </span>
          </div>
          <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ink-secondary)" }}>
            {isConnected
              ? "Your assistant can answer both general questions and questions about your current shelf checks."
              : "Add your Gemini key below to start chatting."}
          </p>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 10 }}
            onClick={() => setShowSettings((v) => !v)}
          >
            <Settings2 size={13} />
            {showSettings ? "Hide settings" : isConnected ? "Connection settings" : "Add key"}
          </button>

          {(showSettings || !isConnected) && (
            <form onSubmit={handleConnectKey} style={{ marginTop: 12 }}>
              <div className="field">
                <label htmlFor="tab-gemini-key">
                  <KeyRound size={12} style={{ verticalAlign: "text-bottom", marginRight: 4 }} />
                  Gemini Key
                </label>
                <input
                  id="tab-gemini-key"
                  type="password"
                  autoComplete="off"
                  value={keyDraft}
                  onChange={(e) => setKeyDraft(e.target.value)}
                  placeholder="Paste your key to override"
                />
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  disabled={chat.verifyingKey || !keyDraft.trim()}
                >
                  {chat.verifyingKey ? "Verifying…" : "Verify & Save"}
                </button>
                {chat.sessionKey && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ color: "var(--danger)" }}
                    onClick={chat.clearSessionKey}
                  >
                    Reset
                  </button>
                )}
              </div>
              {chat.verifyFeedback && (
                <div
                  style={{
                    marginTop: 7,
                    fontSize: 12,
                    fontWeight: 600,
                    color: chat.verifyFeedback.ok ? "var(--good)" : "var(--danger)",
                  }}
                >
                  {chat.verifyFeedback.text}
                </div>
              )}
            </form>
          )}
        </div>

        <div className="field" style={{ marginTop: 16 }}>
          <label htmlFor="chat-model-select">Response Style</label>
          <select
            id="chat-model-select"
            value={chat.selectedModel}
            onChange={(e) => chat.setSelectedModel(e.target.value)}
          >
            {(chat.serverStatus?.supported_models || ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash"]).map(
              (m) => (
                <option key={m} value={m}>
                  {formatGeminiModelLabel(m)}
                </option>
              )
            )}
          </select>
        </div>

        <label className="toggle-row" style={{ marginTop: 12 }}>
          <span>
            Share my latest checks
            <small>Lets the assistant reference your current numbers</small>
          </span>
          <input
            type="checkbox"
            className="switch-input"
            checked={chat.includeContext}
            onChange={(e) => chat.setIncludeContext(e.target.checked)}
          />
        </label>

        <div style={{ marginTop: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 700, color: "var(--ink-secondary)", marginBottom: 8 }}>
            <Sparkles size={14} color="var(--brand)" /> Suggested questions
          </div>
          <div className="mini-list" style={{ marginTop: 0 }}>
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
      </div>

      {/* Right Chat Workspace */}
      <div className="panel-card chat-workspace-card">
        <div className="chat-workspace-header">
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <div className="brand-mark" style={{ width: 36, height: 36 }}>
              <MessageSquare size={17} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: 15.5 }}>Smart Warehouse Assistant</h3>
              <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                Ask anything about stock, lead times, replenishment, or daily planning
              </span>
            </div>
          </div>

          <button type="button" className="btn btn-secondary btn-sm" onClick={chat.clearMessages}>
            <Trash2 size={13} /> New chat
          </button>
        </div>

        <div className="chat-workspace-messages">
          {chat.messages.map((m, idx) => (
            <div key={idx} className={`chat-bubble-row ${m.role}`}>
              <div className={`chat-bubble ${m.role} ${m.isSystemError ? "error" : ""}`}>
                {m.role === "model" ? <FormattedMessage text={m.text} /> : m.text}
              </div>
              {m.role === "model" && !m.isSystemError && (
                <button
                  type="button"
                  className="chat-copy-btn"
                  onClick={() => copyMessage(m.text, idx)}
                  title="Copy reply"
                  aria-label="Copy reply"
                >
                  {copiedIdx === idx ? <Check size={13} color="#16794f" /> : <Copy size={13} />}
                </button>
              )}
            </div>
          ))}
          {chat.sending && (
            <div className="chat-bubble-row model">
              <div className="chat-bubble model">
                <div className="typing-dots" aria-label="Replying">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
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
            placeholder="Write a question… (Press Enter to send, Shift + Enter for a new line)"
            disabled={chat.sending}
          />
          <button type="submit" className="btn btn-primary" disabled={chat.sending || !input.trim()}>
            <Send size={15} />
            <span>{chat.sending ? "Sending…" : "Send"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
