"use client";

import { motion } from "framer-motion";
import { useWallet } from "@/context/WalletContext";

export default function ActivityChart() {
  const { isConnected, transactions } = useWallet();

  const barHeights = isConnected && transactions.length > 0
    ? transactions.slice(0, 12).map(() => Math.random() * 80 + 20)
    : [30, 55, 40, 70, 45, 60, 35, 75, 50, 65, 40, 55];

  return (
    <motion.div
      id="activity-chart"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold" style={{ color: "var(--color-text-primary)" }}>
            Protocol Activity
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
            Transaction volume overview
          </p>
        </div>
        <div className="flex gap-3">
          {[
            { label: "Deposits", color: "var(--color-accent-cyan)" },
            { label: "Withdrawals", color: "var(--color-accent-pink)" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
              <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-end gap-2 h-40">
        {barHeights.map((height, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
            className="flex-1 rounded-t-md relative group cursor-pointer"
            style={{
              background:
                i % 2 === 0
                  ? "linear-gradient(to top, rgba(0, 229, 255, 0.2), rgba(0, 229, 255, 0.5))"
                  : "linear-gradient(to top, rgba(236, 72, 153, 0.2), rgba(236, 72, 153, 0.5))",
              minWidth: "8px",
            }}
          >
            <div
              className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none"
              style={{
                background: "rgba(0,0,0,0.8)",
                color: "var(--color-text-primary)",
              }}
            >
              {(height / 10).toFixed(1)} ETH
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-3">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
          (month) => (
            <span key={month} className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>
              {month}
            </span>
          )
        )}
      </div>
    </motion.div>
  );
}
