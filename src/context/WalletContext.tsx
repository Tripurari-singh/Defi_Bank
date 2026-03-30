"use client";

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { BrowserProvider, formatEther, parseEther } from "ethers";

interface Transaction {
  id: string;
  type: "deposit" | "withdraw";
  amount: string;
  hash: string;
  timestamp: number;
  status: "pending" | "confirmed" | "failed";
}

interface WalletContextType {
  address: string | null;
  balance: string;
  contractBalance: string;
  isConnecting: boolean;
  isConnected: boolean;
  chainId: number | null;
  transactions: Transaction[];
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  deposit: (amount: string) => Promise<void>;
  withdraw: (amount: string) => Promise<void>;
  refreshBalance: () => Promise<void>;
  addTransaction: (type: "deposit" | "withdraw", amount: string, status?: "confirmed" | "pending" | "failed") => void;
  removeTransaction: (id: string) => void;
  clearAllTransactions: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

function generateDummyTransactions(): Transaction[] {
  const now = Date.now();
  const hour = 3600000;
  const dummyHashes = [
    "0x7a3f8b2e1c9d4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a",
    "0x1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c",
    "0x9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e",
    "0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e",
    "0x2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b",
    "0x8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b",
    "0x6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a",
    "0x3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f",
    "0x5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b",
    "0xab1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c",
    "0xcd2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e",
    "0xef4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a",
    "0x0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a",
    "0xbc3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d",
    "0xde5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e",
  ];

  const entries: { type: "deposit" | "withdraw"; amount: string; hoursAgo: number; status: "confirmed" | "pending" | "failed" }[] = [
    { type: "deposit",  amount: "1.5000",  hoursAgo: 1,   status: "confirmed" },
    { type: "withdraw", amount: "0.2500",  hoursAgo: 3,   status: "confirmed" },
    { type: "deposit",  amount: "0.7500",  hoursAgo: 5,   status: "confirmed" },
    { type: "deposit",  amount: "2.0000",  hoursAgo: 8,   status: "pending"   },
    { type: "withdraw", amount: "0.5000",  hoursAgo: 12,  status: "confirmed" },
    { type: "deposit",  amount: "0.1000",  hoursAgo: 18,  status: "failed"    },
    { type: "withdraw", amount: "1.0000",  hoursAgo: 24,  status: "confirmed" },
    { type: "deposit",  amount: "3.2000",  hoursAgo: 36,  status: "confirmed" },
    { type: "withdraw", amount: "0.0500",  hoursAgo: 48,  status: "confirmed" },
    { type: "deposit",  amount: "0.5000",  hoursAgo: 60,  status: "confirmed" },
    { type: "deposit",  amount: "1.2000",  hoursAgo: 72,  status: "confirmed" },
    { type: "withdraw", amount: "0.3000",  hoursAgo: 96,  status: "failed"    },
    { type: "deposit",  amount: "0.8000",  hoursAgo: 120, status: "confirmed" },
    { type: "withdraw", amount: "0.1500",  hoursAgo: 140, status: "confirmed" },
    { type: "deposit",  amount: "5.0000",  hoursAgo: 168, status: "confirmed" },
  ];

  return entries.map((entry, i) => ({
    id: `dummy-${i}-${Date.now()}`,
    type: entry.type,
    amount: entry.amount,
    hash: dummyHashes[i],
    timestamp: now - entry.hoursAgo * hour,
    status: entry.status,
  }));
}

const DUMMY_WALLET = "0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18";

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(DUMMY_WALLET);
  const [balance, setBalance] = useState("4.8350");
  const [contractBalance, setContractBalance] = useState("12.3200");
  const [isConnecting, setIsConnecting] = useState(false);
  const [chainId, setChainId] = useState<number | null>(1);
  const [transactions, setTransactions] = useState<Transaction[]>(() => generateDummyTransactions());

  const isConnected = !!address;

  const refreshBalance = useCallback(async () => {
    if (!address || address === DUMMY_WALLET) return;
    if (typeof window === "undefined" || !window.ethereum) return;
    try {
      const provider = new BrowserProvider(window.ethereum);
      const bal = await provider.getBalance(address);
      setBalance(parseFloat(formatEther(bal)).toFixed(4));
    } catch (err) {
      console.error("Failed to fetch balance:", err);
    }
  }, [address]);

  const connectWallet = useCallback(async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      alert("Please install MetaMask to use this application.");
      return;
    }

