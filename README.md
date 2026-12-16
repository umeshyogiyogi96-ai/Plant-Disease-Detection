# Plant Disease Detection

Full-stack AI application for detecting plant diseases from leaf images using a TensorFlow/Keras CNN model, Flask backend, and React + Vite + TypeScript frontend.

## Project Structure

```text
Plant-Disease-Detection-2/
├── frontend/                  # React + Vite + TypeScript (deploy on Vercel)
│   ├── public/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
├── backend/                   # Flask + TensorFlow API (deploy on Render / Railway)
│   ├── model/                 # Place plant_model.h5 here locally (or use MODEL_URL in prod)
│   ├── static/
│   ├── templates/
│   ├── .env.example
│   ├── app.py
│   ├── Dockerfile
│   ├── Procfile
│   ├── requirements.txt
│   └── train_model.py
├── .gitignore
└── README.md
```

## Local Development

### 1. Backend (Flask)
```bash
cd backend
# Activate your Python virtual environment (e.g. ../Plant-Disease-Detection/new_venv/Scripts/activate)
pip install -r requirements.txt
# Ensure backend/.env exists with your API keys (see backend/.env.example)
python app.py
```
Backend runs at `http://localhost:5000` (health check: `GET /health`).

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
# Optionally create frontend/.env with VITE_API_URL=http://localhost:5000
npm run dev
```
Frontend runs at `http://localhost:5173`.

## Environment Variables

### Backend (`backend/.env`)
| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY_1` .. `GEMINI_API_KEY_5` | Yes (at least 1) | Gemini API keys for treatment & prevention recommendations |
| `OPENROUTER_API_KEY` | No | Optional key for AI-powered leaf image validation |
| `FRONTEND_URL` | Yes (in prod) | Deployed Vercel URL (e.g. `https://your-app.vercel.app`) for CORS |
| `MODEL_URL` | Yes (in prod) | Direct download URL for `plant_model.h5` (e.g. Hugging Face Hub) |

### Frontend (`frontend/.env`)
| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | Yes (in prod) | Public URL of the deployed Flask backend (no trailing slash) |

## External Model Storage Strategy

`backend/model/plant_model.h5` is **547.13 MB**, which exceeds GitHub's 100 MB file limit.
- **Recommended:** Upload `plant_model.h5` to a **Hugging Face Hub** model repository and set `MODEL_URL` to its direct resolve URL:
  `https://huggingface.co/<username>/<repo>/resolve/main/plant_model.h5`
- On startup, `backend/app.py` automatically downloads the model if `backend/model/plant_model.h5` is not present.

## Deployment

### Backend on Render
1. Create a new **Web Service** on Render connected to your GitHub repo.
2. Set **Root Directory** to `backend`.
3. Set **Environment** to **Docker** (uses `backend/Dockerfile`) or **Python 3** with:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app --bind 0.0.0.0:$PORT --workers 1 --threads 2 --timeout 120`
4. Add environment variables: `GEMINI_API_KEY_1`, `FRONTEND_URL`, `MODEL_URL` (and optionally `OPENROUTER_API_KEY`).
5. Set **Health Check Path** to `/health`.
6. **Memory note:** TensorFlow + a 547 MB model requires at least **2 GB RAM** (Render Standard plan or higher).

### Frontend on Vercel
1. Import the GitHub repo in Vercel.
2. Set **Root Directory** to `frontend`.
3. Framework Preset: **Vite** (`npm run build`, output `dist`).
4. Add Environment Variable: `VITE_API_URL` = your Render backend URL (e.g. `https://your-backend.onrender.com`).
5. Deploy, then copy your Vercel URL into `FRONTEND_URL` on Render.

## Troubleshooting
- **CORS error in browser:** Ensure `FRONTEND_URL` on Render matches your exact Vercel URL (no trailing slash).
- **Out of Memory (OOM) on Render:** TensorFlow 2.12 + 547 MB `.h5` model exceeds 512 MB free-tier RAM; use a 2 GB+ instance and `--workers 1`.
- **404 on page refresh in Vercel:** Handled by `frontend/vercel.json` SPA rewrites.
