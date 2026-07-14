from sqlalchemy.orm import Session

from app.models.interaction import Interaction
from app.schemas.interaction import (
    InteractionCreate,
    InteractionUpdate
)


def create_interaction(db: Session, interaction: InteractionCreate):
    db_interaction = Interaction(
        doctor_name=interaction.doctor_name,
        hospital=interaction.hospital,
        discussion=interaction.discussion,
        medicines=interaction.medicines,
        follow_up=interaction.follow_up
    )

    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)

    return db_interaction


def get_all_interactions(db: Session):
    return db.query(Interaction).all()


def get_interaction_by_id(db: Session, interaction_id: int):
    return (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )


def update_interaction(
    db: Session,
    interaction_id: int,
    interaction: InteractionUpdate
):
    db_interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    if db_interaction is None:
        return None

    db_interaction.doctor_name = interaction.doctor_name
    db_interaction.hospital = interaction.hospital
    db_interaction.discussion = interaction.discussion
    db_interaction.medicines = interaction.medicines
    db_interaction.follow_up = interaction.follow_up

    db.commit()
    db.refresh(db_interaction)

    return db_interaction


def delete_interaction(db: Session, interaction_id: int):
    db_interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    if db_interaction is None:
        return None

    db.delete(db_interaction)
    db.commit()

    return db_interaction