    setIsConnecting(true);
    try {
      const provider = new BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      const network = await provider.getNetwork();

      setAddress(accounts[0]);
      setChainId(Number(network.chainId));

      const bal = await provider.getBalance(accounts[0]);
      setBalance(parseFloat(formatEther(bal)).toFixed(4));
    } catch (err) {
      console.error("Connection failed:", err);
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setAddress(DUMMY_WALLET);
    setBalance("4.8350");
    setContractBalance("12.3200");
    setChainId(1);
    setTransactions(generateDummyTransactions());
  }, []);

  const generateFakeHash = () => {
    const chars = "0123456789abcdef";
    let hash = "0x";
    for (let i = 0; i < 64; i++) hash += chars[Math.floor(Math.random() * 16)];
    return hash;
  };

  const deposit = useCallback(
    async (amount: string) => {
      if (!address) return;
      const txId = crypto.randomUUID();
      const fakeHash = generateFakeHash();

      const newTx: Transaction = {
        id: txId,
        type: "deposit",
        amount,
        hash: fakeHash,
        timestamp: Date.now(),
        status: "pending",
      };
      setTransactions((prev) => [newTx, ...prev]);

      if (address === DUMMY_WALLET || typeof window === "undefined" || !window.ethereum) {
        await new Promise((r) => setTimeout(r, 1500));
        setTransactions((prev) =>
          prev.map((t) => (t.id === txId ? { ...t, status: "confirmed" as const } : t))
        );
        const newBal = parseFloat(contractBalance) + parseFloat(amount);
        setContractBalance(newBal.toFixed(4));
        const newWallet = Math.max(0, parseFloat(balance) - parseFloat(amount));
        setBalance(newWallet.toFixed(4));
        return;
      }

      try {
        const provider = new BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        const tx = await signer.sendTransaction({
          to: address,
          value: parseEther(amount),
        });

        setTransactions((prev) =>
          prev.map((t) => (t.id === txId ? { ...t, hash: tx.hash } : t))
        );

        await tx.wait();

        setTransactions((prev) =>
          prev.map((t) => (t.id === txId ? { ...t, status: "confirmed" as const } : t))
        );

        const newBal = parseFloat(contractBalance) + parseFloat(amount);
        setContractBalance(newBal.toFixed(4));
        await refreshBalance();
      } catch (err) {
        console.error("Deposit failed:", err);
        setTransactions((prev) =>
          prev.map((t) => (t.id === txId ? { ...t, status: "failed" as const } : t))
        );
      }
    },
    [address, balance, contractBalance, refreshBalance]
  );

  const withdraw = useCallback(
    async (amount: string) => {
      if (!address) return;
      const txId = crypto.randomUUID();
      const fakeHash = generateFakeHash();

      const newTx: Transaction = {
        id: txId,
        type: "withdraw",
        amount,
        hash: fakeHash,
        timestamp: Date.now(),
        status: "pending",
      };
      setTransactions((prev) => [newTx, ...prev]);

      if (address === DUMMY_WALLET || typeof window === "undefined" || !window.ethereum) {
        await new Promise((r) => setTimeout(r, 1500));
        setTransactions((prev) =>
          prev.map((t) => (t.id === txId ? { ...t, status: "confirmed" as const } : t))
        );
        const newBal = Math.max(0, parseFloat(contractBalance) - parseFloat(amount));
        setContractBalance(newBal.toFixed(4));
        const newWallet = parseFloat(balance) + parseFloat(amount);
        setBalance(newWallet.toFixed(4));
        return;
      }

      try {
        const provider = new BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        const tx = await signer.sendTransaction({
          to: address,
          value: parseEther(amount),
        });

        setTransactions((prev) =>
          prev.map((t) => (t.id === txId ? { ...t, hash: tx.hash } : t))
        );

        await tx.wait();

        setTransactions((prev) =>
          prev.map((t) => (t.id === txId ? { ...t, status: "confirmed" as const } : t))
        );

        const newBal = Math.max(0, parseFloat(contractBalance) - parseFloat(amount));
        setContractBalance(newBal.toFixed(4));
        await refreshBalance();
      } catch (err) {
        console.error("Withdraw failed:", err);
        setTransactions((prev) =>
          prev.map((t) => (t.id === txId ? { ...t, status: "failed" as const } : t))
        );
      }
    },
    [address, balance, contractBalance, refreshBalance]
  );

  const addTransaction = useCallback(
    (type: "deposit" | "withdraw", amount: string, status: "confirmed" | "pending" | "failed" = "confirmed") => {
      const chars = "0123456789abcdef";
      let hash = "0x";
      for (let i = 0; i < 64; i++) hash += chars[Math.floor(Math.random() * 16)];

      const newTx: Transaction = {
        id: crypto.randomUUID(),
        type,
        amount: parseFloat(amount).toFixed(4),
        hash,
        timestamp: Date.now(),
        status,
      };
      setTransactions((prev) => [newTx, ...prev]);
    },
    []
  );

  const removeTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearAllTransactions = useCallback(() => {
    setTransactions([]);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnectWallet();
      } else {
        setAddress(accounts[0]);
      }
    };

    const handleChainChanged = (newChainId: string) => {
      setChainId(parseInt(newChainId, 16));
      refreshBalance();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum?.removeListener("chainChanged", handleChainChanged);
    };
  }, [disconnectWallet, refreshBalance]);

  useEffect(() => {
    if (address) refreshBalance();
  }, [address, refreshBalance]);

  return (
    <WalletContext.Provider
      value={{
        address,
        balance,
        contractBalance,
        isConnecting,
        isConnected,
        chainId,
        transactions,
        connectWallet,
        disconnectWallet,
        deposit,
        withdraw,
        refreshBalance,
        addTransaction,
        removeTransaction,
        clearAllTransactions,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}
