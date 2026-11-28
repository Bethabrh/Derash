"""FastAPI entry point for the future Derash backend."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routes import health, speech

app = FastAPI(
    title=settings.app_name,
    description="Backend placeholder for Derash Amharic voice-powered first-aid guide.",
    version="0.1.0",
)

origins = [origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/api/v1")
app.include_router(speech.router, prefix="/api/v1")
