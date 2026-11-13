import React, { useState } from "react";
import Chart from "react-apexcharts";
import { motion } from "framer-motion";

const periodData = {
  "7D": [120, 150, 178, 220, 210, 258, 302],
  "1M": [1200, 1450, 1780, 2200, 2100, 2580, 3020, 2870, 3150, 2940, 3380, 3200, 2900, 3100, 2800, 3300, 3500, 3200, 2950, 3400, 3100, 3600, 3250, 2980, 3420, 3180, 2890, 3250, 3100, 2750],
  "3M": [8500, 9200, 11000, 10500, 12000, 13500, 12800, 14200, 13600, 15000, 14400, 16200],
};
const categories = {
  "7D": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  "1M": Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
  "3M": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].slice(0, 12),
};

export default function PatientChart() {
  const [period, setPeriod] = useState("7D");

  const options = {
    chart: {
      toolbar: { show: false },
      background: "transparent",
      fontFamily: "Inter, sans-serif",
      animations: { enabled: true, easing: "easeinout", speed: 500 },
      sparkline: { enabled: false },
    },
    theme: { mode: "dark" },
    grid: {
      borderColor: "rgba(255,255,255,0.05)",
      strokeDashArray: 4,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
      padding: { left: 0, right: 0, top: 0, bottom: 0 },
    },
    xaxis: {
      categories: categories[period],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: "#64748b", fontSize: "12px", fontWeight: 500 },
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#64748b", fontSize: "12px" },
      },
    },
    stroke: {
      curve: "smooth",
      width: 3,
      lineCap: "round",
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        shadeIntensity: 0.5,
        gradientToColors: ["#6366f1"],
        inverseColors: false,
        opacityFrom: 0.3,
        opacityTo: 0.0,
        stops: [0, 100],
      },
    },
    colors: ["#0ea5e9"],
    markers: {
      size: 0,
      hover: { size: 6, sizeOffset: 3 },
      colors: ["#0ea5e9"],
      strokeColors: "#111d35",
      strokeWidth: 2,
    },
    tooltip: {
      theme: "dark",
      style: { fontSize: "13px", fontFamily: "Inter" },
      y: {
        formatter: (val) => `${val.toLocaleString()} patients`,
      },
    },
    dataLabels: { enabled: false },
  };

  const series = [{ name: "Patients", data: periodData[period] }];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="card"
      style={{ padding: "var(--space-6)", marginTop: "var(--space-6)" }}
    >
      <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
        <div>
          <h3 className="section-title">Patient Volume Trends</h3>
          <p style={{ fontSize: 13, color: "var(--text-tertiary)", marginTop: 3 }}>
            Weekly admissions & consultations
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 4,
            background: "var(--bg-elevated)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-md)",
            padding: 4,
          }}
        >
          {["7D", "1M", "3M"].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: "5px 12px",
                borderRadius: "var(--radius-sm)",
                fontSize: 12,
                fontWeight: 600,
                color: period === p ? "#fff" : "var(--text-secondary)",
                background:
                  period === p
                    ? "linear-gradient(135deg, #0ea5e9, #6366f1)"
                    : "transparent",
                border: "none",
                cursor: "pointer",
                transition: "all var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                if (period !== p) {
                  e.currentTarget.style.color = "var(--text-primary)";
                  e.currentTarget.style.background = "var(--bg-card-hover)";
                }
              }}
              onMouseLeave={(e) => {
                if (period !== p) {
                  e.currentTarget.style.color = "var(--text-secondary)";
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <Chart
        options={options}
        series={series}
        type="area"
        height={260}
      />
    </motion.div>
  );
}