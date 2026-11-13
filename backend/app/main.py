from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import pandas as pd
from sqlalchemy.orm import Session
from fastapi import Depends
from datetime import datetime

from app.database.database import get_db
from app.models.patient import Patient as PatientDB
from app.models.prediction import PredictionDB

app = FastAPI(title="MedIntelAI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

import os
import joblib

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODEL_PATH = os.path.join(BASE_DIR, "trained_models", "disease_model.pkl")
SYMPTOM_PATH = os.path.join(BASE_DIR, "trained_models", "symptom_columns.pkl")
LABEL_PATH = os.path.join(BASE_DIR, "trained_models", "label_encoder.pkl")

model = joblib.load(MODEL_PATH)
symptom_columns = joblib.load(SYMPTOM_PATH)
label_encoder = joblib.load(LABEL_PATH)

class PatientRequest(BaseModel):
    patient_name: str
    age: int
    gender: str
    symptoms: str


@app.get("/")
def home():
    return {
        "message": "MedIntelAI Backend Running"
    }


@app.post("/predict")
def predict(
    data: PatientRequest,
    db: Session = Depends(get_db)
):
    # Create empty feature vector
    sample = pd.DataFrame(
        [[0] * len(symptom_columns)],
        columns=symptom_columns
    )

    # Normalize user symptoms
    user_symptoms = []
    for symptom in data.symptoms.split(","):
        symptom = symptom.strip().lower().replace(" ", "_")
        if symptom and symptom not in user_symptoms:
            user_symptoms.append(symptom)

    matched = []
    unmatched = []

    # Match symptoms with training dataset
    for symptom in user_symptoms:
        if symptom in symptom_columns:
            sample.loc[0, symptom] = 1
            matched.append(symptom)
        else:
            unmatched.append(symptom)

    # No symptoms matched
    if len(matched) == 0:
        return {
            "patient": data.patient_name,
            "age": data.age,
            "gender": data.gender,
            "disease": "Unknown",
            "confidence": 0,
            "severity": "Unknown",
            "risk": "Unknown",
            "recommendation": "No valid symptoms found.",
            "matched_symptoms": [],
            "unmatched_symptoms": unmatched
        }
    existing_patient = db.query(PatientDB).filter(
    PatientDB.patient_id == data.patient_name
).first()
    if existing_patient is None:

        patient = PatientDB(
            patient_id=data.patient_name,
            name=data.patient_name,
            age=data.age,
            gender=data.gender,
            phone="",
            email=""
        )

        db.add(patient)
        db.commit() 
    else:
        patient = existing_patient            
    # Predict disease
    prediction = model.predict(sample)[0]
    disease = label_encoder.inverse_transform([prediction])[0]

    probabilities = model.predict_proba(sample)[0]
    confidence = round(float(max(probabilities) * 100), 2)

    # Severity based on confidence
    if confidence >= 90:
        severity = "Critical"
        risk = "Very High"
        recommendation = "Immediate medical attention required."

    elif confidence >= 75:
        severity = "High"
        risk = "High"
        recommendation = "Consult a physician today."

    elif confidence >= 55:
        severity = "Moderate"
        risk = "Medium"
        recommendation = "Medical consultation recommended."

    else:
        severity = "Low"
        risk = "Low"
        recommendation = "Monitor symptoms and consult a physician if symptoms worsen."
    prediction_record = PredictionDB(

    patient_id=data.patient_name,
    age=data.age,
    gender=data.gender,
    symptoms=data.symptoms,

    disease=disease,

    confidence=confidence,

    severity=severity,

    risk=risk,

    recommendation=recommendation,
    created_at=datetime.now()

)

    db.add(prediction_record)

    db.commit()
    differentials = []
    try:
        prob_indices = probabilities.argsort()[::-1][:5]
        differentials = [
            {
                "disease": str(label_encoder.classes_[idx]),
                "probability": round(float(probabilities[idx] * 100), 1)
            }
            for idx in prob_indices
        ]
    except Exception:
        differentials = []

    return {
        "patient": data.patient_name,
        "age": data.age,
        "gender": data.gender,
        "disease": disease,
        "confidence": confidence,
        "severity": severity,
        "risk": risk,
        "recommendation": recommendation,
        "matched_symptoms": matched,
        "unmatched_symptoms": unmatched,
        "differentials": differentials
    }

@app.get("/patients")
def get_patients(db: Session = Depends(get_db)):
    patients = db.query(PatientDB).all()

    return [
        {
            "patient_id": p.patient_id,
            "name": p.name,
            "age": p.age,
            "gender": p.gender,
            "phone": p.phone,
            "email": p.email
        }
        for p in patients
    ]


@app.get("/predictions")
def get_predictions(db: Session = Depends(get_db)):
    predictions = db.query(PredictionDB).all()

    return [
    {
        "id": p.id,
        "patient_id": p.patient_id,
        "age": p.age,
        "gender": p.gender,
        "phone": p.phone,
        "email": p.email,
        "symptoms": p.symptoms,
        "disease": p.disease,
        "confidence": p.confidence,
        "severity": p.severity,
        "risk": p.risk,
        "recommendation": p.recommendation,
        "created_at": p.created_at
    }
    for p in predictions
]

@app.delete("/predictions/{prediction_id}")
def delete_prediction(
    prediction_id: int,
    db: Session = Depends(get_db)
):
    prediction = db.query(PredictionDB).filter(
        PredictionDB.id == prediction_id
    ).first()

    if prediction is None:
        return {"message": "Prediction not found"}

    db.delete(prediction)
    db.commit()

    return {"message": "Prediction deleted successfully"}