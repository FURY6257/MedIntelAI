import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  MdNotifications,
  MdSearch,
  MdKeyboardArrowRight,
  MdLocalHospital,
} from "react-icons/md";
import { motion } from "framer-motion";

const pageMeta = {
  "/": {
    title: "Clinical Command Center",
    crumb: "Dashboard",
    description: "Real-time patient insights & AI analytics",
  },
  "/prediction": {
    title: "AI Clinical Consultation & Differential Dx",
    crumb: "Diagnostic Suite",
    description: "Multi-condition probability inference & PACS workstation",
  },
  "/analytics": {
    title: "Epidemiological Analytics & Trends",
    crumb: "Analytics",
    description: "Clinical caseload metrics, demographic distributions & trends",
  },
  "/reports": {
    title: "Electronic Health Records (EHR) & Clinical Notes",
    crumb: "EHR Reports",
    description: "Authenticated diagnostic summaries, PDF exports & case records",
  },
  "/settings": {
    title: "Hospital & Diagnostic Platform Settings",
    crumb: "Settings",
    description: "Configure clinic profile, credentials, and CDSS parameters",
  },
};

export default function Navbar() {
  const location = useLocation();
  const meta = pageMeta[location.pathname] || pageMeta["/"];
  const [notifCount] = useState(2);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="app-topbar">
      {/* Left — Breadcrumb + Title */}
      <div style={{ flex: 1, minWidth: 260 }}>
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5" style={{ marginBottom: 4 }}>
          <div className="flex items-center gap-1">
            <MdLocalHospital size={13} color="var(--brand-primary)" />
            <span
              style={{
                fontSize: 11,
                color: "var(--text-tertiary)",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              Apex Health System
            </span>
          </div>
          <MdKeyboardArrowRight size={13} color="var(--text-muted)" />
          <span
            style={{
              fontSize: 11,
              color: "var(--brand-primary)",
              fontWeight: 700,
            }}
          >
            {meta.crumb}
          </span>
        </div>

        {/* Page Title */}
        <motion.h1
          key={location.pathname}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          style={{
            fontSize: "19px",
            fontWeight: 800,
            color: "var(--text-primary)",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          {meta.title}
        </motion.h1>
      </div>

      {/* Center — Search EHR */}
      <div
        style={{
          flex: "0 0 320px",
          position: "relative",
        }}
      >
        <MdSearch
          size={18}
          color="var(--text-muted)"
          style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
          }}
        />
        <input
          type="text"
          placeholder="Search patient MRN, condition, lab..."
          className="med-input"
          style={{
            paddingLeft: 38,
            paddingTop: 8,
            paddingBottom: 8,
            fontSize: 12,
            height: 38,
            borderRadius: "var(--radius-md)",
          }}
        />
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-3" style={{ marginLeft: 20 }}>
        {/* Date */}
        <span
          style={{
            fontSize: 11,
            color: "var(--text-tertiary)",
            fontWeight: 600,
            whiteSpace: "nowrap",
            padding: "5px 10px",
            borderRadius: "var(--radius-sm)",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          {today}
        </span>

        {/* Notification Bell */}
        <button
          className="btn-icon btn-ghost"
          style={{
            position: "relative",
            width: 36,
            height: 36,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "var(--radius-sm)",
            background: "var(--bg-elevated)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <MdNotifications size={18} color="var(--text-secondary)" />
          {notifCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: 5,
                right: 5,
                width: 7,
                height: 7,
                background: "var(--danger)",
                borderRadius: "50%",
                border: "1.5px solid var(--bg-app)",
                boxShadow: "0 0 6px var(--danger)",
              }}
            />
          )}
        </button>

        {/* Clinic Physician Avatar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "4px 8px 4px 4px",
            borderRadius: "var(--radius-full)",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid var(--border-subtle)",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 800,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            SJ
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-primary)", paddingRight: 4 }}>
            Dr. Jenkins
          </span>
        </div>
      </div>
    </header>
  );
}
