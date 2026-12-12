# Understand Anything

**Point. Capture. Understand.** A responsive visual and document understanding assistant using React + TypeScript, FastAPI, SQLite/PostgreSQL-compatible SQLAlchemy, and Cloudflare Workers AI. No Ollama, local AI runtime, Gemini, OpenAI API, or Claude API is used.

> Important: the app needs your own Cloudflare account ID and API token for real AI inference. Cloudflare Workers AI currently documents a free allocation of 10,000 Neurons/day; it is not unlimited. Some models may require paid access. The selected vision model has a one-time model license acceptance step. No billing is enabled automatically.

## Features

- Responsive landing page, workspace, history, settings, authentication, About, Privacy and Terms.
- Camera capture, image upload, drag/drop, image preview and PDF upload.
- Cloudflare Workers AI image understanding and follow-up Q&A.
- Text-based PDF extraction via PyMuPDF; image documents are sent to vision inference.
- Configurable explanation modes and language preference.
- Guest sessions and signed-in accounts; per-user history isolation.
- Optional image retention (off by default), export/copy analysis, data deletion.
- API health and capability endpoints.

## Technology

- Frontend: React 19, TypeScript, Vite, React Router, Lucide, React Markdown, Tesseract.js and PDF.js dependencies.
- Backend: Python 3.11+, FastAPI, SQLAlchemy, Pydantic Settings, Pillow, PyMuPDF, bcrypt, PyJWT.
- AI: Cloudflare Workers AI REST API, default `@cf/meta/llama-3.2-11b-vision-instruct`.
- Database: SQLite locally; PostgreSQL URL can be supplied for production.

## Folder structure

```text
understand-anything/
  backend/app/{ai,api,core,database,models,schemas,services}/
  backend/tests/
  frontend/src/{components,pages,services,types}/
  docs/
  README.md
  .gitignore
```

## Prerequisites (Windows 10/11)

- Python 3.11 or 3.12 (64-bit): https://www.python.org/downloads/windows/
- Node.js 20 LTS or newer: https://nodejs.org/en/download
- Git optional: https://git-scm.com/download/win
- Cloudflare account: https://dash.cloudflare.com/sign-up

Check versions in PowerShell or CMD:

```powershell
py --version
node --version
npm --version
```

## Install and run — PowerShell

Open PowerShell in the extracted `understand-anything` folder.

```powershell
cd .ackend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
```

If PowerShell blocks activation, run this once in the current terminal, then activate again:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

Open `backend\.env` in VS Code and fill in the Cloudflare values described below. Then start backend:

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Open a **second** terminal at the project root:

```powershell
cd .rontend
npm install
npm run dev
```

Open http://localhost:5173. Backend docs: http://localhost:8000/docs. Health: http://localhost:8000/api/health.

## Install and run — CMD

```bat
cd backend
py -3 -m venv .venv
.venv\Scriptsctivate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

In another CMD window:

```bat
cd frontend
npm install
npm run dev
```

## Cloudflare Workers AI setup

1. Create/sign in to a Cloudflare account: https://dash.cloudflare.com/sign-up
2. In the Cloudflare dashboard, select your account. Copy the **Account ID** from the account overview/sidebar area.
3. Open **My Profile → API Tokens**: https://dash.cloudflare.com/profile/api-tokens
4. Create a custom token. Grant the minimum Workers AI permission needed to run models (Cloudflare documents `Workers AI Write` as an accepted permission for the Run Model API). Keep token scope restricted to the account you use.
5. Copy the token immediately. It is a secret; never paste it into frontend files, screenshots, GitHub, or chat.
6. The default model is `@cf/meta/llama-3.2-11b-vision-instruct`. Cloudflare requires a one-time initial license acceptance request with prompt `agree` before normal use. After setting the two environment variables in your PowerShell session (do not share screenshots of the token), run:

```powershell
$headers = @{ Authorization = "Bearer $env:CLOUDFLARE_API_TOKEN" }
$body = @{ prompt = "agree" } | ConvertTo-Json
$uri = "https://api.cloudflare.com/client/v4/accounts/$env:CLOUDFLARE_ACCOUNT_ID/ai/run/@cf/meta/llama-3.2-11b-vision-instruct"
Invoke-RestMethod -Method Post -Uri $uri -Headers $headers -ContentType "application/json" -Body $body
```

Set `$env:CLOUDFLARE_ACCOUNT_ID` and `$env:CLOUDFLARE_API_TOKEN` in that PowerShell window first. This sends the one-time license acceptance request. If your account's access or model terms differ, follow the current dashboard/docs.
7. Edit `backend/.env`:

```env
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_API_TOKEN=your_secret_token
CLOUDFLARE_AI_MODEL=@cf/meta/llama-3.2-11b-vision-instruct
```

8. Restart the backend. Visit http://localhost:8000/api/health. `ai_configured` should be `true` (this confirms only that both values exist, not that the token works).
9. Test a real image from the workspace. The first actual inference confirms whether token permissions, model access and license acceptance are correct.

Official links:
- Workers AI overview: https://developers.cloudflare.com/workers-ai/
- Model page and exact image input schema: https://developers.cloudflare.com/workers-ai/models/llama-3.2-11b-vision-instruct/
- REST API: https://developers.cloudflare.com/workers-ai/api-reference/
- Pricing/free allocation: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Limits: https://developers.cloudflare.com/workers-ai/platform/limits/
- Errors: https://developers.cloudflare.com/workers-ai/platform/errors/

Cloudflare currently documents 10,000 Neurons/day free allocation, resetting at 00:00 UTC. Usage above that is rejected on Free; Paid plan usage above the allocation is billed. This is a quota, not unlimited free inference. Confirm current model eligibility and pricing in the dashboard before use.

## Environment variables

| Variable | Purpose |
|---|---|
| `APP_NAME` | API display name |
| `APP_ENV` | development/production label |
| `SECRET_KEY` | JWT signing secret; replace before production |
| `DATABASE_URL` | SQLite by default; use PostgreSQL URL in production |
| `FRONTEND_URL` | Allowed frontend origin for CORS |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account identifier |
| `CLOUDFLARE_API_TOKEN` | Secret token, backend only |
| `CLOUDFLARE_AI_MODEL` | Cloudflare model identifier |
| `MAX_UPLOAD_SIZE_MB` | Upload size cap |
| `ENABLE_GUEST_MODE` | Allow guest sessions |

## Database

Tables are initialized on backend startup for this local starter. SQLite file: `backend/understand_anything.db`. SQLAlchemy supports PostgreSQL; set e.g. `DATABASE_URL=postgresql+psycopg://user:password@host:5432/dbname` and install `psycopg[binary]` in production. For a production system, add Alembic migrations before schema changes; automatic `create_all` is not a substitute for migrations.

