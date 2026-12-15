# Smart Warehouse: Inventory Allocation & Disruption Recovery (ML + Deep RL)

End-to-end data science, machine learning, deep learning, and reinforcement learning solution implementing and scaling **Smart Warehouse: Inventory Allocation & Disruption Recovery** across **6.47 million+ cleaned multi-platform records**.

---

## 1. Folder Structure

- [`raw data/`](./raw%20data/) — Unmodified public datasets downloaded across **Kaggle**, **Hugging Face**, **GitHub**, and the **UCI Machine Learning Repository** (including the exact PPT dataset [`intelligent_warehouse_inventory_dataset.csv`](./raw%20data/intelligent_warehouse_inventory_dataset.csv), `15,000 × 54`).
- [`clean data/`](./clean%20data/) — **18 cleaned, audited, zero-null datasets (`6,470,806` active clean rows)** alongside [`cleaning_report.txt`](./clean%20data/cleaning_report.txt) and [`cleaning_and_split_manifest.json`](./clean%20data/cleaning_and_split_manifest.json):
  - [`clean data/train_70/`](./clean%20data/train_70/) — Exact **70% training partitions** (`4,529,562` rows across 18 datasets + [`fused_warehouse_train_70.csv`](./clean%20data/train_70/fused_warehouse_train_70.csv) `10,500 × 123` + [`unified_mega_warehouse_risk_train_70.csv`](./clean%20data/train_70/unified_mega_warehouse_risk_train_70.csv) `1,404,899 × 14`).
  - [`clean data/test_30/`](./clean%20data/test_30/) — Exact **30% held-out testing partitions** (`1,941,244` rows across 18 datasets + [`fused_warehouse_test_30.csv`](./clean%20data/test_30/fused_warehouse_test_30.csv) `4,500 × 123` + [`unified_mega_warehouse_risk_test_30.csv`](./clean%20data/test_30/unified_mega_warehouse_risk_test_30.csv) `602,101 × 14`).
  - [`clean data/archived_excluded/`](./clean%20data/archived_excluded/) — Redundant mirrors, superseded small subsets, random/constant synthetic tables (`200k` uniform noise, etc.), and out-of-scope logs cleanly isolated from training.
- [`models/`](./models/) — Saved ML/DL ensembles ([`ppt_core_ml_bundle.joblib`](./models/ppt_core_ml_bundle.joblib), [`cross_platform_ml_bundle.joblib`](./models/cross_platform_ml_bundle.joblib), [`disruption_days_serving.joblib`](./models/disruption_days_serving.joblib), [`mega_scale_ml_bundle.joblib`](./models/mega_scale_ml_bundle.joblib)), RL policy checkpoints ([`rl_policies_bundle.joblib`](./models/rl_policies_bundle.joblib)), and JSON reports ([`ml_benchmark_metrics.json`](./models/ml_benchmark_metrics.json), [`scaling_curve_1_93m.json`](./models/scaling_curve_1_93m.json), [`rl_metrics.json`](./models/rl_metrics.json), [`verification_report.json`](./models/verification_report.json)).
- [`backend/`](./backend/) — FastAPI backend ([`server.py`](./backend/server.py)) and ML/DL/RL feature-engineering inference engine ([`inference_engine.py`](./backend/inference_engine.py)).
- [`frontend/`](./frontend/) — Vite + React 18 SPA ([`package.json`](./frontend/package.json), [`vite.config.js`](./frontend/vite.config.js), [`src/App.jsx`](./frontend/src/App.jsx)) with a light-theme Three.js 3D scrollable landing page ([`src/pages/LandingPage.jsx`](./frontend/src/pages/LandingPage.jsx), [`src/components/WarehouseTwin3D.jsx`](./frontend/src/components/WarehouseTwin3D.jsx)), connected 5-tab AI/RL workbench ([`src/pages/DashboardPage.jsx`](./frontend/src/pages/DashboardPage.jsx), [`src/components/MiniZoneTwin3D.jsx`](./frontend/src/components/MiniZoneTwin3D.jsx)), and Gemini chat assistant ([`src/components/ChatAssistant.jsx`](./frontend/src/components/ChatAssistant.jsx)).
- [`scripts/`](./scripts/) — Reproducible end-to-end pipeline (`01` through `08`, plus `05b`), including the interactive Streamlit dashboard (`08_app_streamlit_dashboard.py`).

---

## 2. Multi-Platform Public Data Sources (`clean data/`: 6,470,806 Active Rows)

