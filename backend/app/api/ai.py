from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.ai.extractor import extract_interaction
from app.database.database import get_db
from app.models.interaction import Interaction


router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


class PromptRequest(BaseModel):
    prompt: str


@router.post("/extract")
def extract(
    request: PromptRequest,
    db: Session = Depends(get_db)
):

    # Extract CRM details using Gemini
    result = extract_interaction(request.prompt)

    # Save AI extracted data into database
    interaction = Interaction(
        doctor_name=result["doctor_name"],
        hospital=result["hospital"],
        discussion=result["discussion"],
        summary=result["summary"],
        medicines=result["medicines"],
        follow_up=result["follow_up"]
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return {
        "message": "Interaction saved successfully",
        "data": {
            "id": interaction.id,
            "doctor_name": interaction.doctor_name,
            "hospital": interaction.hospital,
            "discussion": interaction.discussion,
            "summary": interaction.summary,
            "medicines": interaction.medicines,
            "follow_up": interaction.follow_up
        }
    }