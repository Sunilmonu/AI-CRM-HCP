from pydantic import BaseModel


class InteractionCreate(BaseModel):
    doctor_name: str
    hospital: str
    discussion: str
    medicines: str | None = None
    follow_up: str | None = None


class InteractionUpdate(BaseModel):
    doctor_name: str
    hospital: str
    discussion: str
    medicines: str | None = None
    follow_up: str | None = None


class InteractionResponse(BaseModel):
    id: int
    doctor_name: str
    hospital: str
    discussion: str
    summary: str | None = None
    medicines: str | None = None
    follow_up: str | None = None

    class Config:
        from_attributes = True