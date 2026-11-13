import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MdBusiness,
  MdPerson,
  MdEmail,
  MdPalette,
  MdShield,
  MdNotifications,
  MdSave,
  MdEdit,
} from "react-icons/md";

function SettingsSection({ title, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      style={{ marginBottom: "var(--space-8)" }}
    >
      <p className="section-label" style={{ marginBottom: "var(--space-3)", paddingLeft: 4 }}>
        {title}
      </p>
      <div
        className="card"
        style={{ overflow: "hidden" }}
      >
        {children}
      </div>
    </motion.div>
  );
}

function SettingsRow({ icon, color, label, children, last }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "16px 24px",
        borderBottom: last ? "none" : "1px solid var(--border-subtle)",
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: "var(--radius-sm)",
          background: `${color}15`,
          border: `1px solid ${color}25`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      <div style={{ flex: 1 }}>
        <label
          style={{
            display: "block",
            fontSize: 11,
            fontWeight: 600,
            color: "var(--text-tertiary)",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            marginBottom: 4,
          }}
        >
          {label}
        </label>
        {children}
      </div>
    </div>
  );
}

const getSavedSettings = () => {
  try {
    return JSON.parse(localStorage.getItem("medintel_settings")) || {};
  } catch {
    return {};
  }
};

export default function Settings() {
  const initial = getSavedSettings();
  const [hospital, setHospital] = useState(initial.hospital || "Apex Health & Wellness Medical Center");
  const [doctor, setDoctor] = useState(initial.doctor || "Dr. Sarah Jenkins, MD, FACP");
  const [email, setEmail] = useState(initial.email || "s.jenkins@apexclinical.org");
  const [theme, setTheme] = useState(initial.theme || "Dark");
  const [notifications, setNotifications] = useState(true);
  const [savedMsg, setSavedMsg] = useState(false);

  const saveSettings = () => {
    localStorage.setItem(
      "medintel_settings",
      JSON.stringify({ hospital, doctor, email, theme })
    );
    if (theme === "Light") {
      document.body.classList.add("light-mode");
    } else {
      document.body.classList.remove("light-mode");
    }
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  return (
    <div style={{ maxWidth: 720 }}>
      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card"
        style={{
          padding: "var(--space-8)",
          marginBottom: "var(--space-8)",
          display: "flex",
          alignItems: "center",
          gap: "var(--space-6)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background gradient */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(14,165,233,0.06) 0%, rgba(99,102,241,0.04) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Avatar */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
              color: "#fff",
              boxShadow: "0 8px 24px rgba(14,165,233,0.35)",
              flexShrink: 0,
            }}
          >
            {doctor.charAt(0)}
          </div>
          <button
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: "var(--bg-elevated)",
              border: "2px solid var(--border-default)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <MdEdit size={12} color="var(--text-secondary)" />
          </button>
        </div>

        <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "var(--text-primary)",
              letterSpacing: "-0.03em",
              marginBottom: 4,
            }}
          >
            {doctor}
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)" }}>{email}</p>
          <p style={{ fontSize: 13, color: "var(--text-tertiary)", marginTop: 2 }}>
            {hospital} · Chief Physician
          </p>
        </div>

        <div
          style={{
            padding: "6px 14px",
            background: "rgba(16,185,129,0.1)",
            border: "1px solid rgba(16,185,129,0.25)",
            borderRadius: "var(--radius-full)",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span className="status-dot status-dot-online" />
          <span style={{ fontSize: 12, fontWeight: 600, color: "var(--success)" }}>Active</span>
        </div>
      </motion.div>

      {/* General Settings */}
      <SettingsSection title="General" delay={0.1}>
        <SettingsRow
          icon={<MdBusiness size={20} color="#0ea5e9" />}
          color="#0ea5e9"
          label="Hospital Name"
        >
          <input
            type="text"
            value={hospital}
            onChange={(e) => setHospital(e.target.value)}
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              fontSize: 15,
              color: "var(--text-primary)",
              fontWeight: 500,
              outline: "none",
              padding: 0,
            }}
          />
        </SettingsRow>
        <SettingsRow
          icon={<MdPerson size={20} color="#10b981" />}
          color="#10b981"
          label="Doctor Name"
        >
          <input
            type="text"
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              fontSize: 15,
              color: "var(--text-primary)",
              fontWeight: 500,
              outline: "none",
              padding: 0,
            }}
          />
        </SettingsRow>
        <SettingsRow
          icon={<MdEmail size={20} color="#f59e0b" />}
          color="#f59e0b"
          label="Email Address"
          last
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              fontSize: 15,
              color: "var(--text-primary)",
              fontWeight: 500,
              outline: "none",
              padding: 0,
            }}
          />
        </SettingsRow>
      </SettingsSection>

      {/* Appearance */}
      <SettingsSection title="Appearance" delay={0.2}>
        <SettingsRow
          icon={<MdPalette size={20} color="#8b5cf6" />}
          color="#8b5cf6"
          label="Theme"
          last
        >
          <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
            {["Dark", "Light"].map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                style={{
                  padding: "5px 16px",
                  borderRadius: "var(--radius-full)",
                  fontSize: 13,
                  fontWeight: 600,
                  background: theme === t
                    ? "linear-gradient(135deg, #0ea5e9, #6366f1)"
                    : "rgba(255,255,255,0.05)",
                  color: theme === t ? "#fff" : "var(--text-tertiary)",
                  border: theme === t ? "none" : "1px solid var(--border-subtle)",
                  cursor: "pointer",
                  transition: "all var(--transition-fast)",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </SettingsRow>
      </SettingsSection>

      {/* Notifications */}
      <SettingsSection title="Notifications" delay={0.3}>
        <SettingsRow
          icon={<MdNotifications size={20} color="#ef4444" />}
          color="#ef4444"
          label="Enable Notifications"
          last
        >
          <div
            onClick={() => setNotifications(!notifications)}
            style={{
              width: 44,
              height: 24,
              borderRadius: "var(--radius-full)",
              background: notifications
                ? "linear-gradient(135deg, #0ea5e9, #6366f1)"
                : "rgba(255,255,255,0.1)",
              position: "relative",
              cursor: "pointer",
              transition: "background var(--transition-base)",
              border: "1px solid var(--border-subtle)",
              marginTop: 4,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 2,
                left: notifications ? 22 : 2,
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: "#fff",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                transition: "left var(--transition-base)",
              }}
            />
          </div>
        </SettingsRow>
      </SettingsSection>

      {/* Security */}
      <SettingsSection title="Security" delay={0.4}>
        <SettingsRow
          icon={<MdShield size={20} color="#0ea5e9" />}
          color="#0ea5e9"
          label="Data Encryption"
          last
        >
          <div className="flex items-center gap-2" style={{ marginTop: 4 }}>
            <span className="status-dot status-dot-online" />
            <span style={{ fontSize: 14, color: "var(--success)", fontWeight: 600 }}>
              AES-256 Enabled
            </span>
          </div>
        </SettingsRow>
      </SettingsSection>

      {/* Save */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <button
          onClick={saveSettings}
          className="btn btn-primary btn-full btn-lg"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
        >
          {savedMsg ? (
            <>✓ Saved Successfully</>
          ) : (
            <>
              <MdSave size={20} />
              Save Settings
            </>
          )}
        </button>
      </motion.div>

      {/* Version info */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        style={{
          textAlign: "center",
          fontSize: 12,
          color: "var(--text-muted)",
          marginTop: "var(--space-8)",
        }}
      >
        MedIntelAI v2.1.0 · Enterprise Clinical Intelligence Platform · © 2026
      </motion.p>
    </div>
  );
}