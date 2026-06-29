import React from "react";

export default function StatCard({
    title,
    value,
    color,
    icon
}) {
    return (
        <div
            style={{
                background: "#1A2238",
                borderRadius: "18px",
                padding: "20px",
                color: "white",
                minHeight: "150px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 10px 25px rgba(0,0,0,0.25)"
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                }}
            >
                <h3>{title}</h3>

                <div
                    style={{
                        fontSize: "32px",
                        color: color
                    }}
                >
                    {icon}
                </div>
            </div>

            <h1
                style={{
                    margin: 0,
                    fontSize: "34px",
                    color: color
                }}
            >
                {value}
            </h1>
        </div>
    );
}