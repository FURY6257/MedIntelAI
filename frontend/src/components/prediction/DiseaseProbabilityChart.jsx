import React from "react";

const diseases = [
  { name: "Pneumonia", value: 98, color: "#22C55E" },
  { name: "COVID-19", value: 74, color: "#3B82F6" },
  { name: "Tuberculosis", value: 42, color: "#F59E0B" },
  { name: "Asthma", value: 25, color: "#EF4444" },
];

export default function DiseaseProbabilityChart() {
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
        Disease Probability Analysis
      </h2>

      {diseases.map((item) => (
        <div key={item.name} style={{ marginBottom: "22px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
              color: "white",
            }}
          >
            <span>{item.name}</span>
            <span>{item.value}%</span>
          </div>

          <div
            style={{
              width: "100%",
              height: "12px",
              background: "#1E293B",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${item.value}%`,
                height: "100%",
                background: item.color,
                borderRadius: "20px",
                transition: "width 0.5s ease",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}