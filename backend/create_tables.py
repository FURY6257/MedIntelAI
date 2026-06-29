from app.database.database import Base, engine

from app.models.patient import Patient
from app.models.prediction import PredictionDB

Base.metadata.create_all(bind=engine)

print("=" * 50)
print("MedIntel AI Database Created Successfully")
print("=" * 50)