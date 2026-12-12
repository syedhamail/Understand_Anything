from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path

class Settings(BaseSettings):
    app_name: str = "Understand Anything"
    app_env: str = "development"
    secret_key: str = "CHANGE-ME-BEFORE-PRODUCTION-USE-A-LONG-RANDOM-SECRET"
    database_url: str = "sqlite:///./understand_anything.db"
    frontend_url: str = "https://understandsanything.vercel.app"
    cloudflare_account_id: str = ""
    cloudflare_api_token: str = ""
    cloudflare_ai_model: str = "@cf/meta/llama-3.2-11b-vision-instruct"
    max_upload_size_mb: int = 15
    enable_guest_mode: bool = True
    access_token_minutes: int = 60 * 24 * 7
    model_config = SettingsConfigDict(env_file=".env", extra="ignore", case_sensitive=False)

settings = Settings()
