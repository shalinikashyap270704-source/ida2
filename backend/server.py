"""FastAPI backend serving the 3D scrollable landing page, interactive AI/RL dashboard,
and typed REST endpoints backed by the trained ML, DL, and Reinforcement Learning bundles.
"""

from __future__ import annotations

import json
import os
import socket
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any, Literal
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

import uvicorn
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from inference_engine import SmartWarehouseInferenceEngine

ROOT = Path(__file__).resolve().parent.parent
FRONTEND_DIR = ROOT / "frontend"
SUPPORTED_GEMINI_MODELS = ("gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash")

engine: SmartWarehouseInferenceEngine | None = None


def _read_dotenv_vars() -> dict[str, str]:
    env_path = ROOT / ".env"
    if not env_path.exists():
        return {}
    parsed: dict[str, str] = {}
    try:
        for raw_line in env_path.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip()
            if len(v) >= 2 and ((v[0] == v[-1] == '"') or (v[0] == v[-1] == "'")):
                v = v[1:-1]
            if k:
                parsed[k] = v
    except OSError:
        return {}
    return parsed


def _resolve_gemini_config(header_key: str | None = None, requested_model: str | None = None) -> tuple[str, str, str]:
    dotenv_vars = _read_dotenv_vars()
    clean_header = (header_key or "").strip()
    env_key = os.getenv("GEMINI_API_KEY", "").strip()
    dotenv_key = dotenv_vars.get("GEMINI_API_KEY", "").strip()

    if clean_header:
        api_key, source = clean_header, "session"
    elif env_key:
        api_key, source = env_key, "env"
    elif dotenv_key:
        api_key, source = dotenv_key, "dotenv"
    else:
        api_key, source = "", "none"

    default_model = (os.getenv("GEMINI_MODEL", "").strip() or dotenv_vars.get("GEMINI_MODEL", "").strip() or "gemini-3.5-flash-lite")
    chosen_model = (requested_model or "").strip() or default_model
    if chosen_model not in SUPPORTED_GEMINI_MODELS:
        chosen_model = default_model if default_model in SUPPORTED_GEMINI_MODELS else "gemini-3.5-flash-lite"

    return api_key, source, chosen_model


@asynccontextmanager
async def lifespan(app: FastAPI):
    global engine
    engine = SmartWarehouseInferenceEngine()
    print("[API] SmartWarehouseInferenceEngine loaded (17 ML benchmarks + 3 RL modules).")
    yield
    engine = None


