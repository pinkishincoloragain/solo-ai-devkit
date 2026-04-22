from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from ..database import get_db

router = APIRouter(tags=["health"])


@router.get("/health")
def health_check(db: Session = Depends(get_db)) -> dict[str, str]:
    """헬스체크 — 컨테이너 오케스트레이션 및 CI smoke test에서 사용."""
    db.execute(text("SELECT 1"))
    return {"status": "ok"}
