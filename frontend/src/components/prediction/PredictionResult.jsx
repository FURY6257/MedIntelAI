import React from "react";
import { MdHealthAndSafety } from "react-icons/md";
export default function PredictionResult({ prediction }) {

  if (!prediction) {
    return (
      <div
        style={{
          background: "#0F172A",
          borderRadius: "20px",
          padding: "25px",
          color: "white",
          textAlign: "center",
        }}
      >
        <h2>Prediction Result</h2>
        <p>Click "Predict Disease" to generate an AI diagnosis.</p>
      </div>
    );
  }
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
        Prediction Result
      </h2>

      <div
        style={{
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        <MdHealthAndSafety
          size={70}
          color="#22C55E"
        />

        <h1
          style={{
            color: "#22C55E",
            margin: "15px 0 5px",
          }}
        >
          {prediction.disease}
        </h1>

        <p
          style={{
            color: "#CBD5E1",
          }}
        >
          {prediction.confidence}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <ResultRow title="Disease" value={prediction.disease} />
        <ResultRow title="Severity" value={prediction.severity} />
        <ResultRow title="Risk Level" value={prediction.risk} />
        <ResultRow title="Recommendation" value={prediction.recommendation} />
        </div>
        </div>
  );
}

function ResultRow({ title, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "12px",
        background: "#1E293B",
        borderRadius: "10px",
      }}
    >
      <span style={{ color: "#94A3B8" }}>
        {title}
      </span>

      <span
        style={{
          color: "white",
          fontWeight: "bold",
        }}
      >
        {value}
      </span>
    </div>
  );
}