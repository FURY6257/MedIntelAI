from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from app.database.database import Base

class Patient(Base):

    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(String, unique=True, nullable=False)

    name = Column(String, nullable=False)

    age = Column(Integer)

    gender = Column(String)

    phone = Column(String)

    email = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)