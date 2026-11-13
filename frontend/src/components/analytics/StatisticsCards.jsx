import React from "react";
import styles from "./statisticsCards.module.css";
import { motion } from "framer-motion";
import {
  MdPeople,
  MdMonitorHeart,
  MdBiotech,
  MdWarning,
  MdTrendingUp,
  MdTrendingDown,
} from "react-icons/md";

const cards = [
  {
    title: "Total Patients",
    value: "12,458",
    change: "+8.2%",
    up: true,
    icon: MdPeople,
    gradient: "linear-gradient(135deg, #0ea5e9, #0284c7)",
    glow: "rgba(14,165,233,0.25)",
    period: "vs. last month",
  },
  {
    title: "AI Predictions Today",
    value: "426",
    change: "+12.5%",
    up: true,
    icon: MdMonitorHeart,
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    glow: "rgba(16,185,129,0.25)",
    period: "vs. yesterday",
  },
  {
    title: "Lab Tests",
    value: "1,289",
    change: "+3.1%",
    up: true,
    icon: MdBiotech,
    gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
    glow: "rgba(245,158,11,0.25)",
    period: "this week",
  },
  {
    title: "Critical Cases",
    value: "18",
    change: "-5.3%",
    up: false,
    icon: MdWarning,
    gradient: "linear-gradient(135deg, #ef4444, #dc2626)",
    glow: "rgba(239,68,68,0.25)",
    period: "active now",
  },
];

export default function StatisticsCards() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "var(--space-5)",
        marginBottom: "var(--space-6)",
      }}
    >
      {cards.map((card, index) => {
        const IconComp = card.icon;
        const TrendIcon = card.up ? MdTrendingUp : MdTrendingDown;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className={styles.card}
            style={{ background: card.gradient, boxShadow: `0 8px 28px ${card.glow}` }}
          >
            {/* Decorative orb */}
            <div className={styles.decorativeOrb} />

            <div className={styles.header}>
              <div className={styles.iconWrapper}>
                <IconComp size={24} color="#fff" />
              </div>
              <div className={styles.trendBadge}>
                <TrendIcon size={13} color="#fff" />
                <span>{card.change}</span>
              </div>
            </div>

            <div style={{ position: "relative", zIndex: 1 }}>
              <h2 className={styles.value}>
                {card.value}
              </h2>
              <p className={styles.title}>{card.title}</p>
              <p className={styles.period}>{card.period}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}