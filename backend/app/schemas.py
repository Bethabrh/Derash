"""Pydantic schemas for Derash API responses."""

from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    service: str
    speech_provider: str


class TranscriptionResponse(BaseModel):
    transcript: str
    provider: str
    is_mock: bool
    language: str = "am"
