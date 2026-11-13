import React from "react";
import { motion } from "framer-motion";
import { MdTrendingUp, MdTrendingDown } from "react-icons/md";

const cardConfigs = [
  {
    gradient: "linear-gradient(135deg, #0ea5e9, #0284c7)",
    glow: "rgba(14, 165, 233, 0.25)",
    iconBg: "rgba(255,255,255,0.15)",
    shine: "rgba(255,255,255,0.08)",
    trend: "+12%",
    trendUp: true,
  },
  {
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    glow: "rgba(16, 185, 129, 0.25)",
    iconBg: "rgba(255,255,255,0.15)",
    shine: "rgba(255,255,255,0.08)",
    trend: "+8.5%",
    trendUp: true,
  },
  {
    gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
    glow: "rgba(245, 158, 11, 0.25)",
    iconBg: "rgba(255,255,255,0.15)",
    shine: "rgba(255,255,255,0.08)",
    trend: "+3.2%",
    trendUp: true,
  },
  {
    gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
    glow: "rgba(139, 92, 246, 0.25)",
    iconBg: "rgba(255,255,255,0.15)",
    shine: "rgba(255,255,255,0.08)",
    trend: "-5%",
    trendUp: false,
  },
];

export default function StatCard({ title, value, icon, index = 0 }) {
  const cfg = cardConfigs[index % cardConfigs.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: index * 0.1, type: "spring", bounce: 0.3 }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        background: cfg.gradient,
        borderRadius: "var(--radius-xl)",
        padding: "24px",
        minHeight: 160,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: `0 8px 32px ${cfg.glow}, inset 0 1px 0 rgba(255,255,255,0.12)`,
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        transition: "box-shadow var(--transition-base)",
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          top: -32,
          right: -32,
          width: 128,
          height: 128,
          borderRadius: "50%",
          background: cfg.shine,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -20,
          left: -20,
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: cfg.shine,
          pointerEvents: "none",
        }}
      />

      {/* Top row: icon + trend */}
      <div className="flex items-center justify-between" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "var(--radius-md)",
            background: cfg.iconBg,
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            color: "#fff",
          }}
        >
          {icon}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(8px)",
            padding: "4px 10px",
            borderRadius: "var(--radius-full)",
          }}
        >
          {cfg.trendUp ? (
            <MdTrendingUp size={14} color="#fff" />
          ) : (
            <MdTrendingDown size={14} color="#fff" />
          )}
          <span style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>
            {cfg.trend}
          </span>
        </div>
      </div>

      {/* Bottom: value + title */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <h2
          style={{
            margin: 0,
            fontSize: "34px",
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-0.05em",
            lineHeight: 1,
            marginBottom: 6,
          }}
        >
          {value}
        </h2>
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            fontWeight: 500,
            color: "rgba(255,255,255,0.8)",
            letterSpacing: "0.01em",
          }}
        >
          {title}
        </p>
      </div>
    </motion.div>
  );
}