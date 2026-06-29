import React from "react";
import Chart from "react-apexcharts";

export default function PatientChart() {
    const options = {
        chart: {
            toolbar: { show: false },
            background: "transparent"
        },
        theme: {
            mode: "dark"
        },
        xaxis: {
            categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        },
        stroke: {
            curve: "smooth",
            width: 3
        },
        colors: ["#38BDF8"]
    };

    const series = [
        {
            name: "Patients",
            data: [120, 150, 180, 220, 210, 260, 300]
        }
    ];

    return (
        <div
            style={{
                background: "#1A2238",
                borderRadius: "18px",
                padding: "20px",
                marginTop: "30px"
            }}
        >
            <h2 style={{ color: "white" }}>📈 Patient Analytics</h2>

            <Chart
                options={options}
                series={series}
                type="line"
                height={320}
            />
        </div>
    );
}