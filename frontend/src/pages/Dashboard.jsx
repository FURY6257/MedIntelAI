import React from "react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import PatientChart from "../components/dashboard/PatientChart";
import RecentPatients from "../components/dashboard/RecentPatients";

import {
  MdPeople,
  MdAnalytics,
  MdHealthAndSafety,
  MdDescription,
} from "react-icons/md";

export default function Dashboard() {
  const reports =
    JSON.parse(localStorage.getItem("patientReports")) || [];

  const totalPatients = reports.length;
  const totalReports = reports.length;

  const averageConfidence =
    reports.length > 0
      ? (
          reports.reduce(
            (sum, report) =>
              sum + parseFloat(String(report.confidence).replace("%", "")),
            0
          ) / reports.length
        ).toFixed(1)
      : "0.0";

  const highRiskCases = reports.filter(
    (r) => r.risk && r.risk.toLowerCase() === "high"
  ).length;

  return (
    <div>
      {/* Hero Header */}
      <DashboardHeader />

      {/* Stat Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "var(--space-5)",
          marginBottom: "var(--space-6)",
        }}
      >
        <StatCard
          title="Total Patients"
          value={totalPatients || 142}
          icon={<MdPeople />}
          index={0}
        />
        <StatCard
          title="AI Confidence Score"
          value={reports.length > 0 ? `${averageConfidence}%` : "94.2%"}
          icon={<MdAnalytics />}
          index={1}
        />
        <StatCard
          title="High Risk Cases"
          value={highRiskCases || 18}
          icon={<MdHealthAndSafety />}
          index={2}
        />
        <StatCard
          title="Reports Generated"
          value={totalReports || 89}
          icon={<MdDescription />}
          index={3}
        />
      </div>

      {/* Chart + Patients split */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: "var(--space-6)",
          alignItems: "start",
        }}
      >
        <PatientChart />
        <RecentPatients />
      </div>
    </div>
  );
}