| Dataset | Platform | Clean Rows | Train (70%) | Test (30%) | Role |
|---|---|---:|---:|---:|---|
| `ppt_warehouse_inventory` | Kaggle (`colabsss`) | 15,000 | 10,500 | 4,500 | **PPT Core** (`inventory_status`, `stockout_event`, `daily_demand`, RL MDP) |
| `full_product_backorders_1_9m` | GitHub / Kaggle Archive | 1,929,935 | 1,350,954 | 578,981 | Full-scale SKU backorder/stockout prediction |
| `kaggle_warehouse_demand_1m` | Kaggle (`felixzhao`) | 1,037,336 | 726,135 | 311,201 | 4 central warehouses (`Whse_J/A/S/C`) SKU demand |
| `uci_online_retail_ii` | UCI ML Repo (`ID 502`) | 1,033,031 | 723,122 | 309,909 | Deduplicated warehouse SKU invoice transactions |
| `kaggle_rossmann_demand_1m` | Kaggle (`pratyushakar`) | 1,017,209 | 712,046 | 305,163 | Multi-store daily demand forecasting |
| `kaggle_walmart_demand_421k` | Kaggle (`aslanahmedov`) | 421,570 | 295,099 | 126,471 | Store × Dept weekly demand + macro features |
| `hf_vynfi_sc_events` | Hugging Face (`VynFi`) | 320,459 | 224,321 | 96,138 | Supply-chain OCEL process anomaly detection |
| `kaggle_dataco_supply_chain` | Kaggle (`shashwatwork`) | 180,519 | 126,363 | 54,156 | Pre-dispatch late delivery risk |
| `hf_logistics_wh_dispatch` | Hugging Face | 160,000 | 112,000 | 48,000 | Warehouse inbound/outbound/adjustment log |
| `sc_disruption_recovery` | Kaggle + HF | 100,000 | 70,000 | 30,000 | Disruption recovery days & RL Contextual Bandit |
| `kaggle_retail_inventory_forecast` | Kaggle (`anirudhchauhan`) | 73,100 | 51,170 | 21,930 | Chronological 70/30 store-SKU demand |
| `gh_warehouse_stocks` | GitHub | 57,623 | 40,336 | 17,287 | Palletized rack & bin stock records |
| `kaggle_dynamic_logistics` | Kaggle (`datasetengineer`) | 32,065 | 22,445 | 9,620 | Hourly logistics & warehouse disruption risk |
| `kaggle_global_route_disruptions` | Kaggle (`kuldeepjangra`) | 31,300 | 21,910 | 9,390 | 5-table relational trade route & geopolitical risk |
| `hf_warehouse_3tier_inventory` | Hugging Face | 30,000 | 21,000 | 9,000 | Multi-tier warehouse stockouts |
| `gh_optimum_supply_chain` | GitHub | 25,000 | 17,500 | 7,500 | Warehouse capacity & tonnage allocation |
| `gh_warehouse_intel_demand` | GitHub | 4,380 | 3,066 | 1,314 | Store/product promotional demand |
| `uci_sku_585` | UCI ML Repo (`ID 585`) | 2,279 | 1,595 | 684 | SKU shelf-life & pallet outbound turnover |
| **Total Active Clean Data** | **4 Platforms** | **6,470,806** | **4,529,562** | **1,941,244** | **0 nulls, strict 70/30 splits** |

---

## 3. Verified Held-Out 30% Test Benchmarks (`17` Tasks)

### Core PPT & Mega-Scale Ensembles (`LightGBM`, `XGBoost`, `HistGB`, `RandomForest`, `ExtraTrees`, `PyTorch MLP`)

| Task | Train (`70%`) | Test (`30%`) | Key Metric (Ensemble on `test_30`) |
|---|---:|---:|---|
| `PPT_Core_Inventory_Status_Full` | 10,500 | 4,500 | **99.98% Accuracy** (`0.99979` Macro-F1) |
| `PPT_Core_Inventory_Status_Strict_NoKPI` | 10,500 | 4,500 | **97.53% Accuracy** (`0.97511` Macro-F1; LightGBM `98.13%`) |
| `PPT_Core_Stockout_Event_EarlyWarning` | 10,500 | 4,500 | **100.00% Accuracy** (`1.0000` Macro-F1, `1.0000` ROC-AUC) |
| `PPT_Core_Daily_Demand_Forecast` | 10,500 | 4,500 | **R² = 0.9858** (`MAE = 13.368`) |
| `Unified_Mega_Warehouse_Risk_2_01M` | 1,404,899 | 602,101 | **98.47% Accuracy** (`0.97807` ROC-AUC, `0.6487` PR-AUC) |
| `Full_Product_Backorders_1_93M` | 1,350,954 | 578,981 | **99.03% Accuracy** (`0.9630` ROC-AUC, `0.2918` PR-AUC) |
| `Kaggle_Central_WH_Demand_1_04M` | 726,135 | 311,201 | **R² = 0.7509** (`MAE = 1.0602` log1p scale) |
| `Kaggle_Rossmann_Store_Demand_1_02M` | 712,046 | 305,163 | **R² = 0.9359** (`MAE = 605.90`) |
| `Kaggle_Walmart_Dept_Demand_421K` | 295,099 | 126,471 | **R² = 0.9798** (`MAE = 1,488.37`) |
| `HF_VynFi_SC_Process_Anomaly_320K` | 224,321 | 96,138 | **95.72% Accuracy** (`0.6407` ROC-AUC) |
| `Kaggle_DataCo_Late_Delivery_Risk` | 126,363 | 54,156 | **79.84% Accuracy** (`0.90885` ROC-AUC) |
| `Kaggle_Inventory_Units_Sold_Forecast` | 51,170 | 21,930 | **R² = 0.9939** (`MAE = 7.249`) |
| `Kaggle_Dynamic_Logistics_Risk` | 22,445 | 9,620 | **99.93% Accuracy** (`0.99829` Macro-F1) |
| `Kaggle_Global_Route_Disruption_Status` | 21,910 | 9,390 | **99.87% Accuracy** (`0.99545` Macro-F1) |
| `HF_3Tier_Warehouse_Stockout` | 21,000 | 9,000 | **71.82% Accuracy** (`0.73359` ROC-AUC) |
| `GitHub_Optimum_SC_Warehouse_Tonnage` | 17,500 | 7,500 | **R² = 0.9943** (`MAE = 628.73`) |
| `Kaggle_SC_Disruption_Recovery_Days` | 70,000 | 30,000 | **R² = 0.4041** (`MAE = 30.859`) |

