import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Navbar({ overview, backendOnline, statusLabel }) {
  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith("/dashboard");

  const defaultLabel = backendOnline
    ? isDashboard
      ? `API Connected • ${(overview?.totals?.clean_rows || 6470806).toLocaleString()} Clean Records`
      : `Backend Online • ${overview?.totals?.benchmarked_tasks || 17} Models`
    : "Connecting Backend...";

  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <div className="brand-mark">SW</div>
        <div className="brand-text">
          <strong>Smart Warehouse AI</strong>
          <span>
            {isDashboard
              ? "ML + Deep Learning + Deep Reinforcement Learning"
              : "Inventory Allocation & Disruption Recovery"}
          </span>
        </div>
      </Link>

      {!isDashboard ? (
        <nav className="nav-links" aria-label="Scroll Chapters">
          <a href="#ch-hero">Overview</a>
          <a href="#ch-problem">Imbalance</a>
          <a href="#ch-data">6.47M Data</a>
          <a href="#ch-ml">ML &amp; DL</a>
          <a href="#ch-rl">Deep RL</a>
          <a href="#ch-launch">Try Live</a>
          <Link to="/dashboard?tab=chat">Gemini Chat</Link>
        </nav>
      ) : (
        <nav className="nav-links" aria-label="Dashboard Navigation">
          <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <ArrowLeft size={14} /> 3D Landing Page
          </Link>
          <Link to="/dashboard" className="active">
            Interactive Dashboard
          </Link>
          <Link to="/dashboard?tab=chat">Gemini Chatbot</Link>
          <a href="/docs" target="_blank" rel="noreferrer">
            FastAPI Docs
          </a>
        </nav>
      )}

      <div className="nav-actions">
        <div className="status-pill">
          <span className={`status-dot ${backendOnline ? "" : "offline"}`} />
          <span>{statusLabel || defaultLabel}</span>
        </div>
        {!isDashboard ? (
          <Link to="/dashboard" className="btn btn-primary">
            Open Dashboard <ArrowRight size={15} />
          </Link>
        ) : (
          <Link to="/" className="btn btn-secondary">
            3D Overview
          </Link>
        )}
      </div>
    </header>
  );
}
