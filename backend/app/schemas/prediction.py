from pydantic import BaseModel

class PredictionRequest(BaseModel):
    patient_name: str
    age: int
    gender: str
    symptoms: str