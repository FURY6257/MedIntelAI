import React from "react";
import AnalyticsHeader from "../components/analytics/AnalyticsHeader";
import StatisticsCards from "../components/analytics/StatisticsCards";
import DiseaseDistributionChart from "../components/analytics/DiseaseDistributionChart";
import MonthlyTrendChart from "../components/analytics/MonthlyTrendChart";
import AgeDistributionChart from "../components/analytics/AgeDistributionChart";
import RecentCasesTable from "../components/analytics/RecentCasesTable";
export default function Analytics() {
  return (
    <div
      style={{
        padding: "30px",
        color: "white",
      }}
    >
      <AnalyticsHeader />

      <StatisticsCards />

      <DiseaseDistributionChart />
      <MonthlyTrendChart />
      <AgeDistributionChart />
      <RecentCasesTable />
    </div>
  );
}