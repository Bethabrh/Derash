"""Forward recordings to Addis Scribe. The API key stays on the server."""

import asyncio
import uuid

import httpx
from fastapi import APIRouter, File, HTTPException, UploadFile

from app.config import settings
from app.schemas import TranscriptionResponse

router = APIRouter(prefix="/speech", tags=["speech"])

TRANSCRIBE_TIMEOUT = httpx.Timeout(90.0, connect=15.0)


def _extract_text(payload: object) -> str:
    if not isinstance(payload, dict):
        return ""
    data = payload.get("data")
    if isinstance(data, dict) and data.get("text"):
        return str(data["text"]).strip()
    if payload.get("text"):
        return str(payload["text"]).strip()
    return ""


def _provider_message(response: httpx.Response) -> str:
    try:
        payload = response.json()
    except ValueError:
        return "Addis Scribe could not transcribe that recording."
    detail = payload
    if isinstance(payload, dict):
        detail = payload.get("error") or payload.get("message") or payload.get("detail")
        if isinstance(detail, dict):
            detail = detail.get("message") or detail.get("code")
    if isinstance(detail, str) and detail and "sk_" not in detail:
        return detail
    return "Addis Scribe could not transcribe that recording."


async def _poll_result(client: httpx.AsyncClient, request_id: str, headers: dict) -> dict:
    base = settings.speech_api_base_url.rstrip("/")
    url = f"{base}/api/v1/scribe/requests/{request_id}"
    for _ in range(15):
        await asyncio.sleep(2)
        response = await client.get(url, headers=headers)
        if response.status_code == 409:
            continue
        if response.status_code >= 400:
            raise HTTPException(status_code=502, detail=_provider_message(response))
        payload = response.json()
        if _extract_text(payload):
            return payload
    raise HTTPException(status_code=504, detail="Transcription is still processing. Please try again.")


@router.post("/transcribe", response_model=TranscriptionResponse)
async def transcribe_audio(file: UploadFile = File(...)) -> TranscriptionResponse:
    if not settings.speech_api_key:
        raise HTTPException(
            status_code=503,
            detail="Speech recognition is not configured on the server.",
        )

    audio = await file.read()
    if not audio:
        raise HTTPException(status_code=400, detail="Audio file is empty.")

    request_id = str(uuid.uuid4())
    base = settings.speech_api_base_url.rstrip("/")
    headers = {"x-api-key": settings.speech_api_key}
    filename = file.filename or "recording.webm"
    content_type = file.content_type or "application/octet-stream"

    try:
        async with httpx.AsyncClient(timeout=TRANSCRIBE_TIMEOUT) as client:
            response = await client.post(
                f"{base}/api/v1/scribe/transcribe",
                params={
                    "backend": "turbo",
                    "request_id": request_id,
                    "language": settings.speech_language or "am",
                },
                headers=headers,
                files={"audio": (filename, audio, content_type)},
            )
            if response.status_code == 429:
                raise HTTPException(
                    status_code=429,
                    detail="Addis Scribe is busy. Wait a moment and try again.",
                )
            if response.status_code == 202:
                payload = await _poll_result(client, request_id, headers)
            elif response.status_code >= 400:
                raise HTTPException(status_code=502, detail=_provider_message(response))
            else:
                payload = response.json()
    except httpx.HTTPError as exc:
        raise HTTPException(
            status_code=502,
            detail="Could not reach Addis Scribe.",
        ) from exc

    transcript = _extract_text(payload)
    if not transcript:
        raise HTTPException(
            status_code=422,
            detail="No speech was recognized. Move closer to the microphone and try again.",
        )

    return TranscriptionResponse(
        transcript=transcript,
        provider="addis-scribe",
        is_mock=False,
        language=settings.speech_language or "am",
    )
