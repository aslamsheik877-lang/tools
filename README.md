# ASLAM Tools — Video Downloader (Private Prototype)

Private prototype only. Download only videos you own or have permission to
download. Do not make this public without authentication, rate limits, and a
copyright/terms review — public video downloading carries legal, cost, and
abuse risks, and some sites block datacenter servers.

## Architecture

```
Phone browser
   |
   v
Cloudflare Pages (frontend/ — static page)
   |  /api/* JSON calls via frontend/functions/api/[[path]].js proxy
   |  (adds the secret X-App-Token header server-side)
   v
Railway (backend/ — Python + yt-dlp + ffmpeg, Docker)
   |
   +--> final file via short-lived signed link, direct from Railway
        (temp file deleted after delivery)
```

Cloudflare is only the front door; the download work happens on Railway,
so site-blocking risk on the backend remains.

## Features / limits

- Paste a link, check title / uploader / duration / thumbnail first
- 360p, 720p, or audio-only MP3 (yt-dlp + ffmpeg)
- Async jobs with progress polling (no long hanging request)
- Max 30-minute videos, 500 MB max file, one download at a time,
  no playlists, temp files auto-deleted, per-IP rate limits

## Environment variables

Never commit real values. Set them in the Railway and Cloudflare dashboards.

| Variable | Where | Meaning |
|---|---|---|
| `APP_TOKEN` | Railway + Cloudflare Pages | Shared secret. Generate a long random value; use the **same** value in both places. |
| `ALLOWED_ORIGIN` | Railway | Browser origin allowed by CORS, e.g. `https://tools.pages.dev` (comma-separated for several). |
| `PUBLIC_BASE_URL` | Railway (optional) | Public backend URL for signed links; derived from Host header if unset. |
| `BACKEND_URL` | Cloudflare Pages | Railway backend URL, e.g. `https://tools-backend.up.railway.app` |
| `ALLOW_NO_AUTH` | local dev only | `1` skips token checks. **Never set in production.** |

If `APP_TOKEN` is unset on Railway (and `ALLOW_NO_AUTH` is not `1`), the API
refuses all calls except `/health`, so it cannot run open by accident.

## Deploy (private)

1. **Railway backend:** new service from this repo, root directory `backend/`
   (Dockerfile is picked up automatically). Set `APP_TOKEN` and
   `ALLOWED_ORIGIN`, generate a Railway domain, check `GET /health`.
2. **Cloudflare Pages frontend:** connect this repo, root directory
   `frontend/`, no build command. Set `BACKEND_URL` and `APP_TOKEN`
   environment variables (Production and Preview).
3. **Cloudflare Access:** put the Pages site behind Zero Trust Access with
   an email one-time-code policy allowing only your email.
4. **Test on phone:** login code → paste link → info check → 360p/720p/MP3.

## Run locally

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt   # ffmpeg must be installed too
APP_TOKEN=dev-test-token .venv/bin/python app.py
# API on http://localhost:8000 — calls need header: X-App-Token: dev-test-token
# Local-only shortcut without a token: ALLOW_NO_AUTH=1 .venv/bin/python app.py
```

Serve `frontend/` with any static server for UI work; `/api/*` calls need the
Pages Function proxy (or point them at a local backend during development).

## Stack

Python standard library HTTP server (no web framework), yt-dlp, ffmpeg;
static HTML/CSS/JS frontend; one Cloudflare Pages Function as API proxy.
