"use client";

import { motion } from "framer-motion";
import { useWallet } from "@/context/WalletContext";

export default function WalletOverview() {
  const { isConnected, address, balance, contractBalance, chainId } = useWallet();

  if (!isConnected) {
    return (
      <motion.div
        id="wallet-overview"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-card relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-mesh" />
        <div className="relative z-10 flex flex-col items-center justify-center py-20 px-8 text-center">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
            style={{
              background: "linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15))",
              border: "1px solid rgba(0,229,255,0.2)",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="url(#wallet-gradient)" strokeWidth="1.5">
              <defs>
                <linearGradient id="wallet-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00e5ff" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
              </defs>
              <rect x="2" y="6" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
              <circle cx="17" cy="15" r="1.5" fill="url(#wallet-gradient)" />
            </svg>
          </motion.div>
          <h3 className="text-xl font-bold mb-2 gradient-text">Connect Your Wallet</h3>
          <p className="text-sm max-w-sm" style={{ color: "var(--color-text-muted)" }}>
            Connect your MetaMask wallet to access the DeFi banking dashboard, manage deposits, and track your portfolio.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      id="wallet-overview"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass-card relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-mesh" />
      <div className="relative z-10 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-semibold" style={{ color: "var(--color-text-primary)" }}>
            Wallet Overview
          </h3>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{
              background: "rgba(16,185,129,0.1)",
              color: "var(--color-accent-green)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
            Connected
          </div>
        </div>

        <div
          className="rounded-xl p-5 mb-6"
          style={{
            background: "linear-gradient(135deg, rgba(0,229,255,0.08), rgba(124,58,237,0.08))",
            border: "1px solid rgba(0,229,255,0.15)",
          }}
        >
          <p className="text-xs font-medium mb-1" style={{ color: "var(--color-accent-cyan)" }}>
            Total Balance
          </p>
          <p className="text-3xl font-bold tracking-tight" style={{ color: "var(--color-text-primary)" }}>
            {balance} <span className="text-lg font-medium" style={{ color: "var(--color-text-muted)" }}>ETH</span>
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>Address</span>
            <span className="text-sm font-mono" style={{ color: "var(--color-text-secondary)" }}>
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>Deposited</span>
            <span className="text-sm font-semibold" style={{ color: "var(--color-accent-cyan)" }}>
              {contractBalance} ETH
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>Network</span>
            <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
              {chainId === 1 ? "Ethereum Mainnet" : chainId === 11155111 ? "Sepolia" : `Chain ${chainId}`}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
