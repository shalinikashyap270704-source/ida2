import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ExternalLink, KeyRound, MessageSquare, Send, Trash2, X } from "lucide-react";
import FormattedMessage from "./FormattedMessage";

const QUICK_PROMPTS = [
  "What should I do about my latest stock check?",
  "How do I calculate safety stock simply?",
  "Tips for avoiding sudden shortages",
];

export default function ChatAssistant({ chat, latestContext }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [keyDraft, setKeyDraft] = useState("");
  const endRef = useRef(null);
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const onChatTab = pathname.startsWith("/dashboard") && search.includes("tab=chat");
  const isConnected = Boolean(chat.sessionKey || chat.serverStatus?.configured);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.messages, chat.sending, open]);

  if (onChatTab) return null;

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
        aria-label={open ? "Close assistant" : "Open assistant"}
      >
        {open ? <X size={17} /> : <MessageSquare size={17} />}
        <span>{open ? "Close" : "Ask Assistant"}</span>
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: isConnected ? "#5be0a4" : "#f2c36b",
          }}
        />
      </button>

      {open && (
        <aside className="chat-drawer" aria-label="Warehouse assistant">
          <div className="chat-header">
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <div className="brand-mark" style={{ width: 32, height: 32, borderRadius: 9 }}>
                <MessageSquare size={15} />
              </div>
              <div>
                <strong style={{ fontSize: 13.5, display: "block", lineHeight: 1.2 }}>Warehouse Assistant</strong>
                <span style={{ fontSize: 11.5, color: "var(--ink-muted)" }}>
                  {isConnected ? "Ready to help" : "Add key to connect"}
                </span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ padding: "5px 9px", fontSize: 11 }}
                onClick={() => {
                  setOpen(false);
                  navigate("/dashboard?tab=chat");
                }}
                title="Expand to full view"
              >
                Expand <ExternalLink size={11} />
              </button>
              <button type="button" className="icon-btn" onClick={chat.clearMessages} title="New chat" aria-label="New chat">
                <Trash2 size={14} />
              </button>
              <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close">
                <X size={16} />
              </button>
            </div>
          </div>

          {!isConnected && (
            <form
              onSubmit={handleVerifyKey}
              style={{
                padding: "10px 13px",
                background: "var(--warn-soft)",
                borderBottom: "1px solid var(--line)",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ink)", display: "flex", alignItems: "center", gap: 6 }}>
                <KeyRound size={12} /> Add your Gemini key to start
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <input
                  type="password"
                  autoComplete="off"
                  value={keyDraft}
                  onChange={(e) => setKeyDraft(e.target.value)}
                  placeholder="Paste key…"
                  style={{
                    flex: 1,
                    padding: "6px 9px",
                    borderRadius: 8,
                    border: "1px solid var(--line-strong)",
                    fontSize: 12,
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  disabled={chat.verifyingKey || !keyDraft.trim()}
                >
                  {chat.verifyingKey ? "…" : "Save"}
                </button>
              </div>
              {chat.verifyFeedback && (
                <div style={{ fontSize: 11, fontWeight: 600, color: chat.verifyFeedback.ok ? "var(--good)" : "var(--danger)" }}>
                  {chat.verifyFeedback.text}
                </div>
              )}
            </form>
          )}

          <label
            style={{
              padding: "8px 14px",
              borderBottom: "1px solid var(--line)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 12,
              color: "var(--ink-secondary)",
              background: "var(--bg-white)",
              cursor: "pointer",
            }}
          >
            <span>Include my latest stock checks</span>
            <input
              type="checkbox"
              className="switch-input"
              checked={chat.includeContext}
              onChange={(e) => chat.setIncludeContext(e.target.checked)}
              style={{ transform: "scale(0.84)", transformOrigin: "right center" }}
            />
          </label>

          <div className="chat-messages">
            {chat.messages.map((m, idx) => (
              <div key={idx} className={`chat-bubble ${m.role} ${m.isSystemError ? "error" : ""}`}>
                {m.role === "model" ? <FormattedMessage text={m.text} /> : m.text}
              </div>
            ))}
            {chat.sending && (
              <div className="chat-bubble model">
                <div className="typing-dots" aria-label="Replying">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            {chat.messages.length <= 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="chat-quick-chip"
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
              placeholder={chat.sending ? "Replying…" : "Ask a question…"}
              disabled={chat.sending}
            />
            <button
              type="submit"
              className="btn btn-primary btn-sm"
              style={{ padding: "8px 12px" }}
              disabled={chat.sending || !input.trim()}
              aria-label="Send message"
            >
              <Send size={14} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
