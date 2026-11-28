"""Environment configuration for the Derash FastAPI backend."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Derash API"
    app_env: str = "development"
    cors_origins: str = "http://localhost:5173"
    speech_provider: str = "mock"
    speech_api_base_url: str = ""
    speech_api_key: str = ""

    class Config:
        env_file = ".env"


settings = Settings()
