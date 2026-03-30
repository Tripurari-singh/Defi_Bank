"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="6" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
        <circle cx="17" cy="15" r="1.5" fill="currentColor" />
      </svg>
    ),
    title: "Connect Wallet",
    description: "Seamlessly link your MetaMask wallet with one click. Full Web3 integration built right in.",
    gradient: "from-cyan-500 to-blue-600",
    glow: "rgba(0,229,255,0.15)",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Deposit & Earn",
    description: "Deposit ETH into the protocol and start earning yield on your crypto assets instantly.",
    gradient: "from-purple-500 to-violet-600",
    glow: "rgba(124,58,237,0.15)",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Track Activity",
    description: "Real-time transaction monitoring with full history. Add, manage, and review every operation.",
    gradient: "from-pink-500 to-rose-600",
    glow: "rgba(236,72,153,0.15)",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Withdraw Anytime",
    description: "Full control over your assets. Withdraw your ETH from the protocol whenever you need it.",
    gradient: "from-emerald-500 to-green-600",
    glow: "rgba(16,185,129,0.15)",
  },
];

const stats = [
  { label: "Total Value Locked", value: "$2.4B+" },
  { label: "Active Users", value: "180K+" },
  { label: "Transactions", value: "12M+" },
  { label: "Supported Chains", value: "8" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden" style={{ background: "var(--color-dark-900)" }}>
      {/* Animated background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -80, 60, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(0,229,255,0.12) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{
            x: [0, -120, 80, 0],
            y: [0, 100, -60, 0],
            scale: [1, 0.8, 1.1, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-40 -right-40 w-[700px] h-[700px] rounded-full opacity-25"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{
            x: [0, 60, -30, 0],
            y: [0, -40, 80, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)" }}
        />
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 flex items-center justify-between px-6 lg:px-16 py-5"
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #00e5ff, #7c3aed)" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </motion.div>
          <span className="text-xl font-bold gradient-text">NexBank</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "Stats", "Protocol"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium transition-colors hover:text-white"
              style={{ color: "var(--color-text-muted)" }}
            >
              {item}
            </a>
          ))}
        </div>

        <Link href="/dashboard">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary text-sm"
          >
            <span>Launch App</span>
          </motion.button>
        </Link>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-16 pb-24 lg:pt-28 lg:pb-36">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{
            background: "rgba(0,229,255,0.08)",
            border: "1px solid rgba(0,229,255,0.2)",
          }}
        >
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
          <span className="text-xs font-semibold tracking-wide uppercase" style={{ color: "var(--color-accent-cyan)" }}>
            Live on Ethereum Mainnet
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight max-w-4xl tracking-tight"
        >
          <span style={{ color: "var(--color-text-primary)" }}>The Future of</span>
          <br />
          <span className="gradient-text">Decentralized Banking</span>
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 text-base sm:text-lg max-w-2xl leading-relaxed"
          style={{ color: "var(--color-text-muted)" }}
        >
          Deposit, withdraw, and manage your crypto assets with a premium Web3 experience.
          Built for the next generation of decentralized finance.
        </motion.p>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10"
        >
          <Link href="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,229,255,0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary px-8 py-4 text-base"
            >
              <span className="flex items-center gap-2">
                Open Dashboard
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </motion.button>
          </Link>
          <a href="#features">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary px-8 py-4 text-base"
            >
              Explore Features
            </motion.button>
          </a>
        </motion.div>

        {/* Floating cards around hero */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-32 left-[8%] glass-card p-4 glow-cyan"
            style={{ width: "180px" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full" style={{ background: "linear-gradient(135deg, #00e5ff, #7c3aed)" }} />
              <span className="text-xs font-semibold" style={{ color: "var(--color-text-primary)" }}>ETH</span>
            </div>
            <p className="text-lg font-bold" style={{ color: "var(--color-accent-green)" }}>+12.4%</p>
            <p className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>Last 24h</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-48 right-[8%] glass-card p-4 glow-purple"
            style={{ width: "200px" }}
          >
            <p className="text-[10px] font-medium mb-1" style={{ color: "var(--color-text-muted)" }}>Deposited</p>
            <p className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>12.32 ETH</p>
            <div className="flex gap-1 mt-2">
              {[40, 65, 45, 80, 55, 70, 50].map((h, i) => (
                <div key={i} className="flex-1 rounded-full" style={{ height: `${h}%`, minHeight: `${h * 0.3}px`, background: "linear-gradient(to top, rgba(124,58,237,0.3), rgba(124,58,237,0.7))" }} />
              ))}
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-28 left-[12%] glass-card p-3 glow-green"
            style={{ width: "170px" }}
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(16,185,129,0.15)", color: "var(--color-accent-green)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: "var(--color-text-primary)" }}>Confirmed</p>
                <p className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>0.5 ETH deposit</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section id="stats" className="relative z-10 px-6 lg:px-16 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-card p-1"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex flex-col items-center justify-center py-8 px-4"
                style={{
                  borderRight: index < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}
              >
                <p className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-xs font-medium mt-1" style={{ color: "var(--color-text-muted)" }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="relative z-10 px-6 lg:px-16 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--color-accent-cyan)" }}>
            Core Protocol
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--color-text-primary)" }}>
            Everything You Need
          </h2>
          <p className="mt-3 text-sm max-w-lg mx-auto" style={{ color: "var(--color-text-muted)" }}>
            A complete DeFi banking experience with powerful tools to manage your digital assets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="glass-card glass-card-hover p-6 relative overflow-hidden group cursor-pointer"
              style={{ boxShadow: `0 0 30px ${feature.glow}` }}
            >
              <div
                className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-2xl"
                style={{ background: `linear-gradient(135deg, ${feature.glow}, transparent)` }}
              />
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: `rgba(255,255,255,0.04)`,
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "var(--color-text-primary)",
                }}
              >
                {feature.icon}
              </div>
              <h3 className="text-base font-semibold mb-2" style={{ color: "var(--color-text-primary)" }}>
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Protocol Banner */}
      <section id="protocol" className="relative z-10 px-6 lg:px-16 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl p-10 sm:p-16 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(0,229,255,0.06) 0%, rgba(124,58,237,0.06) 50%, rgba(236,72,153,0.06) 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="absolute inset-0 bg-mesh opacity-50" />
          <div className="relative z-10">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8"
              style={{
                background: "linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15))",
                border: "1px solid rgba(0,229,255,0.2)",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="url(#hero-grad)" strokeWidth="1.5">
                <defs>
                  <linearGradient id="hero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00e5ff" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>
              Ready to Start Banking?
            </h2>
            <p className="text-sm max-w-lg mx-auto mb-8" style={{ color: "var(--color-text-muted)" }}>
              Join thousands of users managing their digital assets with NexBank. No sign-up needed — just connect your wallet and go.
            </p>
            <Link href="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(0,229,255,0.25)" }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary px-10 py-4 text-base"
              >
                <span className="flex items-center gap-2">
                  Enter the App
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 lg:px-16 py-8 border-t border-white/5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00e5ff, #7c3aed)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-sm font-semibold gradient-text">NexBank</span>
          </div>
          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            © 2026 NexBank Protocol. Built on Ethereum.
          </p>
        </div>
      </footer>
    </div>
  );
}
