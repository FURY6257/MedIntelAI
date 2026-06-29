import React from "react";

const patients = [
    {
        id: "P1001",
        name: "Rahul Kumar",
        disease: "Pneumonia",
        status: "Stable"
    },
    {
        id: "P1002",
        name: "Priya Sharma",
        disease: "Diabetes",
        status: "Critical"
    },
    {
        id: "P1003",
        name: "Arjun Patel",
        disease: "Hypertension",
        status: "Stable"
    },
    {
        id: "P1004",
        name: "Sneha Reddy",
        disease: "COVID-19",
        status: "Observation"
    }
];

export default function RecentPatients() {
    return (
        <div
            style={{
                background: "#1A2238",
                padding: "20px",
                borderRadius: "18px",
                marginTop: "30px",
                color: "white"
            }}
        >
            <h2>📋 Recent Patients</h2>

            <table
                style={{
                    width: "100%",
                    marginTop: "20px",
                    borderCollapse: "collapse"
                }}
            >
                <thead>
                    <tr>
                        <th align="left">Patient ID</th>
                        <th align="left">Name</th>
                        <th align="left">Disease</th>
                        <th align="left">Status</th>
                    </tr>
                </thead>

                <tbody>
                    {patients.map((patient) => (
                        <tr key={patient.id}>
                            <td>{patient.id}</td>
                            <td>{patient.name}</td>
                            <td>{patient.disease}</td>
                            <td>{patient.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}