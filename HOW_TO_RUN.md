# How to Run Smart Warehouse (ML + Deep RL + 3D Web App)

## 1. Prerequisites
- **Git & Git LFS** (required to download the datasets and trained `.joblib` models):
  ```bash
  git lfs install
  git clone https://github.com/shalinikashyap270704-source/ida2.git
  cd ida2
  git lfs pull
  ```
- **Python 3.10+** (with `fastapi`, `uvicorn`, `scikit-learn`, `lightgbm`, `xgboost`, `torch`, `joblib`, `pandas`, `numpy`)
- **Node.js 18+** & `npm` (only needed if you want to run or rebuild the React frontend)

---

## 2. Quick Start (Windows)
Double-click **`run_server.bat`** in the project root, or run from a terminal:
```powershell
python -u "backend/server.py"
```
Then open in your browser:
- **3D Landing Page & Quick Predictor:** http://127.0.0.1:8000/
- **Interactive 5-Tab ML/RL Dashboard:** http://127.0.0.1:8000/dashboard
- **Swagger API Docs:** http://127.0.0.1:8000/docs

*(If port `8000` is already in use, `backend/server.py` automatically falls back to `8010`–`8012` and prints the exact URL in the terminal.)*

---

## 3. Running the Frontend Dev Server (Optional)
If you want hot-reload development on the React + Three.js frontend:
```powershell
cd frontend
npm install
npm run dev
```
Open http://127.0.0.1:5173 (API requests to `/api` are proxied to `:8000`).

To rebuild `frontend/dist` for production:
```powershell
cd frontend
npm run build
```

---

## 4. Gemini AI Chatbot (Optional)
To enable the **Ask Gemini AI** tab and floating chat drawer:
1. Copy `.env.example` to `.env` and set `GEMINI_API_KEY=your-key-here`, **or**
2. Paste your Gemini API key directly in the Dashboard UI via **Verify & Connect Key** (stored in browser memory only).
