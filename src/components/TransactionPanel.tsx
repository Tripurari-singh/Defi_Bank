"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWallet } from "@/context/WalletContext";

export default function TransactionPanel() {
  const { isConnected, deposit, withdraw, balance, contractBalance } = useWallet();
  const [activeTab, setActiveTab] = useState<"deposit" | "withdraw">("deposit");
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async () => {
    if (!amount || parseFloat(amount) <= 0 || isProcessing) return;

    setIsProcessing(true);
    try {
      if (activeTab === "deposit") {
        await deposit(amount);
      } else {
        await withdraw(amount);
      }
      setAmount("");
    } finally {
      setIsProcessing(false);
    }
  };

  const quickAmounts = ["0.01", "0.05", "0.1", "0.5"];

  return (
    <motion.div
      id="transaction-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card overflow-hidden"
    >
      <div className="flex border-b border-white/5">
        {(["deposit", "withdraw"] as const).map((tab) => (
          <button
            key={tab}
            id={`tab-${tab}`}
            onClick={() => setActiveTab(tab)}
            className="relative flex-1 py-4 text-sm font-semibold uppercase tracking-wider transition-colors"
            style={{
              color: activeTab === tab ? "var(--color-text-primary)" : "var(--color-text-muted)",
            }}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-0.5"
                style={{
                  background:
                    tab === "deposit"
                      ? "linear-gradient(90deg, #00e5ff, #7c3aed)"
                      : "linear-gradient(90deg, #ec4899, #f59e0b)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: activeTab === "deposit" ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: activeTab === "deposit" ? 20 : -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text-secondary)" }}>
                Amount (ETH)
              </label>
              <div className="relative">
                <input
                  id={`${activeTab}-amount-input`}
                  type="number"
                  step="0.001"
                  min="0"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="glass-input text-xl font-semibold pr-16"
                  disabled={!isConnected || isProcessing}
                />
                <span
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  ETH
                </span>
              </div>
            </div>

            <div className="flex gap-2 mb-6">
              {quickAmounts.map((qa) => (
                <button
                  key={qa}
                  onClick={() => setAmount(qa)}
                  disabled={!isConnected}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all"
                  style={{
                    background: amount === qa ? "rgba(0, 229, 255, 0.15)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${amount === qa ? "rgba(0, 229, 255, 0.3)" : "rgba(255,255,255,0.06)"}`,
                    color: amount === qa ? "var(--color-accent-cyan)" : "var(--color-text-muted)",
                  }}
                >
                  {qa}
                </button>
              ))}
            </div>

            <div
              className="rounded-xl p-4 mb-6 space-y-2"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div className="flex justify-between text-sm">
                <span style={{ color: "var(--color-text-muted)" }}>Wallet Balance</span>
                <span style={{ color: "var(--color-text-secondary)" }}>{balance} ETH</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: "var(--color-text-muted)" }}>Deposited</span>
                <span style={{ color: "var(--color-text-secondary)" }}>{contractBalance} ETH</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: "var(--color-text-muted)" }}>Gas (est.)</span>
                <span style={{ color: "var(--color-text-secondary)" }}>~0.001 ETH</span>
              </div>
            </div>

            <button
              id={`${activeTab}-submit-btn`}
              onClick={handleSubmit}
              disabled={!isConnected || !amount || parseFloat(amount) <= 0 || isProcessing}
              className="btn-primary w-full py-4 text-base"
            >
              <span className="flex items-center justify-center gap-2">
                {isProcessing ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="30 70" />
                    </svg>
                    Processing...
                  </>
                ) : !isConnected ? (
                  "Connect Wallet First"
                ) : (
                  <>
                    {activeTab === "deposit" ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 19V5M5 12l7-7 7 7" />
                      </svg>
                    )}
                    {activeTab === "deposit" ? "Deposit ETH" : "Withdraw ETH"}
                  </>
                )}
              </span>
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
