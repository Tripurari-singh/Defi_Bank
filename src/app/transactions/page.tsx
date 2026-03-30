"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWallet } from "@/context/WalletContext";

export default function TransactionsPage() {
  const { transactions, addTransaction, removeTransaction, clearAllTransactions } = useWallet();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newType, setNewType] = useState<"deposit" | "withdraw">("deposit");
  const [newAmount, setNewAmount] = useState("");
  const [newStatus, setNewStatus] = useState<"confirmed" | "pending" | "failed">("confirmed");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "var(--color-accent-green)";
      case "pending": return "var(--color-accent-amber)";
      case "failed": return "var(--color-accent-red)";
      default: return "var(--color-text-muted)";
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case "confirmed": return "rgba(16, 185, 129, 0.1)";
      case "pending": return "rgba(245, 158, 11, 0.1)";
      case "failed": return "rgba(239, 68, 68, 0.1)";
      default: return "rgba(255,255,255,0.05)";
    }
  };

  const handleAdd = () => {
    if (!newAmount || parseFloat(newAmount) <= 0) return;
    addTransaction(newType, newAmount, newStatus);
    setNewAmount("");
    setShowAddForm(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>
            Transactions
          </h1>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            Manage your on-chain transaction history
          </p>
        </div>
        <div className="flex items-center gap-3">
          {transactions.length > 0 && (
            <button
              id="clear-all-btn"
              onClick={clearAllTransactions}
              className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:bg-white/10"
              style={{
                background: "rgba(239, 68, 68, 0.08)",
                border: "1px solid rgba(239, 68, 68, 0.2)",
                color: "var(--color-accent-red)",
              }}
            >
              Clear All
            </button>
          )}
          <button
            id="add-transaction-btn"
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary flex items-center gap-2"
          >
            <span className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                {showAddForm ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M12 5v14M5 12h14" />
                )}
              </svg>
              {showAddForm ? "Cancel" : "Add Transaction"}
            </span>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="glass-card p-6">
              <h3 className="text-base font-semibold mb-5" style={{ color: "var(--color-text-primary)" }}>
                Add New Transaction
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: "var(--color-text-muted)" }}>
                    Type
                  </label>
                  <div className="flex gap-2">
                    {(["deposit", "withdraw"] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setNewType(t)}
                        className="flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all"
                        style={{
                          background: newType === t
                            ? t === "deposit" ? "rgba(0, 229, 255, 0.15)" : "rgba(236, 72, 153, 0.15)"
                            : "rgba(255,255,255,0.03)",
                          border: `1px solid ${newType === t
                            ? t === "deposit" ? "rgba(0, 229, 255, 0.3)" : "rgba(236, 72, 153, 0.3)"
                            : "rgba(255,255,255,0.06)"}`,
                          color: newType === t
                            ? t === "deposit" ? "var(--color-accent-cyan)" : "var(--color-accent-pink)"
                            : "var(--color-text-muted)",
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: "var(--color-text-muted)" }}>
                    Amount (ETH)
                  </label>
                  <input
                    id="new-tx-amount"
                    type="number"
                    step="0.001"
                    min="0"
                    placeholder="0.00"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    className="glass-input"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: "var(--color-text-muted)" }}>
                    Status
                  </label>
                  <div className="flex gap-2">
                    {(["confirmed", "pending", "failed"] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setNewStatus(s)}
                        className="flex-1 py-2.5 rounded-xl text-xs font-semibold capitalize transition-all"
                        style={{
                          background: newStatus === s ? getStatusBg(s) : "rgba(255,255,255,0.03)",
                          border: `1px solid ${newStatus === s ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.06)"}`,
                          color: newStatus === s ? getStatusColor(s) : "var(--color-text-muted)",
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    id="confirm-add-tx-btn"
                    onClick={handleAdd}
                    disabled={!newAmount || parseFloat(newAmount) <= 0}
                    className="btn-primary w-full py-3"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      Add
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass-card overflow-hidden"
      >
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 px-6">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                style={{ color: "var(--color-text-muted)" }}
              >
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </motion.div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--color-text-secondary)" }}>
              No transactions yet
            </h3>
            <p className="text-sm text-center max-w-sm mb-6" style={{ color: "var(--color-text-muted)" }}>
              Click &quot;Add Transaction&quot; to create your first entry.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary"
            >
              <span className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Add Transaction
              </span>
            </button>
          </div>
        ) : (
          <>
            <div
              className="hidden sm:grid grid-cols-6 gap-4 px-6 py-3 text-xs font-semibold uppercase tracking-wider border-b border-white/5"
              style={{ color: "var(--color-text-muted)" }}
            >
              <span>Type</span>
              <span>Amount</span>
              <span>Hash</span>
              <span>Time</span>
              <span>Status</span>
              <span className="text-right">Action</span>
            </div>
            <div className="divide-y divide-white/5">
              <AnimatePresence>
                {transactions.map((tx, index) => (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ delay: index * 0.02 }}
                    layout
                    className="grid grid-cols-2 sm:grid-cols-6 gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors items-center group"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                        style={{
                          background: tx.type === "deposit" ? "rgba(0,229,255,0.1)" : "rgba(236,72,153,0.1)",
                          color: tx.type === "deposit" ? "var(--color-accent-cyan)" : "var(--color-accent-pink)",
                        }}
                      >
                        {tx.type === "deposit" ? "↓" : "↑"}
                      </div>
                      <span className="text-sm font-medium capitalize" style={{ color: "var(--color-text-primary)" }}>
                        {tx.type}
                      </span>
                    </div>
                    <span className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                      {tx.amount} ETH
                    </span>
                    <span className="hidden sm:block text-xs font-mono truncate" style={{ color: "var(--color-text-muted)" }}>
                      {tx.hash ? `${tx.hash.slice(0, 10)}...${tx.hash.slice(-6)}` : "—"}
                    </span>
                    <span className="hidden sm:block text-xs" style={{ color: "var(--color-text-muted)" }}>
                      {new Date(tx.timestamp).toLocaleString()}
                    </span>
                    <div>
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-lg capitalize"
                        style={{ background: getStatusBg(tx.status), color: getStatusColor(tx.status) }}
                      >
                        {tx.status}
                      </span>
                    </div>
                    <div className="text-right">
                      <button
                        onClick={() => removeTransaction(tx.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all opacity-60 hover:opacity-100"
                        style={{
                          background: "rgba(239, 68, 68, 0.08)",
                          border: "1px solid rgba(239, 68, 68, 0.15)",
                          color: "var(--color-accent-red)",
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                          <path d="M10 11v6M14 11v6" />
                          <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                        </svg>
                        Remove
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </motion.div>

      {transactions.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center"
        >
          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            Showing {transactions.length} transaction{transactions.length !== 1 ? "s" : ""}
          </p>
        </motion.div>
      )}
    </div>
  );
}
