from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column
from ..database import Base
from .base import TimestampMixin


class User(TimestampMixin, Base):
    """기본 유저 모델 — 실제 프로젝트에 맞게 필드 추가."""

    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(320), unique=True, index=True, nullable=False)
    display_name: Mapped[str] = mapped_column(String(100), nullable=False)
    # 비밀번호 해시 — bcrypt/argon2 사용, 평문 절대 저장 금지
    hashed_password: Mapped[str] = mapped_column(String(200), nullable=False)
    is_active: Mapped[bool] = mapped_column(default=True, nullable=False)
