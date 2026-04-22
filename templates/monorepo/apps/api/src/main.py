"""FastAPI 애플리케이션 진입점.

uvicorn src.main:app --reload  으로 로컬 실행
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .routers import api_router

app = FastAPI(
    title="<PROJECT_NAME> API",
    version="0.1.0",
    # 프로덕션에서는 docs_url=None 으로 Swagger 비활성화 권장
    docs_url="/docs" if settings.debug else None,
    redoc_url="/redoc" if settings.debug else None,
)

# CORS — 프론트엔드 dev 서버 허용, 프로덕션 도메인 추가 필요
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)
