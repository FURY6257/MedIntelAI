import { NavLink, useLocation } from "react-router-dom";
import React from "react";
import {
  MdDashboard,
  MdAnalytics,
  MdDescription,
  MdSettings,
  MdHealthAndSafety,
  MdPsychology,
} from "react-icons/md";

import { FaRobot } from "react-icons/fa";

const menuItems = [
  {
    title: "Dashboard",
    path: "/",
    icon: <MdDashboard />,
  },
  {
    title: "AI Prediction",
    path: "/prediction",
    icon: <MdPsychology />,
  },
  {
    title: "Clinical Analytics",
    path: "/analytics",
    icon: <MdAnalytics />,
  },
  {
    title: "Patient Reports",
    path: "/reports",
    icon: <MdDescription />,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: <MdSettings />,
  },
];

export default function Sidebar() {
const location = useLocation();
  return (

    <aside
      style={{
        width: "280px",
        minHeight: "100vh",
        background: "#081120",
        color: "white",
        borderRight: "1px solid rgba(255,255,255,.08)",
        display: "flex",
        flexDirection: "column",
        padding: "30px",
        boxSizing: "border-box",
      }}
    >

      <div
        style={{
          textAlign: "center",
          marginBottom: "45px",
        }}
      >

        <div
          style={{
            width: "75px",
            height: "75px",
            margin: "auto",
            borderRadius: "18px",
            background:
              "linear-gradient(135deg,#2563EB,#06B6D4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow:
              "0 20px 45px rgba(37,99,235,.40)",
          }}
        >

          <MdHealthAndSafety
            size={42}
            color="white"
          />

        </div>

        <h2
          style={{
            marginTop: "18px",
            marginBottom: "6px",
            fontWeight: 700,
          }}
        >
          MedIntel AI
        </h2>

        <p
          style={{
            color: "#94A3B8",
            fontSize: "13px",
            lineHeight: "22px",
          }}
        >
          Enterprise Clinical
          <br />
          Decision Support Platform
        </p>

      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
                {menuItems.map((item) => (
                 <NavLink
                      key={item.title}
                      to={item.path}
                      style={{ textDecoration: "none" }}
>
          <button
            key={item.title}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              padding: "16px 18px",
              border: "none",
              borderRadius: "14px",
              cursor: "pointer",
              color: "white",
              fontSize: "16px",
              fontWeight: 600,
              textAlign: "left",
              background:
                  location.pathname === item.path
                  ? "linear-gradient(90deg,#2563EB,#0EA5E9)"  : "transparent",
                 transition: "all .3s ease",
            }}
            onMouseEnter={(e) => {
              if (location.pathname !== item.path) {
                e.currentTarget.style.background = "#172554";
              }
            }}
            onMouseLeave={(e) => {
              if (location.pathname !== item.path) {
                e.currentTarget.style.background = "transparent";
              }
            }}
          >
            <span
              style={{
                fontSize: "22px",
              }}
            >
              {item.icon}
            </span>

            {item.title}
          </button>
          </NavLink>
        ))}

      </div>

      <div
        style={{
          marginTop: "auto",
          paddingTop: "30px",
          borderTop: "1px solid rgba(255,255,255,.08)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: "#22C55E",
            margin: "0 auto 10px auto",
            boxShadow: "0 0 12px #22C55E",
          }}
        />

        <p
          style={{
            color: "#CBD5E1",
            fontSize: "14px",
            marginBottom: "4px",
          }}
        >
          AI Engine Online
        </p>

        <p
          style={{
            color: "#64748B",
            fontSize: "12px",
          }}
        >
          MedIntel AI v1.0
        </p>
      </div>

    </aside>

  );
}