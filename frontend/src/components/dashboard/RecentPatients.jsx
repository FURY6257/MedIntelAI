import React from "react";
import { motion } from "framer-motion";
import { MdArrowForwardIos } from "react-icons/md";

const patients = [
  { id: "P1001", name: "Rahul Kumar", disease: "Pneumonia", status: "Stable", age: 34, gender: "M", time: "2h ago" },
  { id: "P1002", name: "Priya Sharma", disease: "Type-2 Diabetes", status: "Critical", age: 52, gender: "F", time: "4h ago" },
  { id: "P1003", name: "Arjun Patel", disease: "Hypertension", status: "Stable", age: 47, gender: "M", time: "6h ago" },
  { id: "P1004", name: "Sneha Reddy", disease: "COVID-19", status: "Observation", age: 28, gender: "F", time: "8h ago" },
  { id: "P1005", name: "Mohammed Ali", disease: "Tuberculosis", status: "Stable", age: 39, gender: "M", time: "12h ago" },
];

const avatarGradients = [
  "linear-gradient(135deg, #0ea5e9, #6366f1)",
  "linear-gradient(135deg, #10b981, #059669)",
  "linear-gradient(135deg, #f59e0b, #d97706)",
  "linear-gradient(135deg, #8b5cf6, #7c3aed)",
  "linear-gradient(135deg, #ef4444, #dc2626)",
];

const statusConfig = {
  Critical: { bg: "var(--danger-light)", color: "var(--danger)", dot: "var(--danger)" },
  Stable: { bg: "var(--success-light)", color: "var(--success)", dot: "var(--success)" },
  Observation: { bg: "var(--warning-light)", color: "var(--warning)", dot: "var(--warning)" },
};

export default function RecentPatients() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="card"
      style={{ marginTop: "var(--space-6)", overflow: "hidden" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between"
        style={{ padding: "20px 24px 16px", borderBottom: "1px solid var(--border-subtle)" }}
      >
        <div>
          <h3 className="section-title">Recent Patients</h3>
          <p style={{ fontSize: 12, color: "var(--text-tertiary)", marginTop: 3 }}>
            Latest AI-assisted diagnoses
          </p>
        </div>
        <button
          className="btn btn-ghost btn-sm"
          style={{ display: "flex", alignItems: "center", gap: 4 }}
        >
          View All
          <MdArrowForwardIos size={12} />
        </button>
      </div>

      {/* Table Header */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1.5fr 1fr 80px",
          padding: "10px 24px",
          background: "rgba(255,255,255,0.02)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        {["Patient", "Diagnosis", "Status", "Time"].map((h) => (
          <span key={h} className="section-label">{h}</span>
        ))}
      </div>

      {/* Rows */}
      <div>
        {patients.map((patient, index) => {
          const sConfig = statusConfig[patient.status] || statusConfig.Stable;
          return (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.07 }}
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1.5fr 1fr 80px",
                alignItems: "center",
                padding: "14px 24px",
                borderBottom:
                  index < patients.length - 1
                    ? "1px solid var(--border-subtle)"
                    : "none",
                cursor: "pointer",
                transition: "background var(--transition-fast)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.025)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            >
              {/* Patient */}
              <div className="flex items-center gap-3">
                <div
                  className="patient-avatar"
                  style={{ background: avatarGradients[index % avatarGradients.length] }}
                >
                  {patient.name.charAt(0)}
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
                    {patient.name}
                  </p>
                  <p style={{ fontSize: 12, color: "var(--text-tertiary)" }}>
                    {patient.id} · Age {patient.age} · {patient.gender === "M" ? "Male" : "Female"}
                  </p>
                </div>
              </div>

              {/* Diagnosis */}
              <p style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500 }}>
                {patient.disease}
              </p>

              {/* Status */}
              <span
                className="badge"
                style={{
                  background: sConfig.bg,
                  color: sConfig.color,
                  border: `1px solid ${sConfig.color}20`,
                  alignSelf: "center",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: sConfig.dot,
                    display: "inline-block",
                    marginRight: 6,
                    boxShadow: `0 0 6px ${sConfig.dot}`,
                  }}
                />
                {patient.status}
              </span>

              {/* Time */}
              <p style={{ fontSize: 12, color: "var(--text-tertiary)" }}>{patient.time}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}