"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Zap } from "lucide-react"
import { useWalletState } from "@/hooks/use-wallet-state"

export function SendEarnForm() {
  const { balance, isConnected } = useWalletState()
  const [recipient, setRecipient] = useState("")
  const [asset, setAsset] = useState("SOL")
  const [amount, setAmount] = useState("")
  const [estimatedYield, setEstimatedYield] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Calculate estimated yield in real-time
  useEffect(() => {
    if (amount && !isNaN(Number(amount))) {
      const numAmount = Number(amount)
      // Mock yield calculation: 0.5% per transaction + 12% APY annualized to per-transaction
      const baseYield = numAmount * 0.005 // 0.5% base yield
      const apy = (numAmount * 0.12) / 365 // APY divided by days
      setEstimatedYield(baseYield + apy)
    } else {
      setEstimatedYield(0)
    }
  }, [amount])

  const handleSend = async () => {
    if (!recipient || !amount || !isConnected) return

    setIsSubmitting(true)
    try {
      // Simulate transaction
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setRecipient("")
      setAmount("")
      setEstimatedYield(0)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="glass-card p-8 rounded-lg text-center">
        <p className="text-muted-foreground">Connect your wallet to send crypto and earn yield</p>
      </div>
    )
  }

  return (
    <motion.div
      className="glass-card p-8 rounded-lg border-glow-cyan"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
        <Zap className="w-6 h-6 text-accent" />
        Send & Earn
      </h2>

      <div className="space-y-6">
        {/* Recipient Input */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2 font-grotesk">Recipient Address</label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="wallet.near or 0x..."
            className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
          />
        </div>

        {/* Asset and Amount Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2 font-grotesk">Asset</label>
            <select
              value={asset}
              onChange={(e) => setAsset(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
            >
              <option>SOL</option>
              <option>USDC</option>
              <option>USDT</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2 font-grotesk">Amount ({asset})</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
            />
          </div>
        </div>

        {/* Live Yield Preview */}
        {amount && (
          <motion.div
            className="border-glow-lime p-4 rounded-lg bg-accent/5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-grotesk font-semibold mb-1">
                  Estimated Yield
                </p>
                <p className="text-2xl font-bold text-accent">${estimatedYield.toFixed(4)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Earned on this transaction</p>
                <p className="text-lg font-semibold text-lime-400 mt-1">
                  +{((estimatedYield / Number(amount)) * 100).toFixed(2)}%
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={!recipient || !amount || isSubmitting}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-background font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/50 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Sending..." : "Send & Earn"}
          {!isSubmitting && <ArrowRight className="w-4 h-4" />}
        </button>

        {/* Info Text */}
        <p className="text-xs text-muted-foreground text-center">
          Your yield is calculated in real-time and credited instantly after confirmation.
        </p>
      </div>
    </motion.div>
  )
}
