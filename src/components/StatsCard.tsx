"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface StatsCardProps {
  id: string;
  title: string;
  value: string;
  subtitle?: string;
  icon: ReactNode;
  glowColor: string;
  gradientFrom: string;
  gradientTo: string;
  delay?: number;
}

export default function StatsCard({
  id,
  title,
  value,
  subtitle,
  icon,
  glowColor,
  gradientFrom,
  gradientTo,
  delay = 0,
}: StatsCardProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass-card glass-card-hover p-6 relative overflow-hidden"
      style={{
        boxShadow: `0 0 30px ${glowColor}`,
      }}
    >
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20 blur-2xl"
        style={{
          background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
        }}
      />

      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${gradientFrom}20, ${gradientTo}20)`,
            color: gradientFrom,
          }}
        >
          {icon}
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "var(--color-accent-green)" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          </svg>
          Live
        </div>
      </div>

      <p className="text-sm font-medium mb-1" style={{ color: "var(--color-text-secondary)" }}>
        {title}
      </p>
      <p className="text-2xl font-bold tracking-tight" style={{ color: "var(--color-text-primary)" }}>
        {value}
      </p>
      {subtitle && (
        <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
