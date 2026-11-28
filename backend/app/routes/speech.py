"""Speech transcription endpoint placeholder."""

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.schemas import TranscriptionResponse

router = APIRouter(prefix="/speech", tags=["speech"])


@router.post("/transcribe", response_model=TranscriptionResponse)
async def transcribe_audio(file: UploadFile = File(...)) -> TranscriptionResponse:
    """Placeholder endpoint for future open-source Amharic ASR integration."""
    if not file.filename:
        raise HTTPException(status_code=400, detail="Audio file is required.")

    raise HTTPException(
        status_code=501,
        detail=(
            "Speech recognition backend is not connected to an ASR provider yet. "
            "Use VITE_SPEECH_PROVIDER=mock in the frontend during development."
        ),
    )
