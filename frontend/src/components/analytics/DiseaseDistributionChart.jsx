import React from "react";
import { motion } from "framer-motion";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Pneumonia", value: 120 },
  { name: "Diabetes", value: 95 },
  { name: "Heart Disease", value: 70 },
  { name: "Dengue", value: 60 },
  { name: "Tuberculosis", value: 45 },
];

const COLORS = ["#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];
const GLOW = ["#0ea5e930", "#10b98130", "#f59e0b30", "#ef444430", "#8b5cf630"];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const item = payload[0];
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
        <p style={{ fontSize: 14, fontWeight: 700, color: item.payload.fill, margin: 0 }}>
          {item.name}
        </p>
        <p style={{ fontSize: 13, color: "var(--text-tertiary)", margin: "4px 0 0" }}>
          {item.value} cases
        </p>
      </div>
    );
  }
  return null;
};

export default function DiseaseDistributionChart() {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="card"
      style={{ padding: "var(--space-6)" }}
    >
      <div style={{ marginBottom: "var(--space-5)" }}>
        <h3 className="section-title">Disease Distribution</h3>
        <p style={{ fontSize: 13, color: "var(--text-tertiary)", marginTop: 3 }}>
          Breakdown of diagnosed conditions
        </p>
      </div>

      <div style={{ display: "flex", gap: "var(--space-6)", alignItems: "center" }}>
        {/* Pie */}
        <ResponsiveContainer width={220} height={220}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={95}
              innerRadius={55}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend with bars */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          {data.map((item, i) => (
            <div key={item.name}>
              <div className="flex items-center justify-between" style={{ marginBottom: 5 }}>
                <div className="flex items-center gap-2">
                  <div
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      background: COLORS[i],
                      boxShadow: `0 0 6px ${COLORS[i]}`,
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500 }}>
                    {item.name}
                  </span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: COLORS[i] }}>
                  {((item.value / total) * 100).toFixed(0)}%
                </span>
              </div>
              <div
                style={{
                  height: 4,
                  background: "var(--border-strong)",
                  borderRadius: "var(--radius-full)",
                  overflow: "hidden",
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.value / total) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                  style={{
                    height: "100%",
                    background: COLORS[i],
                    borderRadius: "var(--radius-full)",
                    boxShadow: `0 0 6px ${COLORS[i]}`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}