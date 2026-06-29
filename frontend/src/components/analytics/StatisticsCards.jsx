import React from "react";
import {
  MdPeople,
  MdMonitorHeart,
  MdBiotech,
  MdWarning,
} from "react-icons/md";

export default function StatisticsCards() {

  const cards = [
    {
      title: "Total Patients",
      value: "12,458",
      icon: <MdPeople size={35} />,
      color: "#3B82F6",
    },
    {
      title: "Predictions Today",
      value: "426",
      icon: <MdMonitorHeart size={35} />,
      color: "#22C55E",
    },
    {
      title: "Lab Tests",
      value: "1,289",
      icon: <MdBiotech size={35} />,
      color: "#F59E0B",
    },
    {
      title: "Critical Cases",
      value: "18",
      icon: <MdWarning size={35} />,
      color: "#EF4444",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      {cards.map((card) => (
        <div
          key={card.title}
          style={{
            background: "#0F172A",
            padding: "25px",
            borderRadius: "18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 10px 25px rgba(0,0,0,.25)",
          }}
        >
          <div>
            <h3
              style={{
                color: "#94A3B8",
                margin: 0,
              }}
            >
              {card.title}
            </h3>

            <h1
              style={{
                color: "white",
                marginTop: "12px",
                fontSize: "34px",
              }}
            >
              {card.value}
            </h1>
          </div>

          <div
            style={{
              color: card.color,
            }}
          >
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}