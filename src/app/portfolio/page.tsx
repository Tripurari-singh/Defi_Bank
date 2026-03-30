"use client";

import { motion } from "framer-motion";
import { useWallet } from "@/context/WalletContext";

const assets = [
  { name: "Ethereum", symbol: "ETH", icon: "⟠", color: "#627eea", change: "+2.4%" },
  { name: "Wrapped BTC", symbol: "WBTC", icon: "₿", color: "#f7931a", change: "+1.8%" },
  { name: "USD Coin", symbol: "USDC", icon: "$", color: "#2775ca", change: "+0.01%" },
  { name: "Chainlink", symbol: "LINK", icon: "⬡", color: "#375bd2", change: "-0.9%" },
  { name: "Uniswap", symbol: "UNI", icon: "🦄", color: "#ff007a", change: "+5.2%" },
];

export default function PortfolioPage() {
  const { isConnected, balance, contractBalance } = useWallet();

  const totalValue = isConnected ? parseFloat(balance) + parseFloat(contractBalance) : 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>
          Portfolio
        </h1>
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          Track your assets and DeFi positions
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass-card p-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-mesh" />
        <div className="relative z-10">
          <p className="text-sm font-medium mb-2" style={{ color: "var(--color-text-muted)" }}>
            Total Portfolio Value
          </p>
          <p className="text-4xl font-bold tracking-tight gradient-text">
            {totalValue.toFixed(4)} ETH
          </p>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: "var(--color-accent-cyan)" }} />
              <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                Wallet: {balance} ETH
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: "var(--color-accent-purple)" }} />
              <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                Deposited: {contractBalance} ETH
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass-card overflow-hidden"
      >
        <div className="p-6 border-b border-white/5">
          <h3 className="text-base font-semibold" style={{ color: "var(--color-text-primary)" }}>
            Asset Watchlist
          </h3>
        </div>
        <div className="divide-y divide-white/5">
          {assets.map((asset, index) => (
            <motion.div
              key={asset.symbol}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
                  style={{ background: `${asset.color}20`, color: asset.color }}
                >
                  {asset.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                    {asset.name}
                  </p>
                  <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                    {asset.symbol}
                  </p>
                </div>
              </div>
              <span
                className="text-sm font-semibold"
                style={{
                  color: asset.change.startsWith("+") ? "var(--color-accent-green)" : "var(--color-accent-red)",
                }}
              >
                {asset.change}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
