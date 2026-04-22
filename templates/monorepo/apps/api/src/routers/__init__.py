from fastapi import APIRouter
from .health import router as health_router
from .users import router as users_router

# 메인 앱에 마운트할 통합 라우터
api_router = APIRouter(prefix="/api")
api_router.include_router(health_router)
api_router.include_router(users_router)

__all__ = ["api_router"]
