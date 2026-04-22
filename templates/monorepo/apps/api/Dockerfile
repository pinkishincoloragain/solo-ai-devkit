# 멀티 스테이지 빌드 — 빌드 의존성을 최종 이미지에서 제외
FROM python:3.12-slim AS builder

# uv 설치 — pip보다 10~100배 빠른 패키지 매니저
COPY --from=ghcr.io/astral-sh/uv:0.4 /uv /uvx /usr/local/bin/

WORKDIR /app
COPY pyproject.toml .

# 가상 환경을 /app/.venv에 생성 — 최종 이미지 복사 대상
RUN uv sync --no-dev --frozen

# ── 최종 이미지 ──────────────────────────────────────
FROM python:3.12-slim

WORKDIR /app

# 빌더 스테이지의 가상 환경만 복사 — 소스 코드와 분리
COPY --from=builder /app/.venv /app/.venv
ENV PATH="/app/.venv/bin:$PATH"

COPY src/ ./src/
COPY alembic/ ./alembic/
COPY alembic.ini .

# 루트 권한으로 실행 금지
RUN adduser --disabled-password --no-create-home appuser
USER appuser

EXPOSE 8000

# 프로덕션용 — workers=1은 단일 프로세스, k8s HPA로 수평 확장
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "1"]
