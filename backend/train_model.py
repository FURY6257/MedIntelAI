import pandas as pd
import joblib
import os

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
from sklearn.preprocessing import LabelEncoder

# Create model folder
os.makedirs("trained_models", exist_ok=True)

# Load dataset
df = pd.read_csv("datasets/Training.csv")

# Separate target
X = df.drop(columns=["prognosis"])
y = df["prognosis"]

# Convert gender into numbers if present
if "gender" in X.columns:
    X["gender"] = X["gender"].map({
        "Male": 0,
        "Female": 1
    })

# Encode disease names
encoder = LabelEncoder()
y = encoder.fit_transform(y)

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Train Random Forest
model = RandomForestClassifier(
    n_estimators=500,
    max_depth=20,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)

# Evaluate
predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)

print("=" * 50)
print("MODEL TRAINED SUCCESSFULLY")
print("=" * 50)
print(f"Accuracy : {accuracy * 100:.2f}%")
print(f"Diseases : {len(encoder.classes_)}")
print(f"Features : {len(X.columns)}")

# Save model
joblib.dump(model, "trained_models/disease_model.pkl")
joblib.dump(X.columns.tolist(), "trained_models/symptom_columns.pkl")
joblib.dump(encoder, "trained_models/label_encoder.pkl")

print("\nModel files saved successfully.")