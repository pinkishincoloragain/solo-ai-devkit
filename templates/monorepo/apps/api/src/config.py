from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # .env 파일 또는 환경 변수에서 자동 로드 — 하드코딩 금지
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    database_url: str = "postgresql+psycopg://user:password@localhost:5432/appdb"
    secret_key: str = "change-me-in-production"
    debug: bool = False
    cors_origins: list[str] = ["http://localhost:5173"]


# 싱글턴으로 사용 — 매번 인스턴스 생성 방지
settings = Settings()