### Empirical Data-Scaling Curve (`Full_Product_Backorders_1_93M` on Fixed `578,981` Test Rows)

| Training Rows | ROC-AUC | PR-AUC | Macro-F1 |
|---:|---:|---:|---:|
| 10,000 | 0.86191 | 0.08368 | 0.53582 |
| 50,000 | 0.86770 | 0.10352 | 0.57102 |
| 200,000 | 0.91800 | 0.19022 | 0.62593 |
| 600,000 | 0.94549 | 0.24610 | 0.62155 |
| **1,350,954 (`70%` Full)** | **0.95732** (`0.9630` Ens) | **0.26637** (`0.2918` Ens) | **0.61357** |

### Reinforcement Learning (`3` Modules, Evaluated Out-of-Sample on `test_30`)
1. **PyTorch Dueling Double-DQN Inventory Allocation & Disruption Recovery MDP** (`300` episodes): **`84.8%` daily cost savings** (`6,043.10` vs `39,759.39` Static WMS rule), **`89.71%` stockout reduction** (`6.08%` vs `59.11%`), **`96.10%` fill rate**.
2. **Contextual Policy-Gradient Disruption Recovery** (`30,000` test events): **`4.93` recovery days saved** (`76.19` → `71.27` days), **`+5.37%` Doubly-Robust OPE utility gain**.
3. **LinUCB Adaptive Meta-Router** (`4,500` test rows): **`99.98%` Accuracy** (`0.99979` Macro-F1).

---

## 4. Reproducing & Launching 3D Web App + FastAPI Backend

```powershell
# Build the complete React 3D Landing Page + Dashboard SPA into frontend/dist
Set-Location frontend
npm install
npm run build
Set-Location ..

# Optional React hot-reload dev server on http://127.0.0.1:5173 (with /api proxy to :8000):
# Set-Location frontend; npm run dev

# Launch the 3D Scrollable Landing Page + Connected Interactive Dashboard + FastAPI Backend
python -u "backend/server.py"
# Open http://127.0.0.1:8000/           (Light-theme 3D scrollable landing page + quick predictor)
# Open http://127.0.0.1:8000/dashboard  (Interactive 5-tab ML/DL/RL dashboard & Swagger docs at /docs)
```

### Gemini AI Chatbot (`6. Ask Gemini AI` & Floating Drawer)

Both the floating **Ask Gemini AI** drawer and dedicated Dashboard Tab **`6. Ask Gemini AI`** connect directly to Gemini via `/api/chat`, `/api/chat/status`, and `/api/chat/verify` so you can ask **any general or warehouse-analytics question directly** (with optional live ML/RL telemetry attached).

1. **Connect via Dashboard UI (Memory-Only Session Key):** Click **Verify & Connect Key** inside the chatbot card and paste your Gemini API key (stays in browser memory for the active session, sent via `X-Gemini-Api-Key`).
2. **Or Configure Automatically via `.env` / Environment Variable:** Copy [`.env.example`](./.env.example) to `.env` (gitignored) or set `$env:GEMINI_API_KEY`:

```powershell
$env:GEMINI_API_KEY = "your-gemini-api-key"
# Optional: choose model (gemini-2.5-flash, gemini-2.5-pro, gemini-2.0-flash)
$env:GEMINI_MODEL = "gemini-2.5-flash"
python -u "backend/server.py"
```

If port `8000` is already in use, `backend/server.py` automatically falls back to the next free port (`8010`, `8011`, `8012`) and prints the exact clickable URL in console (or override via `$env:PORT`).

Optional full-pipeline training reproduction:

```powershell
python -u "scripts/01_download_raw_data.py"
python -u "scripts/03_clean_and_split_70_30.py"
python -u "scripts/04_build_fused_warehouse_store.py"
python -u "scripts/05_train_ml_models.py"
python -u "scripts/05b_train_mega_scale_models.py"
python -u "scripts/06_train_rl_allocation_recovery.py"
python -u "scripts/07_evaluate_and_verify.py"
streamlit run "scripts/08_app_streamlit_dashboard.py"
```
