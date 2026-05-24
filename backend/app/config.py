from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str = "sqlite:///./dev.db"
    cors_origins: str = "http://localhost:3000,http://frontend:3000"

    temperature_warning_threshold: float = 80.0
    temperature_critical_threshold: float = 95.0
    vibration_warning_threshold: float = 5.0
    vibration_critical_threshold: float = 8.0
    communication_warning_minutes: int = 60

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
