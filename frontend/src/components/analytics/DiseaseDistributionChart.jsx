import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Pneumonia", value: 120 },
  { name: "Diabetes", value: 95 },
  { name: "Heart Disease", value: 70 },
  { name: "Dengue", value: 60 },
  { name: "Tuberculosis", value: 45 },
];

const COLORS = [
  "#3B82F6",
  "#22C55E",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

export default function DiseaseDistributionChart() {
  return (
    <div
      style={{
        background: "#0F172A",
        borderRadius: "18px",
        padding: "25px",
        marginTop: "30px",
      }}
    >
      <h2 style={{ color: "white" }}>
        Disease Distribution
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}