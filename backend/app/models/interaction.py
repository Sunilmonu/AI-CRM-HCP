from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime

from app.database.database import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    doctor_name = Column(
        String(100),
        nullable=False
    )

    hospital = Column(
        String(150),
        nullable=False
    )

    discussion = Column(
        Text,
        nullable=False
    )

    summary = Column(
        Text,
        nullable=True
    )

    medicines = Column(
        String(255),
        nullable=True
    )

    follow_up = Column(
        String(100),
        nullable=True
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )