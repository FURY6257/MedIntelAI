import { useState } from "react";
import PredictionForm from "../components/prediction/PredictionForm";
import UploadMedicalImage from "../components/prediction/UploadMedicalImage";
import PredictionResult from "../components/prediction/PredictionResult";
import DiseaseProbabilityChart from "../components/prediction/DiseaseProbabilityChart";
import { motion } from "framer-motion";
import {
  MdLocalHospital,
  MdVerifiedUser,
  MdHealthAndSafety,
  MdEmergency,
  MdAccessTime,
} from "react-icons/md";

export default function Prediction() {
  const [prediction, setPrediction] = useState(null);

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto" }}>
      {/* Clinic Institutional Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        style={{
          background: "linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(99, 102, 241, 0.05) 50%, rgba(16, 185, 129, 0.04) 100%)",
          border: "1px solid rgba(14, 165, 233, 0.18)",
          borderRadius: "var(--radius-lg)",
          padding: "16px 24px",
          marginBottom: "var(--space-6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div className="flex items-center gap-3">
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "var(--radius-md)",
              background: "linear-gradient(135deg, #0ea5e9, #0284c7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 14px rgba(14, 165, 233, 0.3)",
              flexShrink: 0,
            }}
          >
            <MdLocalHospital size={24} color="#ffffff" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                Apex Clinical Diagnostic & AI Consultation Suite
              </h2>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: "var(--radius-full)",
                  background: "rgba(14,165,233,0.15)",
                  color: "var(--brand-primary)",
                  border: "1px solid rgba(14,165,233,0.3)",
                }}
              >
                STATION #04 · INTAKE
              </span>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-tertiary)", marginTop: 2 }}>
              Hospital System ID: APEX-MED-9021 · Attending Lead: Dr. Sarah Jenkins, MD, FACP
            </p>
          </div>
        </div>

        {/* Reputable Clinic Accreditation Badges */}
        <div className="flex items-center gap-3" style={{ flexWrap: "wrap" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              background: "rgba(255,255,255,0.03)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <MdVerifiedUser size={14} color="var(--success)" />
            <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-secondary)" }}>
              JCI & NABH Accredited
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              background: "rgba(255,255,255,0.03)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <MdHealthAndSafety size={14} color="var(--brand-primary)" />
            <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-secondary)" }}>
              HIPAA & ISO 27001 Secure
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              background: "rgba(16,185,129,0.08)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid rgba(16,185,129,0.2)",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "var(--success)",
                boxShadow: "0 0 6px var(--success)",
              }}
            />
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--success)" }}>
              Diagnostic Engine Active
            </span>
          </div>
        </div>
      </motion.div>

      {/* Main two-column layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 420px",
          gap: "var(--space-6)",
          marginBottom: "var(--space-6)",
          alignItems: "start",
        }}
      >
        <PredictionForm onPredict={setPrediction} />
        <PredictionResult prediction={prediction} />
      </div>

      {/* Bottom two-column layout (Both PACS Imaging and Disease Probability Chart) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-6)",
          alignItems: "start",
        }}
      >
        <UploadMedicalImage />
        <DiseaseProbabilityChart prediction={prediction} />
      </div>
    </div>
  );
}
