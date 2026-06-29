import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { age: "0-18", patients: 85 },
  { age: "19-30", patients: 210 },
  { age: "31-45", patients: 320 },
  { age: "46-60", patients: 250 },
  { age: "60+", patients: 180 },
];

export default function AgeDistributionChart() {
  return (
    <div
      style={{
        background: "#0F172A",
        padding: "25px",
        borderRadius: "18px",
        marginTop: "30px",
      }}
    >
      <h2
        style={{
          color: "white",
          marginBottom: "20px",
        }}
      >
        Patient Age Distribution
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="age" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="patients"
            fill="#22C55E"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}