Backup: stop backend, copy `backend/understand_anything.db` to a safe location. Restore by replacing the file while the backend is stopped.

## Tests and builds

Backend (PowerShell, from `backend` with venv active):

```powershell
pytest -q
```

Frontend (from `frontend`):

```powershell
npm install
npm run build
npm test
```

Real Cloudflare inference tests require valid credentials and may consume the daily allocation. Unit/API tests do not claim to verify live Cloudflare.

## Common Windows issues

- `py` not recognized: install Python and enable the Python Launcher; reopen terminal.
- `npm` not recognized: install Node.js LTS; reopen terminal.
- PowerShell activation blocked: use the process-scoped execution policy command above or run `activate.bat` in CMD.
- Port 8000/5173 busy: stop the other process or change the port and `FRONTEND_URL`/Vite config consistently.
- CORS error: `FRONTEND_URL` must exactly match the browser origin; restart backend.
- Cloudflare 401: regenerate token and confirm it has Workers AI permission.
- Cloudflare 403: confirm account, model access, license acceptance, and model plan requirements.
- Cloudflare 429: rate limit or daily allocation reached; wait for reset or review plan/pricing. App does not switch providers.
- Invalid model: copy exact model ID from the current catalog.
- PDF has no text: scanned PDFs need OCR; export pages as images and use the image workspace. Tesseract.js is included as a dependency for future browser OCR integration, but the current backend PDF route extracts selectable text only.

## Security and deployment notes

- Never commit `.env`; keep backend secrets server-side.
- Replace `SECRET_KEY`; use HTTPS, secure cookies/session strategy, production CORS origins, rate limiting, and a managed PostgreSQL database before public deployment.
- Passwords are bcrypt-hashed. JWT bearer tokens are used for this local build; production should use hardened refresh/session management and CSRF-safe cookie configuration.
- Password-reset endpoints are explicitly not fully operational because no email provider is configured. Do not present password reset as production-ready.
- No file is persisted to disk; images are not stored unless the user opts in. Analysis text/history is stored.
- Cloudflare receives the image/text sent for inference. Do not submit highly sensitive documents unless appropriate.
- Deployment: build frontend with `npm run build` and serve `frontend/dist` from a static host; deploy FastAPI on a Python ASGI host with PostgreSQL and secrets configured. No Docker is required. Configure HTTPS, CORS, health checks, and backups. Hosting and AI quotas/pricing depend on provider plans; no unlimited-free hosting is promised.

## Known scope limitations

This is a functional local application foundation, not a certified production service. The current UI includes camera, image/PDF upload, image analysis, text-PDF extraction, follow-up, history, settings, guest mode and basic account auth. Browser OCR is integrated for images and up to eight scanned PDF pages using Tesseract.js (English OCR pack by default; first use may download the OCR worker/language data). Password-reset email delivery, robust production session hardening, Alembic migrations, image crop/rotate controls, multi-language OCR selection, and automated browser E2E tests remain future work. A basic translation panel is included and uses the configured Cloudflare model; translation quality and language coverage depend on the selected model. Do not treat unsupported functions as complete.
