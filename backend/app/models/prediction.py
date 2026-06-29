from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime

from app.database.database import Base


class PredictionDB(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(String, index=True)

    age = Column(Integer)

    gender = Column(String)

    phone = Column(String)

    email = Column(String)

    symptoms = Column(String)

    disease = Column(String)

    confidence = Column(Float)

    severity = Column(String)

    risk = Column(String)

    recommendation = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)