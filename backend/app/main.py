from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.tokenize import router as tokenize_router
from app.routes.health import router as health_router
from app.routes.websocket import router as playground_router
from app.config import settings
from app.routes.run import router as run_router

app = FastAPI(
    title="NOVA API",
    description="Backend API for the NOVA programming language.",
    version="1.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "name": "NOVA API",
        "version": "1.1.0",
        "docs": "/docs",
        "health": "/health",
    }

app.include_router(health_router)
app.include_router(tokenize_router)
app.include_router(playground_router)
app.include_router(run_router)