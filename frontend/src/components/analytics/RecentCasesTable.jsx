import { motion } from "framer-motion";
import { MdArrowForwardIos, MdLocalHospital, MdCheckCircle } from "react-icons/md";
import { Link } from "react-router-dom";

const recentCases = [
  { id: "APEX-8821", patient: "Arthur Pendelton", age: 54, sex: "M", disease: "Pneumonia", icd: "J18.9", confidence: "97.8%", status: "Critical", dept: "Pulmonology", time: "25m ago" },
  { id: "APEX-8819", patient: "Robert MacIntyre", age: 62, sex: "M", disease: "Coronary Heart Dis", icd: "I25.1", confidence: "96.5%", status: "Critical", dept: "Cardiology", time: "1h ago" },
  { id: "APEX-8815", patient: "Eleanor Vance", age: 48, sex: "F", disease: "Type-2 Diabetes", icd: "E11.9", confidence: "95.2%", status: "Stable", dept: "Endocrinology", time: "3h ago" },
  { id: "APEX-8809", patient: "Sofia Ramirez", age: 29, sex: "F", disease: "Dengue Fever", icd: "A90", confidence: "93.6%", status: "Observation", dept: "Infectious Dis", time: "5h ago" },
  { id: "APEX-8802", patient: "David Chen", age: 43, sex: "M", disease: "Pulmonary TB", icd: "A15.0", confidence: "94.0%", status: "Observation", dept: "Chest Medicine", time: "7h ago" },
  { id: "APEX-8798", patient: "Meena Iyer", age: 58, sex: "F", disease: "Asthma Flare-up", icd: "J45.901", confidence: "91.5%", status: "Stable", dept: "Allergy/Airway", time: "10h ago" },
];

const avatarGradients = [
  "linear-gradient(135deg, #0ea5e9, #0284c7)",
  "linear-gradient(135deg, #ef4444, #dc2626)",
  "linear-gradient(135deg, #6366f1, #4f46e5)",
  "linear-gradient(135deg, #8b5cf6, #7c3aed)",
  "linear-gradient(135deg, #f59e0b, #d97706)",
  "linear-gradient(135deg, #10b981, #059669)",
];

const statusConfig = {
  Critical: { bg: "var(--danger-light)", color: "var(--danger)", border: "rgba(239, 68, 68, 0.25)" },
  Observation: { bg: "var(--warning-light)", color: "var(--warning)", border: "rgba(245, 158, 11, 0.25)" },
  Stable: { bg: "var(--success-light)", color: "var(--success)", border: "rgba(16, 185, 129, 0.25)" },
};

export default function RecentCasesTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="card"
      style={{
        overflow: "hidden",
        border: "1px solid var(--border-default)",
        boxShadow: "var(--shadow-md)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between"
        style={{
          padding: "20px 24px 16px",
          borderBottom: "1px solid var(--border-subtle)",
          background: "rgba(255,255,255,0.015)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "var(--radius-sm)",
              background: "rgba(14,165,233,0.1)",
              border: "1px solid rgba(14,165,233,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MdLocalHospital size={20} color="var(--brand-primary)" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="section-title" style={{ fontSize: 16, fontWeight: 800 }}>
                Clinical Diagnostic Encounters
              </h3>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "2px 7px",
                  borderRadius: "var(--radius-full)",
                  background: "rgba(16,185,129,0.1)",
                  color: "var(--success)",
                }}
              >
                Live Feed
              </span>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-tertiary)", marginTop: 2 }}>
              Hospital Inpatient & Ambulatory AI Consultation Logs
            </p>
          </div>
        </div>

        <Link to="/reports" className="btn btn-ghost btn-sm flex items-center gap-1" style={{ fontSize: 12 }}>
          View EHR Records <MdArrowForwardIos size={12} />
        </Link>
      </div>

      {/* Table Head */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2.2fr 1.6fr 1fr 1.2fr 80px",
          padding: "10px 24px",
          background: "rgba(255,255,255,0.02)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        {["Patient Demographics", "Clinical Diagnosis", "Confidence", "Triage Status", "Elapsed"].map((h) => (
          <span key={h} className="section-label" style={{ fontSize: 11 }}>
            {h}
          </span>
        ))}
      </div>

      {/* Rows */}
      {recentCases.map((row, index) => {
        const sConf = statusConfig[row.status] || statusConfig.Stable;
        return (
          <motion.div
            key={row.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + index * 0.05 }}
            style={{
              display: "grid",
              gridTemplateColumns: "2.2fr 1.6fr 1fr 1.2fr 80px",
              alignItems: "center",
              padding: "12px 24px",
              borderBottom: index < recentCases.length - 1 ? "1px solid var(--border-subtle)" : "none",
              transition: "background var(--transition-fast)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(14,165,233,0.035)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            {/* Patient Info */}
            <div className="flex items-center gap-3">
              <div
                className="patient-avatar"
                style={{
                  background: avatarGradients[index % avatarGradients.length],
                  fontSize: 13,
                  fontWeight: 700,
                  width: 34,
                  height: 34,
                }}
              >
                {row.patient.charAt(0)}
              </div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>
                  {row.patient}
                </p>
                <p style={{ fontSize: 11, color: "var(--text-tertiary)" }}>
                  {row.age}y {row.sex} · MRN {row.id}
                </p>
              </div>
            </div>

            {/* Diagnosis + ICD */}
            <div>
              <p style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 600 }}>
                {row.disease}
              </p>
              <div className="flex items-center gap-1.5" style={{ marginTop: 2 }}>
                <span style={{ fontSize: 10, fontFamily: "monospace", color: "var(--brand-primary)", background: "rgba(14,165,233,0.1)", padding: "1px 4px", borderRadius: 3 }}>
                  {row.icd}
                </span>
                <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>
                  · {row.dept}
                </span>
              </div>
            </div>

            {/* Confidence */}
            <div>
              <div className="flex items-center gap-1">
                <MdCheckCircle size={13} color="var(--success)" />
                <span style={{ fontSize: 12, fontWeight: 800, color: "var(--success)" }}>
                  {row.confidence}
                </span>
              </div>
              <div
                style={{
                  height: 4,
                  width: 54,
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 99,
                  marginTop: 4,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: row.confidence,
                    background: "var(--success)",
                    borderRadius: 99,
                  }}
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <span
                className="badge"
                style={{
                  background: sConf.bg,
                  color: sConf.color,
                  border: `1px solid ${sConf.border}`,
                  padding: "3px 8px",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: sConf.color,
                    display: "inline-block",
                    marginRight: 5,
                    boxShadow: `0 0 5px ${sConf.color}`,
                  }}
                />
                {row.status}
              </span>
            </div>

            {/* Time */}
            <p style={{ fontSize: 11, color: "var(--text-tertiary)", fontWeight: 500 }}>
              {row.time}
            </p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
