import React from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", predictions: 120, patients: 95 },
  { month: "Feb", predictions: 180, patients: 145 },
  { month: "Mar", predictions: 260, patients: 210 },
  { month: "Apr", predictions: 210, patients: 170 },
  { month: "May", predictions: 340, patients: 280 },
  { month: "Jun", predictions: 390, patients: 315 },
  { month: "Jul", predictions: 450, patients: 380 },
  { month: "Aug", predictions: 510, patients: 420 },
  { month: "Sep", predictions: 470, patients: 390 },
  { month: "Oct", predictions: 560, patients: 470 },
  { month: "Nov", predictions: 620, patients: 510 },
  { month: "Dec", predictions: 700, patients: 580 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "var(--bg-elevated)",
          padding: "12px 16px",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border-default)",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <p style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", marginBottom: 6 }}>
          {label}
        </p>
        {payload.map((p) => (
          <p key={p.name} style={{ fontSize: 12, color: p.stroke, margin: "2px 0" }}>
            {p.name}: <strong>{p.value.toLocaleString()}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function MonthlyTrendChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="card"
      style={{ padding: "var(--space-6)" }}
    >
      <div className="flex items-center justify-between" style={{ marginBottom: "var(--space-5)" }}>
        <div>
          <h3 className="section-title">Monthly AI Predictions</h3>
          <p style={{ fontSize: 13, color: "var(--text-tertiary)", marginTop: 3 }}>
            Predictions & patient volume trends
          </p>
        </div>
        <div className="flex items-center gap-4">
          {[
            { color: "#0ea5e9", label: "Predictions" },
            { color: "#10b981", label: "Patients" },
          ].map((leg) => (
            <div key={leg.label} className="flex items-center gap-2">
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: leg.color }} />
              <span style={{ fontSize: 12, color: "var(--text-tertiary)", fontWeight: 500 }}>
                {leg.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="predGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="patGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#64748b" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#64748b" }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="predictions"
            name="Predictions"
            stroke="#0ea5e9"
            strokeWidth={2.5}
            fill="url(#predGrad)"
            dot={false}
            activeDot={{ r: 5, fill: "#0ea5e9", stroke: "var(--bg-app)", strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="patients"
            name="Patients"
            stroke="#10b981"
            strokeWidth={2.5}
            fill="url(#patGrad)"
            dot={false}
            activeDot={{ r: 5, fill: "#10b981", stroke: "var(--bg-app)", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}