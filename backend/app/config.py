"""Environment configuration for the Derash FastAPI backend."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Derash API"
    app_env: str = "development"
    cors_origins: str = "http://localhost:5173"
    speech_provider: str = "mock"
    speech_api_base_url: str = "https://api.addisassistant.com"
    speech_api_key: str = ""
    speech_language: str = "am"

    class Config:
        env_file = ".env"


settings = Settings()
