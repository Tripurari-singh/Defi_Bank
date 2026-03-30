"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useWallet } from "@/context/WalletContext";

export default function TransactionHistory() {
  const { transactions, removeTransaction } = useWallet();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "var(--color-accent-green)";
      case "pending":
        return "var(--color-accent-amber)";
      case "failed":
        return "var(--color-accent-red)";
      default:
        return "var(--color-text-muted)";
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case "confirmed":
        return "rgba(16, 185, 129, 0.1)";
      case "pending":
        return "rgba(245, 158, 11, 0.1)";
      case "failed":
        return "rgba(239, 68, 68, 0.1)";
      default:
        return "rgba(255,255,255,0.05)";
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <motion.div
      id="transaction-history"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card overflow-hidden"
    >
      <div className="flex items-center justify-between p-6 border-b border-white/5">
        <h3 className="text-base font-semibold" style={{ color: "var(--color-text-primary)" }}>
          Recent Transactions
        </h3>
        <span
          className="text-xs font-medium px-2.5 py-1 rounded-full"
          style={{
            background: "rgba(255,255,255,0.05)",
            color: "var(--color-text-muted)",
          }}
        >
          {transactions.length} total
        </span>
      </div>

      <div className="divide-y divide-white/5">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                style={{ color: "var(--color-text-muted)" }}
              >
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: "var(--color-text-secondary)" }}>
              No transactions yet
            </p>
            <p className="text-xs text-center" style={{ color: "var(--color-text-muted)" }}>
              Your transaction history will appear here
            </p>
          </div>
        ) : (
          <AnimatePresence>
            {transactions.slice(0, 8).map((tx, index) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ delay: index * 0.05 }}
                layout
                className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-white/[0.02] group"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background:
                        tx.type === "deposit"
                          ? "rgba(0, 229, 255, 0.1)"
                          : "rgba(236, 72, 153, 0.1)",
                      color:
                        tx.type === "deposit"
                          ? "var(--color-accent-cyan)"
                          : "var(--color-accent-pink)",
                    }}
                  >
                    {tx.type === "deposit" ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 19V5M5 12l7-7 7 7" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium capitalize" style={{ color: "var(--color-text-primary)" }}>
                      {tx.type}
                    </p>
                    <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                      {formatTime(tx.timestamp)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                    {tx.type === "deposit" ? "+" : "-"}{tx.amount} ETH
                  </span>
                  <span
                    className="text-xs font-medium px-2 py-1 rounded-lg capitalize"
                    style={{
                      background: getStatusBg(tx.status),
                      color: getStatusColor(tx.status),
                    }}
                  >
                    {tx.status}
                  </span>
                  <button
                    onClick={() => removeTransaction(tx.id)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg transition-all hover:bg-red-500/10"
                    style={{ color: "var(--color-accent-red)" }}
                    title="Remove transaction"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}
