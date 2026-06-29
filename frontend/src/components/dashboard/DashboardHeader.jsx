import React from "react";

export default function DashboardHeader() {
    return (
        <div
            style={{
                marginBottom: "30px"
            }}
        >
            <h1
                style={{
                    color: "white",
                    fontSize: "34px",
                    marginBottom: "10px"
                }}
            >
                🏥 MedIntel AI Dashboard
            </h1>

            <p
                style={{
                    color: "#A0AEC0",
                    fontSize: "16px"
                }}
            >
                Enterprise Clinical Decision Support Platform
            </p>
        </div>
    );
}