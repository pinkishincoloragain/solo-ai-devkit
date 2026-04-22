from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker, Session
from typing import Generator
from .config import settings


# SQLAlchemy 2.x 스타일 — DeclarativeBase로 모델 정의
class Base(DeclarativeBase):
    pass


engine = create_engine(
    settings.database_url,
    # 커넥션 풀 설정 — 솔로 프로젝트 기본값; 트래픽 증가 시 조정
    pool_pre_ping=True,  # 끊어진 커넥션 자동 감지
    pool_size=5,
    max_overflow=10,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db() -> Generator[Session, None, None]:
    """FastAPI 의존성 주입용 DB 세션 팩토리."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
