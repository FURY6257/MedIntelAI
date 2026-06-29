import pandas as pd
import random

random.seed(42)

diseases = {
    "Common Cold": [
        "cough",
        "runny_nose",
        "mild_fever",
        "headache",
        "fatigue"
    ],

    "Pneumonia": [
        "high_fever",
        "cough",
        "breathlessness",
        "chest_pain",
        "fatigue"
    ],

    "Tuberculosis": [
        "weight_loss",
        "high_fever",
        "blood_in_sputum",
        "cough",
        "fatigue"
    ],

    "COVID-19": [
        "high_fever",
        "dry_cough",
        "loss_of_smell",
        "breathlessness",
        "fatigue"
    ],

    "Malaria": [
        "high_fever",
        "chills",
        "vomiting",
        "headache",
        "sweating"
    ],

    "Typhoid": [
        "high_fever",
        "abdominal_pain",
        "diarrhoea",
        "headache",
        "fatigue"
    ],

    "Dengue": [
        "high_fever",
        "joint_pain",
        "muscle_pain",
        "skin_rash",
        "headache"
    ],

    "Asthma": [
        "breathlessness",
        "wheezing",
        "cough",
        "chest_tightness",
        "fatigue"
    ],

    "GERD": [
        "acidity",
        "chest_pain",
        "stomach_pain",
        "cough",
        "nausea"
    ],

    "Urinary Tract Infection": [
        "burning_micturition",
        "bladder_discomfort",
        "continuous_feel_of_urine",
        "foul_smell_of_urine",
        "pelvic_pain"
    ],

    "Jaundice": [
    "yellowish_skin",
    "yellowing_of_eyes",
    "vomiting",
    "fatigue",
    "loss_of_appetite"
],

"Hepatitis A": [
    "yellowish_skin",
    "yellowing_of_eyes",
    "vomiting",
    "abdominal_pain",
    "fatigue"
],

"Hepatitis B": [
    "yellowish_skin",
    "dark_urine",
    "fatigue",
    "joint_pain",
    "abdominal_pain"
],

"Hepatitis C": [
    "fatigue",
    "yellowish_skin",
    "dark_urine",
    "loss_of_appetite",
    "abdominal_pain"
],

"Kidney Stone": [
    "back_pain",
    "pain_during_urination",
    "blood_in_urine",
    "vomiting",
    "nausea"
],

"Chronic Kidney Disease": [
    "fatigue",
    "swelling_of_legs",
    "high_blood_pressure",
    "decreased_urine_output",
    "nausea"
],

"Pyelonephritis": [
    "high_fever",
    "back_pain",
    "burning_micturition",
    "vomiting",
    "chills"
],

"Hypertension": [
    "headache",
    "chest_pain",
    "dizziness",
    "fatigue",
    "blurred_vision"
],

"Heart Attack": [
    "chest_pain",
    "breathlessness",
    "sweating",
    "nausea",
    "left_arm_pain"
],

"Heart Failure": [
    "breathlessness",
    "fatigue",
    "swelling_of_legs",
    "persistent_cough",
    "rapid_heartbeat"
],

"Diabetes": [
    "frequent_urination",
    "increased_thirst",
    "weight_loss",
    "fatigue",
    "blurred_vision"
],

"Gastritis": [
    "stomach_pain",
    "vomiting",
    "bloating",
    "indigestion",
    "nausea"
],

"Peptic Ulcer": [
    "stomach_pain",
    "vomiting",
    "heartburn",
    "loss_of_appetite",
    "nausea"
],

"Appendicitis": [
    "abdominal_pain",
    "vomiting",
    "loss_of_appetite",
    "high_fever",
    "nausea"
],

"Bronchitis": [
    "persistent_cough",
    "fatigue",
    "mild_fever",
    "chest_discomfort",
    "phlegm"
],

"COPD": [
    "breathlessness",
    "persistent_cough",
    "fatigue",
    "wheezing",
    "chest_tightness"
],

"Sinusitis": [
    "headache",
    "runny_nose",
    "nasal_congestion",
    "facial_pain",
    "mild_fever"
],

"Migraine": [
    "headache",
    "nausea",
    "vomiting",
    "blurred_vision",
    "dizziness"
],

"Stroke": [
    "loss_of_balance",
    "speech_difficulty",
    "vision_loss",
    "arm_weakness",
    "confusion"
],

"Psoriasis": [
    "skin_rash",
    "itching",
    "dry_skin",
    "red_patches",
    "skin_peeling"
],

"Eczema": [
    "itching",
    "skin_rash",
    "dry_skin",
    "redness",
    "swelling"
],

"Bronchitis": [
    "persistent_cough",
    "phlegm",
    "fatigue",
    "mild_fever",
    "chest_discomfort"
],

"COPD": [
    "breathlessness",
    "persistent_cough",
    "wheezing",
    "fatigue",
    "chest_tightness"
],

"Influenza": [
    "high_fever",
    "body_pain",
    "headache",
    "fatigue",
    "cough"
],

"Tonsillitis": [
    "sore_throat",
    "high_fever",
    "difficulty_swallowing",
    "headache",
    "fatigue"
],

"Pharyngitis": [
    "sore_throat",
    "dry_cough",
    "mild_fever",
    "headache",
    "fatigue"
],

"Hypertension": [
    "headache",
    "dizziness",
    "blurred_vision",
    "chest_pain",
    "fatigue"
],

"Coronary Artery Disease": [
    "chest_pain",
    "shortness_of_breath",
    "fatigue",
    "dizziness",
    "sweating"
],

"Heart Failure": [
    "breathlessness",
    "fatigue",
    "swelling_of_legs",
    "persistent_cough",
    "rapid_heartbeat"
],

"Arrhythmia": [
    "rapid_heartbeat",
    "dizziness",
    "chest_pain",
    "fatigue",
    "shortness_of_breath"
],

"Migraine": [
    "headache",
    "nausea",
    "vomiting",
    "blurred_vision",
    "dizziness"
],

"Stroke": [
    "speech_difficulty",
    "vision_loss",
    "arm_weakness",
    "loss_of_balance",
    "confusion"
],

"Epilepsy": [
    "seizures",
    "confusion",
    "loss_of_consciousness",
    "headache",
    "fatigue"
],

"Parkinson's Disease": [
    "tremor",
    "movement_stiffness",
    "balance_problem",
    "slow_movement",
    "fatigue"
],

"Alzheimer's Disease": [
    "memory_loss",
    "confusion",
    "difficulty_speaking",
    "mood_changes",
    "fatigue"
],

"Kidney Stone": [
    "back_pain",
    "pain_during_urination",
    "blood_in_urine",
    "vomiting",
    "nausea"
],

"Chronic Kidney Disease": [
    "fatigue",
    "swelling_of_legs",
    "decreased_urine_output",
    "high_blood_pressure",
    "nausea"
],

"Nephritis": [
    "blood_in_urine",
    "swelling_of_legs",
    "back_pain",
    "high_fever",
    "fatigue"
],

"Pyelonephritis": [
    "high_fever",
    "burning_micturition",
    "back_pain",
    "vomiting",
    "chills"
],

"Gastritis": [
    "stomach_pain",
    "bloating",
    "vomiting",
    "indigestion",
    "nausea"
],

"Appendicitis": [
    "abdominal_pain",
    "vomiting",
    "loss_of_appetite",
    "high_fever",
    "nausea"
],

"Gallstones": [
    "upper_abdominal_pain",
    "vomiting",
    "yellowish_skin",
    "nausea",
    "back_pain"
],

"Hypothyroidism": [
    "weight_gain",
    "fatigue",
    "cold_hands_and_feets",
    "dry_skin",
    "constipation"
],

"Hyperthyroidism": [
    "weight_loss",
    "rapid_heartbeat",
    "anxiety",
    "excessive_sweating",
    "fatigue"
],

"Osteoarthritis": [
    "joint_pain",
    "movement_stiffness",
    "swelling_of_joints",
    "muscle_weakness",
    "fatigue"
],
"Chickenpox": [
    "skin_rash",
    "itching",
    "high_fever",
    "fatigue",
    "blisters"
],

"Measles": [
    "skin_rash",
    "high_fever",
    "runny_nose",
    "red_eyes",
    "cough"
],

"Mumps": [
    "swollen_glands",
    "high_fever",
    "headache",
    "muscle_pain",
    "fatigue"
],

"Rubella": [
    "skin_rash",
    "mild_fever",
    "swollen_lymph_nodes",
    "joint_pain",
    "headache"
],

"HIV/AIDS": [
    "weight_loss",
    "night_sweats",
    "high_fever",
    "fatigue",
    "swollen_lymph_nodes"
],

"Anemia": [
    "fatigue",
    "pale_skin",
    "shortness_of_breath",
    "dizziness",
    "headache"
],

"Leukemia": [
    "fatigue",
    "weight_loss",
    "night_sweats",
    "bone_pain",
    "high_fever"
],

"Breast Cancer": [
    "breast_lump",
    "breast_pain",
    "skin_changes",
    "fatigue",
    "weight_loss"
],

"Lung Cancer": [
    "persistent_cough",
    "blood_in_sputum",
    "weight_loss",
    "chest_pain",
    "breathlessness"
],

"Colon Cancer": [
    "blood_in_stool",
    "abdominal_pain",
    "weight_loss",
    "fatigue",
    "constipation"
],

"Liver Cancer": [
    "yellowish_skin",
    "weight_loss",
    "abdominal_pain",
    "fatigue",
    "loss_of_appetite"
],

"Cervical Cancer": [
    "pelvic_pain",
    "abnormal_bleeding",
    "fatigue",
    "weight_loss",
    "back_pain"
],

"Ovarian Cancer": [
    "pelvic_pain",
    "bloating",
    "abdominal_pain",
    "weight_loss",
    "fatigue"
],

"Prostate Cancer": [
    "difficulty_urinating",
    "blood_in_urine",
    "pelvic_pain",
    "back_pain",
    "weight_loss"
],

"Brain Tumor": [
    "headache",
    "vomiting",
    "vision_loss",
    "seizures",
    "confusion"
],

"Cataract": [
    "blurred_vision",
    "vision_loss",
    "light_sensitivity",
    "double_vision",
    "eye_pain"
],

"Glaucoma": [
    "eye_pain",
    "vision_loss",
    "headache",
    "blurred_vision",
    "nausea"
],

"Conjunctivitis": [
    "red_eyes",
    "eye_pain",
    "itching",
    "watery_eyes",
    "blurred_vision"
],

"Otitis Media": [
    "ear_pain",
    "hearing_loss",
    "high_fever",
    "headache",
    "dizziness"
],

"Rheumatoid Arthritis": [
    "joint_pain",
    "swelling_of_joints",
    "morning_stiffness",
    "fatigue",
    "fever"
],

"Osteoporosis": [
    "back_pain",
    "bone_pain",
    "loss_of_height",
    "fractures",
    "fatigue"
],

"Fibromyalgia": [
    "muscle_pain",
    "fatigue",
    "sleep_disturbance",
    "headache",
    "joint_pain"
],

"Lupus": [
    "joint_pain",
    "skin_rash",
    "fatigue",
    "fever",
    "hair_loss"
],

"Gout": [
    "joint_pain",
    "joint_swelling",
    "redness",
    "severe_pain",
    "fever"
],

"Multiple Sclerosis": [
    "vision_loss",
    "muscle_weakness",
    "fatigue",
    "balance_problem",
    "numbness"
],

"Vertigo": [
    "dizziness",
    "loss_of_balance",
    "nausea",
    "vomiting",
    "headache"
],

"Sleep Apnea": [
    "daytime_sleepiness",
    "snoring",
    "fatigue",
    "headache",
    "difficulty_sleeping"
],

"Insomnia": [
    "difficulty_sleeping",
    "fatigue",
    "anxiety",
    "headache",
    "poor_concentration"
],

"Depression": [
    "fatigue",
    "loss_of_interest",
    "poor_concentration",
    "sleep_disturbance",
    "weight_loss"
],

"Anxiety Disorder": [
    "rapid_heartbeat",
    "excessive_worry",
    "fatigue",
    "difficulty_sleeping",
    "sweating"
],

"Bipolar Disorder": [
    "mood_swings",
    "difficulty_sleeping",
    "fatigue",
    "poor_concentration",
    "anxiety"
],

"Schizophrenia": [
    "hallucinations",
    "confusion",
    "difficulty_speaking",
    "social_withdrawal",
    "poor_concentration"
],

"ADHD": [
    "poor_concentration",
    "hyperactivity",
    "impulsiveness",
    "restlessness",
    "difficulty_sleeping"
],

"Autism Spectrum Disorder": [
    "social_withdrawal",
    "speech_delay",
    "repetitive_behavior",
    "poor_eye_contact",
    "sensory_sensitivity"
],

"Food Poisoning": [
    "vomiting",
    "diarrhoea",
    "abdominal_pain",
    "nausea",
    "fever"
],

"Heat Stroke": [
    "high_fever",
    "dizziness",
    "confusion",
    "dehydration",
    "rapid_heartbeat"
],

"Hypothermia": [
    "low_body_temperature",
    "confusion",
    "fatigue",
    "shivering",
    "slow_heartbeat"
],

"Sepsis": [
    "high_fever",
    "rapid_heartbeat",
    "confusion",
    "fatigue",
    "difficulty_breathing"
]
}
# Collect all unique symptoms
all_symptoms = sorted({
    symptom
    for symptom_list in diseases.values()
    for symptom in symptom_list
})

records = []

TOTAL_RECORDS = 10000

for _ in range(TOTAL_RECORDS):

    disease = random.choice(list(diseases.keys()))

    disease_symptoms = diseases[disease]

    selected = random.sample(
        disease_symptoms,
        random.randint(3, len(disease_symptoms))
    )

    row = {
        symptom: 1 if symptom in selected else 0
        for symptom in all_symptoms
    }

    row["age"] = random.randint(1, 90)

    row["gender"] = random.choice([
        "Male",
        "Female"
    ])

    row["prognosis"] = disease

    records.append(row)

df = pd.DataFrame(records)

df.to_csv(
    "datasets/Training.csv",
    index=False
)

print("Dataset Generated Successfully")
print(df.head())
print()
print("Total Records:", len(df))
print("Total Symptoms:", len(all_symptoms))