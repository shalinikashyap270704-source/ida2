import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bot, ExternalLink, KeyRound, Send, Trash2, X } from "lucide-react";

const QUICK_PROMPTS = [
  "Why did the RL agent pick this action?",
  "How do I calculate optimal safety stock?",
  "Compare our 1.93M backorder & 2.01M risk models.",
];

export default function ChatAssistant({ chat, latestContext }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [keyDraft, setKeyDraft] = useState("");
  const endRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isConnected = Boolean(chat.sessionKey || chat.serverStatus?.configured);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.messages, chat.sending, open]);

  const handleSend = async (overrideText) => {
    const raw = (overrideText ?? input).trim();
    if (!raw || chat.sending) return;
    if (!overrideText) setInput("");
    await chat.sendMessage(raw, latestContext);
  };

  const handleVerifyKey = async (e) => {
    e.preventDefault();
    const clean = keyDraft.trim();
    if (!clean) return;
    const ok = await chat.connectAndVerifyKey(clean);
    if (ok) setKeyDraft("");
  };

  return (
    <>
      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle Gemini AI Chatbot"
      >
        <Bot size={18} />
        <span>{open ? "Close Chatbot" : "Ask Gemini AI"}</span>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: isConnected ? "#34d399" : "#fbbf24",
          }}
        />
      </button>

      {open && (
        <aside className="chat-drawer" aria-label="Gemini AI Chatbot">
          <div className="chat-header">
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Bot size={18} color="#2563eb" />
              <div>
                <strong style={{ fontSize: 13.5, display: "block" }}>Gemini AI Chatbot</strong>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                  {isConnected ? `Connected • ${chat.selectedModel}` : "Connect Gemini API key below"}
                </span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {!pathname.startsWith("/dashboard") && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate("/dashboard?tab=chat");
                  }}
                  title="Open Full Chatbot Workspace"
                  style={{
                    border: "none",
                    background: "var(--accent-blue-soft)",
                    color: "var(--accent-blue)",
                    borderRadius: 8,
                    padding: "4px 8px",
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  Full View <ExternalLink size={11} />
                </button>
              )}
              <button
                type="button"
                onClick={chat.clearMessages}
                title="Clear chat"
                aria-label="Clear chat"
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "var(--text-muted)",
                }}
              >
                <Trash2 size={15} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "var(--text-secondary)",
                }}
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {!isConnected && (
            <form
              onSubmit={handleVerifyKey}
              style={{
                padding: "10px 12px",
                background: "var(--accent-amber-soft)",
                borderBottom: "1px solid var(--border-hairline)",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: 6 }}>
                <KeyRound size={13} /> Connect your Gemini API key (memory-only)
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <input
                  type="password"
                  autoComplete="off"
                  value={keyDraft}
                  onChange={(e) => setKeyDraft(e.target.value)}
                  placeholder="Paste AIza... key"
                  style={{
                    flex: 1,
                    padding: "6px 9px",
                    borderRadius: 8,
                    border: "1px solid rgba(15,23,42,0.18)",
                    fontSize: 12,
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ padding: "6px 10px", fontSize: 12 }}
                  disabled={chat.verifyingKey || !keyDraft.trim()}
                >
                  {chat.verifyingKey ? "..." : "Connect"}
                </button>
              </div>
              {chat.verifyFeedback && (
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: chat.verifyFeedback.ok ? "var(--accent-emerald)" : "var(--accent-crimson)",
                  }}
                >
                  {chat.verifyFeedback.text}
                </div>
              )}
            </form>
          )}

          <div
            style={{
              padding: "7px 14px",
              borderBottom: "1px solid var(--border-hairline)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 11.5,
              color: "var(--text-secondary)",
              background: "#ffffff",
            }}
          >
            <span>Share live dashboard context</span>
            <input
              type="checkbox"
              checked={chat.includeContext}
              onChange={(e) => chat.setIncludeContext(e.target.checked)}
            />
          </div>

          <div className="chat-messages">
            {chat.messages.map((m, idx) => (
              <div key={idx} className={`chat-bubble ${m.role}`}>
                {m.text}
              </div>
            ))}
            {chat.sending && <div className="chat-bubble model">Thinking...</div>}
            {chat.messages.length <= 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="btn btn-secondary"
                    style={{ fontSize: 11.5, padding: "7px 10px", justifyContent: "flex-start" }}
                    onClick={() => handleSend(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="chat-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={chat.sending ? "Thinking..." : "Ask any question directly..."}
              disabled={chat.sending}
            />
            <button
              type="submit"
              className="btn btn-primary"
              style={{ padding: "8px 12px" }}
              disabled={chat.sending || !input.trim()}
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
