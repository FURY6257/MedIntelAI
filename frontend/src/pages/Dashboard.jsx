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
              sum +
              parseFloat(
                String(report.confidence).replace("%", "")
              ),
            0
          ) / reports.length
        ).toFixed(1)
      : "0.0";

  const highRiskCases = reports.filter(
    (report) =>
      report.risk &&
      report.risk.toLowerCase() === "high"
  ).length;

  return (
    <div
      style={{
        padding: "30px",
        background: "#0F172A",
        minHeight: "100vh",
      }}
    >
      <DashboardHeader />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(240px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <StatCard
          title="Total Patients"
          value={totalPatients}
          color="#38BDF8"
          icon={<MdPeople />}
        />

        <StatCard
          title="Average Confidence"
          value={`${averageConfidence}%`}
          color="#22C55E"
          icon={<MdAnalytics />}
        />

        <StatCard
          title="High Risk Cases"
          value={highRiskCases}
          color="#EF4444"
          icon={<MdHealthAndSafety />}
        />

        <StatCard
          title="Reports Generated"
          value={totalReports}
          color="#A855F7"
          icon={<MdDescription />}
        />
      </div>

      <PatientChart />

      <RecentPatients />
    </div>
  );
}