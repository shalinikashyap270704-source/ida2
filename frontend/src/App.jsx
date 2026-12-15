import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ChatAssistant from "./components/ChatAssistant";
import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";
import { api } from "./api/client";

const INITIAL_MESSAGES = [
  {
    role: "model",
    text: "Hello! I am your Gemini AI Assistant. Ask me any question directly — whether about your warehouse ML/RL predictions, supply-chain strategy, coding, math, or any general topic.",
  },
];

export default function App() {
  const [overview, setOverview] = useState(null);
  const [backendOnline, setBackendOnline] = useState(false);
  const [latestContext, setLatestContext] = useState("");

  const [serverChatStatus, setServerChatStatus] = useState({
    configured: false,
    source: "none",
    default_model: "gemini-2.5-flash",
    supported_models: ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash"],
  });
  const [sessionKey, setSessionKey] = useState("");
  const [selectedModel, setSelectedModel] = useState("gemini-2.5-flash");
  const [includeContext, setIncludeContext] = useState(true);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [sending, setSending] = useState(false);
  const [verifyingKey, setVerifyingKey] = useState(false);
  const [verifyFeedback, setVerifyFeedback] = useState(null);

  useEffect(() => {
    let active = true;
    const bootstrap = async () => {
      try {
        const [ov, chatStat] = await Promise.all([
          api.getOverview(),
          api.getChatStatus().catch(() => null),
        ]);
        if (active) {
          setOverview(ov);
          setBackendOnline(true);
          if (chatStat) {
            setServerChatStatus(chatStat);
            if (chatStat.default_model) setSelectedModel(chatStat.default_model);
          }
        }
      } catch {
        if (active) setBackendOnline(false);
      }
    };
    bootstrap();
    return () => {
      active = false;
    };
  }, []);

  const connectAndVerifyKey = useCallback(async (candidateKey) => {
    setVerifyingKey(true);
    setVerifyFeedback(null);
    try {
      const res = await api.verifyGeminiKey(candidateKey);
      if (res.valid) {
        setSessionKey(candidateKey);
        setVerifyFeedback({ ok: true, text: `Verified & connected (${res.model})` });
        return true;
      }
      setVerifyFeedback({ ok: false, text: "Key verification returned invalid status." });
      return false;
    } catch (err) {
      setVerifyFeedback({ ok: false, text: err.message || "Key verification failed." });
      return false;
    } finally {
      setVerifyingKey(false);
    }
  }, []);

  const clearSessionKey = useCallback(() => {
    setSessionKey("");
    setVerifyFeedback(null);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages(INITIAL_MESSAGES);
  }, []);

  const sendMessage = useCallback(
    async (text, liveContext) => {
      const clean = (text || "").trim();
      if (!clean || sending) return;

      const historyPayload = messages
        .slice(1)
        .filter((m) => !m.isSystemError)
        .slice(-16)
        .map((m) => ({ role: m.role, text: m.text }));

      setMessages((prev) => [...prev, { role: "user", text: clean }]);
      setSending(true);
      try {
        const res = await api.chatAssistant({
          message: clean,
          history: historyPayload,
          model: selectedModel,
          dashboardContext: includeContext ? liveContext : undefined,
          apiKey: sessionKey || undefined,
        });
        setMessages((prev) => [...prev, { role: "model", text: res.reply }]);
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            isSystemError: true,
            text:
              err.status === 503
                ? "Gemini API key is not configured yet. Connect your Gemini API key above (or set GEMINI_API_KEY in .env) to start asking questions."
                : `Gemini request error: ${err.message}`,
          },
        ]);
      } finally {
        setSending(false);
      }
    },
    [includeContext, messages, selectedModel, sending, sessionKey]
  );

  const chat = {
    messages,
    sending,
    sessionKey,
    selectedModel,
    setSelectedModel,
    includeContext,
    setIncludeContext,
    serverStatus: serverChatStatus,
    verifyingKey,
    verifyFeedback,
    connectAndVerifyKey,
    clearSessionKey,
    clearMessages,
    sendMessage,
  };

  return (
    <BrowserRouter>
      <Navbar overview={overview} backendOnline={backendOnline} />
      <Routes>
        <Route path="/" element={<LandingPage overview={overview} />} />
        <Route
          path="/dashboard"
          element={
            <DashboardPage
              overview={overview}
              onContextUpdate={setLatestContext}
              latestContext={latestContext}
              chat={chat}
            />
          }
        />
        <Route path="/dashboard.html" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ChatAssistant chat={chat} latestContext={latestContext} />
    </BrowserRouter>
  );
}
