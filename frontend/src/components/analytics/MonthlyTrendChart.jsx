import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", predictions: 120 },
  { month: "Feb", predictions: 180 },
  { month: "Mar", predictions: 260 },
  { month: "Apr", predictions: 210 },
  { month: "May", predictions: 340 },
  { month: "Jun", predictions: 390 },
  { month: "Jul", predictions: 450 },
  { month: "Aug", predictions: 510 },
  { month: "Sep", predictions: 470 },
  { month: "Oct", predictions: 560 },
  { month: "Nov", predictions: 620 },
  { month: "Dec", predictions: 700 },
];

export default function MonthlyTrendChart() {
  return (
    <div
      style={{
        background: "#0F172A",
        padding: "25px",
        borderRadius: "18px",
        marginTop: "30px",
      }}
    >
      <h2 style={{ color: "white", marginBottom: "20px" }}>
        Monthly AI Predictions
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="predictions"
            stroke="#3B82F6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}