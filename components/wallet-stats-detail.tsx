"use client"

import { useWalletState } from "@/hooks/use-wallet-state"
import { motion } from "framer-motion"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

export function WalletStatsDetail() {
  const { balance, isConnected, address } = useWalletState()
  const [copied, setCopied] = useState(false)

  if (!isConnected || !address) return null

  const handleCopy = () => {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const stats = [
    { label: "Total Assets", value: `$${(balance * 150).toFixed(2)}` },
    { label: "Available Balance", value: `${balance.toFixed(4)} SOL` },
    { label: "Staked Amount", value: `${(balance * 0.7).toFixed(4)} SOL` },
    { label: "Pending Rewards", value: `$${(balance * 0.15).toFixed(2)}` },
  ]

  return (
    <motion.div
      className="neon-border-magenta p-6 rounded-lg bg-card/50 backdrop-blur mt-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-primary">Wallet Summary</h3>
        <button
          onClick={handleCopy}
          className="p-2 hover:bg-primary/10 rounded-lg transition text-muted-foreground hover:text-primary"
          title="Copy wallet address"
        >
          {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            className="p-3 bg-background/50 rounded border border-primary/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.05 }}
          >
            <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-sm font-bold text-primary">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="p-3 bg-background/50 rounded border border-primary/10">
        <p className="text-xs text-muted-foreground mb-2">Wallet Address</p>
        <p className="text-xs font-mono text-primary/70 break-all">{address}</p>
      </div>
    </motion.div>
  )
}
