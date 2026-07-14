from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import Base, engine
from app.models.interaction import Interaction

from app.api.interaction import router as interaction_router
from app.api.ai import router as ai_router

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(
    title="AI CRM HCP API",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(interaction_router)
app.include_router(ai_router)

# Root endpoint
@app.get("/")
def home():
    return {"message": "AI CRM Backend is Running"}