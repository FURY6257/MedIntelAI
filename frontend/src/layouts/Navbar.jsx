import React from "react";
import { MdNotifications } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  return (
    <header
      style={{
        height: "80px",
        background: "#0F172A",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 35px",
      }}
    >
      <div>
        <h2
          style={{
            color: "white",
            margin: 0,
            fontWeight: 700,
          }}
        >
          MedIntel AI
        </h2>

        <p
          style={{
            color: "#94A3B8",
            margin: 0,
            fontSize: "14px",
          }}
        >
          Enterprise Clinical Decision Support Platform
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "22px",
          color: "white",
        }}
      >
        <MdNotifications
          size={24}
          color="#60A5FA"
        />

        <FaUserCircle
          size={34}
          color="#38BDF8"
        />
      </div>
    </header>
  );
}