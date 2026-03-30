"use client";

import { motion } from "framer-motion";
import { useWallet } from "@/context/WalletContext";

export default function Navbar() {
  const { address, isConnected, isConnecting, connectWallet, disconnectWallet, chainId } = useWallet();

  const getNetworkName = (id: number | null) => {
    const networks: Record<number, string> = {
      1: "Ethereum",
      5: "Goerli",
      11155111: "Sepolia",
      137: "Polygon",
      80001: "Mumbai",
      42161: "Arbitrum",
      10: "Optimism",
    };
    return id ? networks[id] || `Chain ${id}` : "Unknown";
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <motion.header
      id="top-navbar"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 lg:px-8"
      style={{
        background: "rgba(10, 10, 15, 0.8)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="flex items-center gap-4">
        <div className="lg:hidden w-10" />
        <div>
          <h2 className="text-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>
            Welcome back
          </h2>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            {isConnected ? "Your DeFi dashboard is ready" : "Connect your wallet to get started"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {isConnected && chainId && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium"
            style={{
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.2)",
              color: "var(--color-accent-green)",
            }}
          >
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            {getNetworkName(chainId)}
          </motion.div>
        )}

        {isConnected ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "var(--color-text-secondary)",
              }}
            >
              <div className="w-5 h-5 rounded-full" style={{ background: "linear-gradient(135deg, #00e5ff, #7c3aed)" }} />
              {formatAddress(address!)}
            </div>
            <button
              id="disconnect-wallet-btn"
              onClick={disconnectWallet}
              className="px-3 py-2 rounded-xl text-sm font-medium transition-all hover:bg-white/10"
              style={{
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.2)",
                color: "var(--color-accent-red)",
              }}
            >
              Disconnect
            </button>
          </motion.div>
        ) : (
          <button
            id="connect-wallet-btn"
            onClick={connectWallet}
            disabled={isConnecting}
            className="btn-primary flex items-center gap-2"
          >
            <span className="flex items-center gap-2">
              {isConnecting ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="30 70" />
                  </svg>
                  Connecting...
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="6" width="20" height="14" rx="2" />
                    <path d="M2 10h20" />
                    <circle cx="17" cy="15" r="1.5" fill="currentColor" />
                  </svg>
                  Connect Wallet
                </>
              )}
            </span>
          </button>
        )}
      </div>
    </motion.header>
  );
}