app = FastAPI(
    title="Smart Warehouse AI & RL Backend",
    version="2.0.0",
    description="Inventory Allocation, Stockout Early-Warning, and Disruption Recovery API",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ------------------------------------------------------------------------------
# Pydantic Schemas
# ------------------------------------------------------------------------------
class WarehousePredictRequest(BaseModel):
    warehouse_id: str = "WH_04"
    storage_zone: str = "Ambient"
    product_id: str = "SKU_0045"
    product_category: str = "Electronics"
    inventory_class: str = "A"
    demand_pattern: str = "Volatile"
    order_priority: str = "High"
    current_stock_level: float = Field(650, ge=0, le=50000)
    minimum_stock_level: float = Field(450, ge=0, le=20000)
    maximum_stock_capacity: float = Field(5000, ge=100, le=50000)
    reorder_point: float = Field(800, ge=0, le=20000)
    reorder_quantity: float = Field(1200, ge=0, le=25000)
    daily_demand: float = Field(280, ge=1, le=10000)
    previous_day_demand: float = Field(265, ge=0, le=10000)
    demand_7day_avg: float = Field(260.0, ge=0.0, le=10000.0)
    demand_30day_avg: float = Field(250.0, ge=0.0, le=10000.0)
    forecasted_demand: float = Field(275.0, ge=0.0, le=10000.0)
    incoming_quantity: int = Field(120, ge=0, le=25000)
    outgoing_quantity: int = Field(280, ge=0, le=25000)
    order_count: int = Field(28, ge=0, le=5000)
    supplier_lead_time_days: float = Field(12.0, ge=0.5, le=60.0)
    unit_product_cost: float = Field(85.0, ge=0.5, le=10000.0)
    anomaly_score: float = Field(0.22, ge=0.0, le=1.0)
    equipment_downtime_min: float = Field(6.5, ge=0.0, le=240.0)
    rfid_tracking_accuracy: float = Field(98.2, ge=0.0, le=100.0)
    rfid_mismatch_count: int = Field(1, ge=0, le=100)
    temperature_c: float = 21.0
    humidity_pct: float = Field(45.0, ge=0.0, le=100.0)
    amr_battery_level_pct: float = Field(82.0, ge=0.0, le=100.0)
    year: int = Field(2025, ge=2024, le=2026)
    month: int = Field(6, ge=1, le=12)
    day_of_week: int = Field(2, ge=0, le=6)
    hour: int = Field(10, ge=0, le=23)
    auto_derive_kpis: bool = True
    shelf_occupancy_pct: float | None = None
    storage_utilization_pct: float | None = None
    inventory_holding_cost: float | None = None
    inventory_turnover_ratio: float | None = None
    layout_utilization_score: float | None = None
    smart_shelf_weight: float | None = None
    disruption_active: bool = False
    seed: int = 123


class DisruptionPredictRequest(BaseModel):
    disruption_type: str = "Port Congestion"
    industry: str = "Electronics"
    supplier_region: str = "Asia-Pacific"
    supplier_size: str = "Medium"
    supplier_tier: int = Field(1, ge=1, le=4)
    has_backup_supplier: bool = True
    disruption_severity: int = Field(3, ge=1, le=5)
    production_impact_pct: float = Field(38.0, ge=0.0, le=100.0)
    response_time_days: int = Field(5, ge=0, le=60)


class BackorderPredictRequest(BaseModel):
    platform: str = "Full_Backorders_1_9M"
    national_inv: float = 18.0
    lead_time: float = Field(12.0, ge=0.0, le=120.0)
    in_transit_qty: float = Field(0.0, ge=0.0)
    forecast_3_month: float = Field(150.0, ge=0.0)
    forecast_6_month: float = Field(300.0, ge=0.0)
    forecast_9_month: float = Field(450.0, ge=0.0)
    sales_1_month: float = Field(60.0, ge=0.0)
    sales_3_month: float = Field(165.0, ge=0.0)
    sales_6_month: float = Field(320.0, ge=0.0)
    sales_9_month: float = Field(470.0, ge=0.0)
    min_bank: float = Field(20.0, ge=0.0)
    pieces_past_due: float = Field(0.0, ge=0.0)
    perf_6_month_avg: float = Field(0.78, ge=0.0, le=1.0)
    perf_12_month_avg: float = Field(0.82, ge=0.0, le=1.0)
    local_bo_qty: float = Field(0.0, ge=0.0)
    potential_issue: bool = False
    deck_risk: bool = False
    oe_constraint: bool = False
    ppap_risk: bool = False
    stop_auto_buy: bool = False
    rev_stop: bool = False


class ChatMessage(BaseModel):
    role: Literal["user", "model"]
    text: str = Field(min_length=1, max_length=8000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=8000)
    history: list[ChatMessage] = Field(default_factory=list, max_length=24)
    model: str | None = None
    dashboard_context: str | None = Field(default=None, max_length=6000)


def _require_engine() -> SmartWarehouseInferenceEngine:
    if engine is None:
        raise HTTPException(status_code=503, detail="Inference engine is still initializing.")
    return engine


# ------------------------------------------------------------------------------
# API Routes
# ------------------------------------------------------------------------------
@app.get("/api/health")
def health() -> dict[str, Any]:
    eng = _require_engine()
    return {
        "status": "ok",
        "loaded_ml_tasks": len(eng.ml_metrics),
        "loaded_rl_modules": 3,
        "clean_records_total": eng.overview_cache["totals"]["clean_rows"],
    }


@app.get("/api/overview")
def get_overview() -> dict[str, Any]:
    return _require_engine().overview_cache


@app.get("/api/sample-records")
def get_sample_records() -> dict[str, Any]:
    return {"samples": _require_engine().get_sample_test_records(limit_per_status=2)}


@app.post("/api/predict/warehouse")
def predict_warehouse(req: WarehousePredictRequest) -> dict[str, Any]:
    return _require_engine().predict_warehouse(req.model_dump(exclude_none=True))


@app.post("/api/predict/disruption")
def predict_disruption(req: DisruptionPredictRequest) -> dict[str, Any]:
    return _require_engine().predict_disruption_recovery(req.model_dump())


@app.post("/api/predict/backorder")
def predict_backorder(req: BackorderPredictRequest) -> dict[str, Any]:
    return _require_engine().predict_backorder_and_unified(req.model_dump())


@app.post("/api/simulate/rl-episode")
def simulate_rl_episode(req: WarehousePredictRequest) -> dict[str, Any]:
    return _require_engine().simulate_rl_episode(req.model_dump(exclude_none=True))


@app.get("/api/chat/status")
def chat_status() -> dict[str, Any]:
    api_key, source, default_model = _resolve_gemini_config()
    return {
        "configured": bool(api_key),
        "source": source,
        "default_model": default_model,
        "supported_models": list(SUPPORTED_GEMINI_MODELS),
    }


@app.post("/api/chat/verify")
def chat_verify(x_gemini_api_key: str | None = Header(default=None, alias="X-Gemini-Api-Key")) -> dict[str, Any]:
    api_key, source, default_model = _resolve_gemini_config(header_key=x_gemini_api_key)
    if not api_key:
        raise HTTPException(status_code=400, detail="No Gemini API key provided or configured.")
    req = Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{quote(default_model, safe='')}",
        headers={"x-goog-api-key": api_key},
        method="GET",
    )
    try:
        with urlopen(req, timeout=15) as resp:
            info = json.loads(resp.read().decode("utf-8"))
        return {"valid": True, "source": source, "model": info.get("name", default_model)}
    except HTTPError as exc:
        err_msg = f"Gemini key verification failed (HTTP {exc.code})."
        try:
            body = json.loads(exc.read().decode("utf-8"))
            if isinstance(body, dict) and isinstance(body.get("error"), dict) and body["error"].get("message"):
                err_msg = str(body["error"]["message"])
        except Exception:
            pass
        raise HTTPException(status_code=401 if exc.code in (400, 401, 403) else 502, detail=err_msg) from exc
    except URLError as exc:
        raise HTTPException(status_code=502, detail="Unable to reach Gemini API for verification.") from exc


