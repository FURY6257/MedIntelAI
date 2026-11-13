import React from "react";
import AnalyticsHeader from "../components/analytics/AnalyticsHeader";
import StatisticsCards from "../components/analytics/StatisticsCards";
import DiseaseDistributionChart from "../components/analytics/DiseaseDistributionChart";
import MonthlyTrendChart from "../components/analytics/MonthlyTrendChart";
import AgeDistributionChart from "../components/analytics/AgeDistributionChart";
import RecentCasesTable from "../components/analytics/RecentCasesTable";

export default function Analytics() {
  return (
    <div>
      <AnalyticsHeader />
      <StatisticsCards />

      {/* Charts row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 1fr",
          gap: "var(--space-6)",
          marginBottom: "var(--space-6)",
        }}
      >
        <MonthlyTrendChart />
        <DiseaseDistributionChart />
      </div>

      {/* Bottom row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: "var(--space-6)",
          marginBottom: "var(--space-6)",
        }}
      >
        <AgeDistributionChart />
        <RecentCasesTable />
      </div>
    </div>
  );
}