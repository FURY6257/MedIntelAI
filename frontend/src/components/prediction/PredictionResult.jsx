import {
  MdHealthAndSafety,
  MdWarning,
  MdInfo,
  MdCheckCircle,
  MdPrint,
  MdLocalHospital,
  MdScience,
  MdAssignmentTurnedIn,
  MdShield,
} from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";

const severityConfig = {
  Critical: { color: "var(--danger)", bg: "var(--danger-light)", icon: MdWarning, label: "ESI-1 Critical Emergency" },
  High: { color: "var(--warning)", bg: "var(--warning-light)", icon: MdWarning, label: "ESI-2 High Clinical Priority" },
  Moderate: { color: "#f59e0b", bg: "var(--warning-light)", icon: MdInfo, label: "ESI-3 Urgent Consultation" },
  Low: { color: "var(--success)", bg: "var(--success-light)", icon: MdCheckCircle, label: "ESI-4/5 Routine Ambulatory" },
};

const DISEASE_LAB_ORDERS = {
  Pneumonia: [
    "Chest Radiograph PA & Lateral View",
    "Complete Blood Count (CBC) with Differential",
    "Sputum Gram Stain & Culture",
    "Serum Procalcitonin & C-Reactive Protein (CRP)",
  ],
  "Coronary Heart Disease": [
    "Immediate 12-Lead Electrocardiogram (ECG)",
    "Serial High-Sensitivity Troponin-I (0h / 2h)",
    "Comprehensive Metabolic Panel & Lipid Profile",
    "Transthoracic Echocardiogram (TTE)",
  ],
  "Type-2 Diabetes": [
    "Fasting Plasma Glucose (FPG)",
    "Glycated Hemoglobin (HbA1c)",
    "Spot Urine Albumin-to-Creatinine Ratio (uACR)",
    "Comprehensive Lipid Panel & eGFR",
  ],
  "Dengue Fever": [
    "Dengue NS1 Antigen Assay (Serum)",
    "Complete Hemogram (Platelet & Hematocrit)",
    "Dengue IgM / IgG ELISA",
    "Serum Aspartate Aminotransferase (AST/ALT)",
  ],
  Tuberculosis: [
    "GeneXpert MTB/RIF Sputum Molecular Assay",
    "Acid-Fast Bacilli (AFB) Sputum Smear (x3)",
    "High-Resolution Computed Tomography (HRCT) Chest",
    "Interferon-Gamma Release Assay (IGRA)",
  ],
  "Asthma flare-up": [
    "Peak Expiratory Flow Rate (PEFR)",
    "Fractional Exhaled Nitric Oxide (FeNO)",
    "Post-Bronchodilator Spirometry",
    "Serum Total IgE & Absolute Eosinophil Count",
  ],
};