@app.post("/api/chat")
def chat(
    req: ChatRequest,
    x_gemini_api_key: str | None = Header(default=None, alias="X-Gemini-Api-Key"),
) -> dict[str, str]:
    api_key, _source, model = _resolve_gemini_config(header_key=x_gemini_api_key, requested_model=req.model)
    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="Gemini API key not configured. Connect your key in the chat panel or set GEMINI_API_KEY in .env.",
        )

    sys_parts = [
        "You are Smart Warehouse AI Assistant powered by Gemini.",
        (
            "You serve two roles seamlessly: (1) help users analyze and explain results from our Smart Warehouse AI & RL "
            "platform (trained across 6,470,806 clean records on Kaggle, Hugging Face, GitHub, and UCI with strict 70/30 splits; "
            "17 ML/DL benchmarks including PPT Core Inventory Status 99.98%, Stockout Early-Warning 100%, Unified 2.01M Risk 0.9781 AUC, "
            "and 1.93M Backorders 0.9630 AUC; plus 3 RL modules: PyTorch Dueling Double-DQN achieving 84.8% cost savings, Disruption "
            "Recovery Contextual Policy Gradient saving 4.93 recovery days, and LinUCB Meta-Router 99.98%), AND (2) answer ANY general, "
            "technical, coding, analytical, or business question the user asks directly—even outside warehouse analytics."
        ),
        "Respond clearly, accurately, and concisely. Use structured bullets only when helpful.",
    ]
    if req.dashboard_context and req.dashboard_context.strip():
        sys_parts.append(f"Current Live Dashboard Telemetry Shared by User:\n{req.dashboard_context.strip()}")

    contents = [
        {"role": item.role, "parts": [{"text": item.text}]}
        for item in req.history
    ]
    contents.append({"role": "user", "parts": [{"text": req.message}]})
    payload = json.dumps({
        "systemInstruction": {
            "parts": [{"text": "\n\n".join(sys_parts)}]
        },
        "contents": contents,
        "generationConfig": {"temperature": 0.45, "maxOutputTokens": 2048},
    }).encode("utf-8")
    request = Request(
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"{quote(model, safe='')}:generateContent",
        data=payload,
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )

    try:
        with urlopen(request, timeout=35) as response:
            result = json.loads(response.read().decode("utf-8"))
    except HTTPError as exc:
        detail_msg = f"Gemini API returned HTTP {exc.code}. Check your API key and model configuration."
        try:
            err_body = json.loads(exc.read().decode("utf-8"))
            if isinstance(err_body, dict) and isinstance(err_body.get("error"), dict) and err_body["error"].get("message"):
                detail_msg = str(err_body["error"]["message"])
        except Exception:
            pass
        raise HTTPException(status_code=502, detail=detail_msg) from exc
    except URLError as exc:
        raise HTTPException(status_code=502, detail="Unable to reach the Gemini API.") from exc
    except TimeoutError as exc:
        raise HTTPException(status_code=504, detail="The Gemini API request timed out.") from exc
    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=502, detail="Gemini returned an invalid response.") from exc
    except UnicodeDecodeError as exc:
        raise HTTPException(status_code=502, detail="Gemini returned an invalid response.") from exc

    if not isinstance(result, dict):
        raise HTTPException(status_code=502, detail="Gemini returned an invalid response.")
    candidates = result.get("candidates")
    if not isinstance(candidates, list) or not candidates or not isinstance(candidates[0], dict):
        raise HTTPException(status_code=502, detail="Gemini did not return a response.")
    content = candidates[0].get("content")
    if not isinstance(content, dict):
        raise HTTPException(status_code=502, detail="Gemini did not return a response.")
    parts = content.get("parts")
    if not isinstance(parts, list):
        raise HTTPException(status_code=502, detail="Gemini did not return a response.")
    answer = "".join(
        part["text"] for part in parts
        if isinstance(part, dict) and isinstance(part.get("text"), str)
    ).strip()
    if not answer:
        raise HTTPException(status_code=502, detail="Gemini returned an empty response.")
    return {"reply": answer, "model": model}


