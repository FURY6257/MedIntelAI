import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="app-layout">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="app-main">
        {/* Top Bar */}
        <Navbar />

        {/* Scrollable Content */}
        <main style={{ flex: 1, overflowY: "auto" }}>
          <div className="app-content">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}