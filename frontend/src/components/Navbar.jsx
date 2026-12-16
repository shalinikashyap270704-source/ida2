import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, Boxes } from "lucide-react";
import { formatCompactNumber } from "../utils/formatters";

export default function Navbar({ overview, backendOnline }) {
  const { pathname, search } = useLocation();
  const isDashboard = pathname.startsWith("/dashboard");
  const isChatTab = isDashboard && search.includes("tab=chat");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const recordCount = overview?.totals?.clean_rows
    ? formatCompactNumber(overview.totals.clean_rows)
    : "6.47M";

  const statusText = backendOnline
    ? isDashboard
      ? `Live · ${recordCount} records`
      : "Live"
    : "Connecting…";

  return (
    <header className={`topbar ${scrolled ? "scrolled" : ""}`}>
      <Link to="/" className="brand">
        <div className="brand-mark" aria-hidden="true">
          <Boxes size={20} strokeWidth={2.1} />
        </div>
        <div className="brand-text">
          <strong>Smart Warehouse</strong>
          <span>Inventory &amp; Supply Operations</span>
        </div>
      </Link>

      {!isDashboard ? (
        <nav className="nav-links" aria-label="Page sections">
          <a href="#ch-hero">Overview</a>
          <a href="#ch-challenge">Challenge</a>
          <a href="#ch-zones">Zones</a>
          <a href="#ch-impact">Impact</a>
          <a href="#ch-try">Quick Check</a>
          <Link to="/dashboard?tab=chat">Assistant</Link>
        </nav>
      ) : (
        <nav className="nav-links" aria-label="Hub navigation">
          <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <ArrowLeft size={14} /> Overview
          </Link>
          <Link to="/dashboard" className={!isChatTab ? "active" : ""}>
            Operations Hub
          </Link>
          <Link to="/dashboard?tab=chat" className={isChatTab ? "active" : ""}>
            Assistant
          </Link>
        </nav>
      )}

      <div className="nav-actions">
        <div className="status-pill desktop-only" title={backendOnline ? "Connected and ready" : "Connecting to service"}>
          <span className={`status-dot ${backendOnline ? "" : "offline"}`} />
          <span>{statusText}</span>
        </div>
        {!isDashboard ? (
          <Link to="/dashboard" className="btn btn-primary btn-sm">
            Open Hub <ArrowRight size={14} />
          </Link>
        ) : (
          <Link to="/" className="btn btn-secondary btn-sm">
            Home
          </Link>
        )}
      </div>
    </header>
  );
}