# ------------------------------------------------------------------------------
# React Frontend Build & SPA Routes
# ------------------------------------------------------------------------------
DIST_DIR = FRONTEND_DIR / "dist"
DIST_ASSETS_DIR = DIST_DIR / "assets"
if DIST_ASSETS_DIR.exists():
    app.mount("/assets", StaticFiles(directory=str(DIST_ASSETS_DIR)), name="assets")


@app.get("/favicon.ico", include_in_schema=False)
def favicon() -> Response:
    ico = DIST_DIR / "favicon.ico"
    if ico.exists():
        return FileResponse(ico)
    return Response(status_code=204)


def _serve_react_spa() -> FileResponse:
    index_file = DIST_DIR / "index.html"
    if not index_file.exists():
        raise HTTPException(
            status_code=503,
            detail="React frontend build not found. Run `npm install && npm run build` inside `frontend/`.",
        )
    return FileResponse(index_file)


@app.get("/")
def serve_landing() -> FileResponse:
    return _serve_react_spa()


@app.get("/dashboard")
@app.get("/dashboard.html")
def serve_dashboard() -> FileResponse:
    return _serve_react_spa()


def _pick_listen_port() -> int:
    env_port = os.getenv("PORT", "").strip()
    if env_port:
        return int(env_port)
    for candidate in (8000, 8010, 8011, 8012):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            try:
                sock.bind(("127.0.0.1", candidate))
                return candidate
            except OSError:
                if candidate == 8000:
                    print("[API] Port 8000 is already occupied by another server; falling back to next free port.")
                continue
    return 8000


if __name__ == "__main__":
    listen_port = _pick_listen_port()
    print(f"[API] Smart Warehouse UI & Chatbot URL: http://127.0.0.1:{listen_port}/")
    uvicorn.run("server:app", host="127.0.0.1", port=listen_port, reload=False, app_dir=str(Path(__file__).resolve().parent))
