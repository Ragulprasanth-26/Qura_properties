import React from "react";
import PropertiesDashboardCards from "./PropertiesDashboardCards";
import EnquiriesDashboardCards from "./EnquiriesDashboardCards";
import RevenueDashboardCards from "./RevenueDashboardCards"
import UsersDashboard from "./UserDashboard";
const DashboardPage = () => {
  return (
    <div>
      <PropertiesDashboardCards />
      <EnquiriesDashboardCards />
      <RevenueDashboardCards />
      <UsersDashboard />
    </div>
  );
};

export default DashboardPage;
