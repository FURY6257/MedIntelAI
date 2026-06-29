import React, { useState } from "react";

export default function Settings() {
  const [hospital, setHospital] = useState("MedIntel AI Hospital");
  const [doctor, setDoctor] = useState("Dr. John Smith");
  const [email, setEmail] = useState("doctor@medintel.ai");
  const [theme, setTheme] = useState("Dark");

  const saveSettings = () => {
    const settings = {
      hospital,
      doctor,
      email,
      theme,
    };

    localStorage.setItem(
      "medintel_settings",
      JSON.stringify(settings)
    );

    alert("Settings saved successfully!");
  };

  return (
    <div
      style={{
        padding: "30px",
        color: "white",
      }}
    >
      <h1>⚙ Settings</h1>

      <div
        style={{
          background: "#0F172A",
          padding: "25px",
          borderRadius: "15px",
          marginTop: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          maxWidth: "700px",
        }}
      >
        <input
          style={inputStyle}
          value={hospital}
          onChange={(e) => setHospital(e.target.value)}
          placeholder="Hospital Name"
        />

        <input
          style={inputStyle}
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          placeholder="Doctor Name"
        />

        <input
          style={inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />

        <select
          style={inputStyle}
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option>Dark</option>
          <option>Light</option>
        </select>

        <button
          onClick={saveSettings}
          style={{
            background: "#2563EB",
            color: "white",
            padding: "14px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #334155",
  background: "#1E293B",
  color: "white",
  fontSize: "15px",
};