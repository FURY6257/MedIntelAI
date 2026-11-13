import { NavLink, useLocation } from "react-router-dom";
import {
  MdDashboard,
  MdAnalytics,
  MdDescription,
  MdSettings,
  MdPsychology,
  MdHealthAndSafety,
  MdVerifiedUser,
} from "react-icons/md";
import { motion } from "framer-motion";

const menuItems = [
  { title: "Clinical Overview", path: "/", icon: MdDashboard },
  { title: "AI Consultation & Dx", path: "/prediction", icon: MdPsychology },
  { title: "Analytics & Trends", path: "/analytics", icon: MdAnalytics },
  { title: "EHR Patient Reports", path: "/reports", icon: MdDescription },
  { title: "Clinic Settings", path: "/settings", icon: MdSettings },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <nav className="app-sidebar" style={{ padding: "0" }}>
      {/* Clinic Logo & Brand Header */}
      <div
        style={{
          padding: "24px 20px 20px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: "12px",
              background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 60%, #6366f1 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 16px rgba(14,165,233,0.35)",
              flexShrink: 0,
            }}
          >
            <MdHealthAndSafety size={24} color="#fff" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "17px",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                }}
              >
                MedIntel<span style={{ color: "var(--brand-primary)" }}>AI</span>
              </p>
            </div>
            <p
              style={{
                fontSize: "10px",
                color: "var(--text-tertiary)",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginTop: 2,
              }}
            >
              Apex Medical Center
            </p>
          </div>
        </div>

        {/* Accreditation Pill */}
        <div
          style={{
            marginTop: 14,
            padding: "5px 10px",
            borderRadius: "var(--radius-sm)",
            background: "rgba(14,165,233,0.08)",
            border: "1px solid rgba(14,165,233,0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div className="flex items-center gap-1.5">
            <MdVerifiedUser size={13} color="var(--brand-primary)" />
            <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-secondary)" }}>
              JCI ACCREDITED CLINIC
            </span>
          </div>
          <span
            style={{
              fontSize: 9,
              fontWeight: 800,
              background: "var(--brand-primary)",
              color: "#fff",
              padding: "1px 5px",
              borderRadius: 3,
            }}
          >
            NABH
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
        <p className="section-label" style={{ padding: "0 12px", marginBottom: 10 }}>
          Clinical Workstation
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const IconComponent = item.icon;

            return (
              <NavLink
                key={item.title}
                to={item.path}
                style={{ textDecoration: "none" }}
              >
                <motion.div
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "10px 14px",
                    borderRadius: "var(--radius-md)",
                    background: isActive
                      ? "rgba(14, 165, 233, 0.12)"
                      : "transparent",
                    border: isActive
                      ? "1px solid rgba(14, 165, 233, 0.25)"
                      : "1px solid transparent",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                    position: "relative",
                  }}
                >
                  {isActive && (
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: "50%",
                        transform: "translateY(-50%)",
                        width: 3,
                        height: 20,
                        borderRadius: "0 4px 4px 0",
                        background: "linear-gradient(180deg, #0ea5e9, #6366f1)",
                        boxShadow: "0 0 8px rgba(14,165,233,0.5)",
                      }}
                    />
                  )}

                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "var(--radius-sm)",
                      background: isActive
                        ? "rgba(14, 165, 233, 0.2)"
                        : "rgba(255,255,255,0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "all var(--transition-fast)",
                    }}
                  >
                    <IconComponent
                      size={18}
                      color={isActive ? "var(--brand-primary)" : "var(--text-tertiary)"}
                    />
                  </div>

                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                      transition: "color var(--transition-fast)",
                    }}
                  >
                    {item.title}
                  </span>

                  {isActive && (
                    <div
                      style={{
                        marginLeft: "auto",
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "var(--brand-primary)",
                        boxShadow: "0 0 6px var(--brand-primary)",
                      }}
                    />
                  )}
                </motion.div>
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "16px 20px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* AI Status indicator */}
        <div
          style={{
            background: "rgba(16,185,129,0.08)",
            border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: "var(--radius-md)",
            padding: "10px 12px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span className="status-dot status-dot-online glow-pulse" />
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: "var(--success)" }}>
              Diagnostic Engine Online
            </p>
            <p style={{ fontSize: 10, color: "var(--text-tertiary)", marginTop: 1 }}>
              CDSS Model v4.2 · 99.1% Acc
            </p>
          </div>
        </div>

        {/* Doctor Identity */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginTop: 14,
            padding: "0 2px",
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 700,
              color: "#fff",
              flexShrink: 0,
              boxShadow: "0 2px 8px rgba(14,165,233,0.3)",
            }}
          >
            SJ
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "var(--text-primary)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Dr. Sarah Jenkins, MD
            </p>
            <p
              style={{
                fontSize: 10,
                color: "var(--text-tertiary)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Chief of Internal Medicine
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
}
