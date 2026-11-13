import React from "react";
import { motion } from "framer-motion";
import { MdFileDownload, MdDateRange } from "react-icons/md";

export default function AnalyticsHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex items-center justify-between"
      style={{
        marginBottom: "var(--space-6)",
        padding: "20px 28px",
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-xl)",
      }}
    >
      <div>
        <h2
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: "var(--text-primary)",
            letterSpacing: "-0.04em",
            marginBottom: 6,
          }}
        >
          Clinical{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Analytics
          </span>
        </h2>
        <p style={{ fontSize: 13, color: "var(--text-tertiary)" }}>
          AI-powered hospital analytics and disease insights · Updated in real-time
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          className="btn btn-secondary btn-sm flex items-center gap-2"
        >
          <MdDateRange size={16} />
          This Month
        </button>
        <button
          className="btn btn-primary btn-sm flex items-center gap-2"
        >
          <MdFileDownload size={16} />
          Export Report
        </button>
      </div>
    </motion.div>
  );
}