from datetime import datetime, timezone

from fastapi import APIRouter
from sqlalchemy import text

from app.database import SessionLocal

router = APIRouter(tags=["health"])


@router.get("/health")
def health():
    """Lightweight liveness check (no database)."""
    return {
        "status": "ok",
        "service": "hotel-management-api",
        "time": datetime.now(timezone.utc).isoformat(),
    }


@router.get("/health/db")
def health_db():
    """Verifies database connectivity."""
    try:
        db = SessionLocal()
        db.execute(text("SELECT 1"))
        db.close()
        return {
            "status": "ok",
            "database": "connected",
            "time": datetime.now(timezone.utc).isoformat(),
        }
    except Exception as e:
        return {
            "status": "degraded",
            "database": "disconnected",
            "error": str(e),
            "time": datetime.now(timezone.utc).isoformat(),
        }
