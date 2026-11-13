import React from "react";
import { motion } from "framer-motion";
import { MdTrendingUp, MdHealthAndSafety } from "react-icons/md";

export default function DashboardHeader() {
  const hour = new Date().getHours();
  let greeting = "Good Morning";
  let emoji = "🌅";
  if (hour >= 12 && hour < 17) { greeting = "Good Afternoon"; emoji = "☀️"; }
  else if (hour >= 17) { greeting = "Good Evening"; emoji = "🌙"; }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "relative",
        background: "linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(99,102,241,0.06) 50%, rgba(6,12,24,0) 100%)",
        border: "1px solid rgba(14,165,233,0.12)",
        borderRadius: "var(--radius-xl)",
        padding: "32px 36px",
        marginBottom: "var(--space-8)",
        overflow: "hidden",
      }}
    >
      {/* Background decorative elements */}
      <div
        style={{
          position: "absolute",
          top: -60,
          right: -60,
          width: 240,
          height: 240,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -40,
          right: 120,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="flex items-center justify-between">
        <div>
          <p
            style={{
              fontSize: 14,
              color: "var(--text-tertiary)",
              fontWeight: 500,
              marginBottom: 8,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span>{emoji}</span>
            {greeting}, Doctor
          </p>
          <h2
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: "var(--text-primary)",
              letterSpacing: "-0.04em",
              lineHeight: 1.15,
              marginBottom: 10,
            }}
          >
            Welcome to your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Clinical Dashboard
            </span>
          </h2>
          <p
            style={{
              fontSize: 14,
              color: "var(--text-secondary)",
              fontWeight: 400,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <MdTrendingUp size={15} color="var(--success)" />
            All systems operational · Last updated just now
          </p>
        </div>

        {/* AI badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            padding: "20px 28px",
            background: "rgba(14,165,233,0.08)",
            border: "1px solid rgba(14,165,233,0.2)",
            borderRadius: "var(--radius-xl)",
          }}
        >
          <div
            className="glow-pulse"
            style={{
              width: 56,
              height: 56,
              borderRadius: "16px",
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MdHealthAndSafety size={28} color="#fff" />
          </div>
          <div style={{ textAlign: "center" }}>
            <p
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: "var(--brand-primary)",
                letterSpacing: "-0.04em",
              }}
            >
              98.4%
            </p>
            <p style={{ fontSize: 11, color: "var(--text-tertiary)", fontWeight: 500 }}>
              AI Accuracy
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}