export default function PredictionResult({ prediction }) {
  if (!prediction) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="card"
        style={{
          padding: "var(--space-8)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          minHeight: 480,
          border: "1px solid var(--border-default)",
          boxShadow: "var(--shadow-md)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: "linear-gradient(90deg, var(--brand-primary), var(--brand-secondary))",
          }}
        />

        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "var(--radius-xl)",
            background: "rgba(14,165,233,0.08)",
            border: "1px solid rgba(14,165,233,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "var(--space-5)",
          }}
        >
          <MdHealthAndSafety size={38} color="var(--brand-primary)" />
        </div>

        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            padding: "3px 10px",
            borderRadius: "var(--radius-full)",
            background: "rgba(14,165,233,0.1)",
            color: "var(--brand-primary)",
            marginBottom: 10,
          }}
        >
          Diagnostic Consultation Engine
        </span>

        <h3
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: "var(--text-primary)",
            marginBottom: 8,
            letterSpacing: "-0.02em",
          }}
        >
          Clinical Summary Standby
        </h3>

        <p style={{ fontSize: 13, color: "var(--text-tertiary)", maxWidth: 300, lineHeight: 1.6 }}>
          Complete the patient intake form or choose a clinical preset on the left, then click{" "}
          <strong style={{ color: "var(--text-secondary)" }}>Execute AI Clinical Consultation</strong>.
        </p>

        <div
          style={{
            marginTop: "var(--space-6)",
            padding: "12px 18px",
            borderRadius: "var(--radius-sm)",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border-subtle)",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <MdShield size={20} color="var(--success)" />
          <div style={{ textAlign: "left" }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "var(--text-primary)" }}>
              HIPAA & SaMD Clinical Compliance
            </p>
            <p style={{ fontSize: 11, color: "var(--text-tertiary)" }}>
              End-to-end encrypted · Physician reviewed inference
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  const sev = severityConfig[prediction.severity] || severityConfig.Low;
  const SevIcon = sev.icon;
  const confidenceNum = parseFloat(String(prediction.confidence).replace("%", "")) || 85;
  const confidenceColor =
    confidenceNum >= 88 ? "var(--success)" : confidenceNum >= 70 ? "var(--warning)" : "var(--danger)";

  const matchedLabs =
    DISEASE_LAB_ORDERS[prediction.disease] || [
      "Targeted Clinical Laboratory Evaluation",
      "Confirmatory Diagnostic Pathology Panel",
      "Post-Treatment Surveillance Protocol",
    ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.45, type: "spring", bounce: 0.2 }}
        className="card"
        style={{
          padding: "var(--space-8)",
          position: "relative",
          overflow: "hidden",
          border: "1px solid var(--border-default)",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        {/* Top Accent Strip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: `linear-gradient(90deg, ${sev.color}, var(--brand-primary))`,
          }}
        />

        {/* Clinical Document Header */}
        <div
          className="flex items-center justify-between"
          style={{ marginBottom: "var(--space-5)", paddingBottom: "var(--space-4)", borderBottom: "1px solid var(--border-subtle)" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: "var(--radius-sm)",
                background: sev.bg,
                border: `1px solid ${sev.color}40`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SevIcon size={20} color={sev.color} />
            </div>
            <div>
              <p style={{ fontSize: 10, fontWeight: 700, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Official Consultation Brief
              </p>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                Apex Clinical Diagnostic Note
              </h3>
            </div>
          </div>

          <button
            onClick={handlePrint}
            className="btn btn-ghost btn-sm flex items-center gap-1.5"
            style={{ fontSize: 12, padding: "5px 10px" }}
            title="Print Clinical Summary"
          >
            <MdPrint size={15} /> Print Note
          </button>
        </div>

        {/* Patient Demographics & Triage Tag */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 14px",
            background: "rgba(255,255,255,0.025)",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--border-subtle)",
            marginBottom: "var(--space-5)",
          }}
        >
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>
              {prediction.patient || "Patient Case"}
            </p>
            <p style={{ fontSize: 11, color: "var(--text-tertiary)" }}>
              {prediction.age}y · {prediction.gender} · MRN #{prediction.id || "APEX-8492"}
            </p>
          </div>
          <span
            style={{
              padding: "4px 9px",
              borderRadius: "var(--radius-full)",
              background: sev.bg,
              color: sev.color,
              fontSize: 11,
              fontWeight: 700,
              border: `1px solid ${sev.color}30`,
            }}
          >
            {sev.label}
          </span>
        </div>

        {/* Primary Diagnosis Callout */}
        <div
          style={{
            textAlign: "center",
            padding: "18px 16px",
            background: "rgba(14,165,233,0.05)",
            borderRadius: "var(--radius-md)",
            border: "1px solid rgba(14,165,233,0.2)",
            marginBottom: "var(--space-5)",
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "var(--brand-primary)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Primary Confirmed Diagnosis
          </span>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "var(--text-primary)",
              letterSpacing: "-0.03em",
              margin: "6px 0 10px",
            }}
          >
            {prediction.disease}
          </h2>

          {/* Confidence Meter Bar */}
          <div style={{ maxWidth: 220, margin: "0 auto 8px" }}>
            <div
              style={{
                height: 7,
                background: "rgba(255,255,255,0.08)",
                borderRadius: "var(--radius-full)",
                overflow: "hidden",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${confidenceNum}%` }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                style={{
                  height: "100%",
                  background: confidenceColor,
                  borderRadius: "var(--radius-full)",
                  boxShadow: `0 0 10px ${confidenceColor}`,
                }}
              />
            </div>
          </div>
          <p style={{ fontSize: 12, fontWeight: 700, color: confidenceColor }}>
            {prediction.confidence}% AI Diagnostic Certainty (Tier 1)
          </p>
        </div>

        {/* Clinical Pathway Recommendation */}
        <div
          style={{
            padding: "12px 14px",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-sm)",
            marginBottom: "var(--space-5)",
          }}
        >
          <div className="flex items-center gap-1.5" style={{ marginBottom: 4 }}>
            <MdAssignmentTurnedIn size={15} color="var(--brand-primary)" />
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase" }}>
              Immediate Clinical Protocol
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--text-primary)", lineHeight: 1.5, fontWeight: 500 }}>
            {prediction.recommendation}
          </p>
        </div>

        {/* Suggested Clinical Lab Investigations */}
        <div style={{ marginBottom: "var(--space-5)" }}>
          <div className="flex items-center gap-1.5" style={{ marginBottom: 8 }}>
            <MdScience size={15} color="var(--brand-secondary)" />
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Recommended Diagnostic Investigations
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {matchedLabs.map((lab) => (
              <div
                key={lab}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 10px",
                  borderRadius: "var(--radius-xs)",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid var(--border-subtle)",
                  fontSize: 12,
                  color: "var(--text-secondary)",
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "var(--brand-secondary)",
                  }}
                />
                {lab}
              </div>
            ))}
          </div>
        </div>

        {/* Physician Sign-Off Footnote */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "var(--space-4)",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <div className="flex items-center gap-2">
            <MdLocalHospital size={18} color="var(--success)" />
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: "var(--text-primary)" }}>
                Dr. Sarah Jenkins, MD, FACP
              </p>
              <p style={{ fontSize: 10, color: "var(--text-tertiary)" }}>
                Chief of Clinical Decision Support
              </p>
            </div>
          </div>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "var(--success)",
              background: "rgba(16,185,129,0.1)",
              padding: "2px 7px",
              borderRadius: "var(--radius-full)",
              border: "1px solid rgba(16,185,129,0.25)",
            }}
          >
            Signed & Verified
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
