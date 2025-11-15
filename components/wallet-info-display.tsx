"use client"

import { useWalletState } from "@/hooks/use-wallet-state"
import { motion } from "framer-motion"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

export function WalletInfoDisplay() {
  const { balance, isConnected, address, network } = useWalletState()
  const [copied, setCopied] = useState(false)

  if (!isConnected || !address) {
    return null
  }

  const handleCopy = () => {
    if (address) {
      navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <motion.div
      className="neon-border-magenta p-6 rounded-lg bg-card/50 backdrop-blur mt-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="text-lg font-bold text-primary mb-4">Wallet Information</h3>
      <div className="space-y-3">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Network</p>
          <p className="text-sm font-semibold text-foreground">{network}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Blockchain</p>
          <p className="text-sm font-semibold text-accent">Solana</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Address</p>
          <div className="flex items-center gap-2">
            <p className="text-sm font-mono text-primary break-all">{address}</p>
            <button
              onClick={handleCopy}
              className="text-muted-foreground hover:text-primary transition p-1"
              title="Copy address"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Balance</p>
          <p className="text-2xl font-bold text-secondary">{balance.toFixed(4)} SOL</p>
        </div>
      </div>
    </motion.div>
  )
}
