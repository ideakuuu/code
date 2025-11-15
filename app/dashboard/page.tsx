"use client"
import { Navbar } from "@/components/navbar"
import { WalletInfoDisplay } from "@/components/wallet-info-display"
import { WalletStatsDetail } from "@/components/wallet-stats-detail"
import { SendEarnForm } from "@/components/send-earn-form"
import { TransactionHistory } from "@/components/transaction-history"
import { OnRampModal } from "@/components/on-ramp-modal"
import { OffRampModal } from "@/components/off-ramp-modal"
import { JupiterLendWidget } from "@/components/jupiter-lend-widget"
import { useWalletState } from "@/hooks/use-wallet-state"
import { motion } from "framer-motion"
import { Wallet } from "lucide-react"
import { useState } from "react"

export default function Dashboard() {
  const { balance, isConnected } = useWalletState()
  const [showOnRamp, setShowOnRamp] = useState(false)
  const [showOffRamp, setShowOffRamp] = useState(false)

  const dashboardStats = [
    {
      label: "Total Balance",
      value: isConnected ? `$${(balance * 150).toFixed(2)}` : "$0.00",
      change: 0,
      icon: <Wallet size={24} />,
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground text-lg">
            {isConnected ? "Manage your transactions and lending activity" : "Connect your wallet to get started"}
          </p>
        </motion.div>

        {/* Essential Stats Grid - Now Single Column */}
        <motion.div
          className="grid grid-cols-1 gap-6 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, staggerChildren: 0.1, delayChildren: 0.2 }}
        >
          {dashboardStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 rounded-lg border border-primary/20"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className="text-primary opacity-60">{stat.icon}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions - On/Off Ramp */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-xl font-bold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setShowOnRamp(true)}
              className="glass-card p-6 rounded-lg border border-primary/20 hover:border-primary/50 transition text-left"
            >
              <p className="text-sm text-muted-foreground mb-2">Buy Crypto</p>
              <p className="text-lg font-semibold text-primary">On-Ramp</p>
            </button>
            <button
              onClick={() => setShowOffRamp(true)}
              className="glass-card p-6 rounded-lg border border-secondary/20 hover:border-secondary/50 transition text-left"
            >
              <p className="text-sm text-muted-foreground mb-2">Sell Crypto</p>
              <p className="text-lg font-semibold text-secondary">Off-Ramp</p>
            </button>
          </div>
        </motion.div>

        {/* Send/Earn Form */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <SendEarnForm />
        </motion.div>

        {/* Jupiter Lend Widget */}
        {isConnected && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <JupiterLendWidget />
          </motion.div>
        )}

        {/* Wallet Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <WalletInfoDisplay />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
          >
            <WalletStatsDetail />
          </motion.div>
        </div>

        {/* Transaction History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <TransactionHistory />
        </motion.div>
      </div>

      {/* Modals */}
      {showOnRamp && <OnRampModal open={showOnRamp} onOpenChange={setShowOnRamp} />}
      {showOffRamp && <OffRampModal open={showOffRamp} onOpenChange={setShowOffRamp} />}
    </main>
  )
}
