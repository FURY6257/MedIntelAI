import React from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Cell,
} from "recharts";

const data = [
  { age: "0–18", patients: 85 },
  { age: "19–30", patients: 210 },
  { age: "31–45", patients: 320 },
  { age: "46–60", patients: 250 },
  { age: "60+", patients: 180 },
];

const COLORS = ["#0ea5e9", "#6366f1", "#10b981", "#f59e0b", "#8b5cf6"];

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
        <p style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
          Age {label}
        </p>
        <p style={{ fontSize: 12, color: "var(--success)", fontWeight: 600 }}>
          {payload[0].value} patients
        </p>
      </div>
    );
  }
  return null;
};

export default function AgeDistributionChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="card"
      style={{ padding: "var(--space-6)" }}
    >
      <div style={{ marginBottom: "var(--space-5)" }}>
        <h3 className="section-title">Patient Age Distribution</h3>
        <p style={{ fontSize: 13, color: "var(--text-tertiary)", marginTop: 3 }}>
          Patient count by age group
        </p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 4" stroke="var(--border-subtle)" vertical={false} />
          <XAxis
            dataKey="age"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "var(--text-tertiary)" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "var(--text-tertiary)" }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--border-subtle)" }} />
          <Bar dataKey="patients" radius={[6, 6, 0, 0]} maxBarSize={48}>
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}