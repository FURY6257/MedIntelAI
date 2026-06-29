import React from "react";

const recentCases = [
  {
    id: "P001",
    patient: "Rahul",
    disease: "Pneumonia",
    confidence: "97.8%",
    status: "Critical",
  },
  {
    id: "P002",
    patient: "Priya",
    disease: "Diabetes",
    confidence: "95.2%",
    status: "Stable",
  },
  {
    id: "P003",
    patient: "Arun",
    disease: "Dengue",
    confidence: "93.6%",
    status: "Observation",
  },
  {
    id: "P004",
    patient: "Meena",
    disease: "Heart Disease",
    confidence: "96.5%",
    status: "Critical",
  },
  {
    id: "P005",
    patient: "Kumar",
    disease: "Tuberculosis",
    confidence: "91.9%",
    status: "Stable",
  },
];

export default function RecentCasesTable() {
  return (
    <div
      style={{
        background: "#0F172A",
        padding: "25px",
        borderRadius: "18px",
        marginTop: "30px",
      }}
    >
      <h2
        style={{
          color: "white",
          marginBottom: "20px",
        }}
      >
        Recent Patient Cases
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          color: "white",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#1E293B",
            }}
          >
            <th style={th}>Patient ID</th>
            <th style={th}>Patient</th>
            <th style={th}>Disease</th>
            <th style={th}>Confidence</th>
            <th style={th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {recentCases.map((row) => (
            <tr key={row.id}>
              <td style={td}>{row.id}</td>
              <td style={td}>{row.patient}</td>
              <td style={td}>{row.disease}</td>
              <td style={td}>{row.confidence}</td>
              <td style={td}>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  padding: "12px",
  textAlign: "left",
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #334155",
};