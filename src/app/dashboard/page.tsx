"use client";

import { useWallet } from "@/context/WalletContext";
import StatsCard from "@/components/StatsCard";
import TransactionPanel from "@/components/TransactionPanel";
import TransactionHistory from "@/components/TransactionHistory";
import ActivityChart from "@/components/ActivityChart";
import WalletOverview from "@/components/WalletOverview";

export default function DashboardPage() {
  const { balance, contractBalance, transactions, isConnected } = useWallet();

  const confirmedTx = transactions.filter((t) => t.status === "confirmed").length;
  const totalVolume = transactions
    .filter((t) => t.status === "confirmed")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0)
    .toFixed(4);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          id="card-wallet-balance"
          title="Wallet Balance"
          value={`${balance} ETH`}
          subtitle="Available in wallet"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="6" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
          }
          glowColor="rgba(0, 229, 255, 0.08)"
          gradientFrom="#00e5ff"
          gradientTo="#0088cc"
          delay={0}
        />
        <StatsCard
          id="card-deposited"
          title="Total Deposited"
          value={`${contractBalance} ETH`}
          subtitle="Locked in protocol"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
            </svg>
          }
          glowColor="rgba(124, 58, 237, 0.08)"
          gradientFrom="#7c3aed"
          gradientTo="#a855f7"
          delay={0.1}
        />
        <StatsCard
          id="card-transactions"
          title="Transactions"
          value={confirmedTx.toString()}
          subtitle="Confirmed on-chain"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          }
          glowColor="rgba(236, 72, 153, 0.08)"
          gradientFrom="#ec4899"
          gradientTo="#f472b6"
          delay={0.2}
        />
        <StatsCard
          id="card-volume"
          title="Total Volume"
          value={`${totalVolume} ETH`}
          subtitle="All-time volume"
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          }
          glowColor="rgba(16, 185, 129, 0.08)"
          gradientFrom="#10b981"
          gradientTo="#34d399"
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ActivityChart />
          <TransactionHistory />
        </div>
        <div className="space-y-6">
          <WalletOverview />
          <TransactionPanel />
        </div>
      </div>
    </div>
  );
}
