"use client";

import { motion } from "framer-motion";
import { useWallet } from "@/context/WalletContext";

const settingsSections = [
  {
    title: "Network",
    description: "Configure your preferred blockchain network",
    items: [
      { label: "Default Network", value: "Ethereum Mainnet", type: "select" },
      { label: "Auto-switch Network", value: "Enabled", type: "toggle" },
      { label: "Custom RPC URL", value: "Not configured", type: "input" },
    ],
  },
  {
    title: "Security",
    description: "Manage your security preferences",
    items: [
      { label: "Transaction Confirmation", value: "Always confirm", type: "select" },
      { label: "Spending Limit", value: "1.0 ETH", type: "input" },
      { label: "Two-Factor Auth", value: "Disabled", type: "toggle" },
    ],
  },
  {
    title: "Display",
    description: "Customize your dashboard appearance",
    items: [
      { label: "Currency", value: "USD", type: "select" },
      { label: "Theme", value: "Dark", type: "select" },
      { label: "Compact Mode", value: "Disabled", type: "toggle" },
    ],
  },
];

export default function SettingsPage() {
  const { isConnected, address, chainId } = useWallet();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>
          Settings
        </h1>
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          Manage your account and preferences
        </p>
      </motion.div>

      {isConnected && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card p-6"
        >
          <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--color-text-primary)" }}>
            Connected Wallet
          </h3>
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00e5ff, #7c3aed)" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <rect x="2" y="6" width="20" height="14" rx="2" />
                <path d="M2 10h20" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-mono" style={{ color: "var(--color-text-primary)" }}>
                {address}
              </p>
              <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                Chain ID: {chainId}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {settingsSections.map((section, sIndex) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 + sIndex * 0.1 }}
          className="glass-card overflow-hidden"
        >
          <div className="p-6 border-b border-white/5">
            <h3 className="text-base font-semibold" style={{ color: "var(--color-text-primary)" }}>
              {section.title}
            </h3>
            <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
              {section.description}
            </p>
          </div>
          <div className="divide-y divide-white/5">
            {section.items.map((item) => (
              <div key={item.label} className="flex items-center justify-between px-6 py-4">
                <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  {item.label}
                </span>
                <span
                  className="text-sm font-medium px-3 py-1.5 rounded-lg"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
