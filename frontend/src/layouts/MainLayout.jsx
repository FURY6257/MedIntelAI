import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#020817",
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Right Side */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main
          style={{
            flex: 1,
            padding: "30px",
            background: "#0F172A",
            overflowY: "auto",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}