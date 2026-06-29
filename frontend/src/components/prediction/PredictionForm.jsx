import React from "react";
import { predictDisease } from "../../api/predictionApi";

export default function PredictionForm({ onPredict }) {
  const [patientName, setPatientName] = React.useState("");
  const [age, setAge] = React.useState("");
  const [gender, setGender] = React.useState("Male");
  const [symptoms, setSymptoms] = React.useState("");

  const handlePrediction = async () => {
    if (!patientName || !age || !gender || !symptoms) {
      alert("Please fill all fields.");
      return;
    }

    try {
      const result = await predictDisease({
        patient_name: patientName,
        age: Number(age),
        gender: gender,
        symptoms: symptoms,
      });

      const reports =
        JSON.parse(localStorage.getItem("patientReports")) || [];

      const newReport = {
        id: "P" + Date.now(),
        patient: patientName,
        age: Number(age),
        gender: gender,
        symptoms: symptoms,
        disease: result.disease,
        confidence: `${result.confidence}%`,
        severity: result.severity,
        risk: result.risk,
        recommendation: result.recommendation,
        date: new Date().toLocaleDateString(),
      };

      reports.unshift(newReport);

      localStorage.setItem(
        "patientReports",
        JSON.stringify(reports)
      );

      onPredict(result);

    } catch (error) {

      console.error("Prediction Error:", error);

      if (error.response) {
        console.log("Backend Response:", error.response.data);

        alert(
          typeof error.response.data === "string"
            ? error.response.data
            : error.response.data.detail ||
              JSON.stringify(error.response.data, null, 2)
        );

      } else if (error.request) {

        alert(
          "Cannot connect to FastAPI backend.\n\nPlease make sure Uvicorn is running on http://127.0.0.1:8000"
        );

      } else {

        alert(error.message);

      }
    }
  };

  return (
    <div
      style={{
        background: "#0F172A",
        borderRadius: "20px",
        padding: "25px",
        boxShadow: "0 10px 30px rgba(0,0,0,.25)",
      }}
    >
      <h2
        style={{
          color: "white",
          marginBottom: "25px",
        }}
      >
        Disease Prediction
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={inputStyle}
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          style={inputStyle}
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <label
          style={{
            color: "white",
            fontWeight: "bold",
          }}
        >
          Symptoms (comma separated)
        </label>

        <textarea
          rows="4"
          placeholder="Example: fever,cough,headache,body_pain"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          style={{
            ...inputStyle,
            resize: "none",
          }}
        />

        <button
          onClick={handlePrediction}
          style={{
            background: "#22C55E",
            color: "white",
            border: "none",
            padding: "16px",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Predict Disease
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #334155",
  background: "#1E293B",
  color: "white",
  fontSize: "15px",
  boxSizing: "border-box",
};