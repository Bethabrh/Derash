# DERASH Backend (FastAPI Placeholder)

This directory contains the skeleton for the future Python FastAPI backend that will securely connect the Derash frontend to the selected open-source Amharic speech recognition API.

## Planned Endpoints
- `GET /api/v1/health` – Service health check
- `POST /api/v1/speech/transcribe` – Accepts multipart audio (`file`), forwards it to the configured Amharic ASR provider, and returns `{ "transcript": "...", "provider": "...", "is_mock": false }`

## Local Setup (Future)
```bash
cd backend
python -m venv .venv
# Activate virtual environment
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
