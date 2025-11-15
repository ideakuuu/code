"use client"

import { useState } from "react"
import { useWalletState } from "@/hooks/use-wallet-state"
import { useTransactions } from "@/providers/transaction-context"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, ArrowRightLeft, TrendingUp } from "lucide-react"

interface SwapTokensModalProps {
  isOpen: boolean
  onClose: () => void
}

const TOKENS = ["SOL", "USDC", "USDT", "RAY"]

export function SwapTokensModal({ isOpen, onClose }: SwapTokensModalProps) {
  const { balance } = useWalletState()
  const { addTransaction } = useTransactions()
  const [fromToken, setFromToken] = useState("SOL")
  const [toToken, setToToken] = useState("USDC")
  const [fromAmount, setFromAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const toAmount = fromAmount ? (Number.parseFloat(fromAmount) * 150).toString() : ""

  const handleSwap = async () => {
    if (!fromAmount) return

    setIsLoading(true)
    const parsedAmount = Number.parseFloat(fromAmount)

    const tx = {
      id: `tx_${Date.now()}`,
      type: "swap" as const,
      fromToken,
      toToken,
      amount: parsedAmount,
      status: "pending" as const,
      timestamp: new Date(),
      fee: 0.0025,
    }

    addTransaction(tx)

    setTimeout(() => {
      addTransaction({ ...tx, status: "completed", txHash: `0x${Math.random().toString(16).slice(2)}` })
    }, 3000)

    setFromAmount("")
    setIsLoading(false)
    onClose()
  }

  const handleSwapTokens = () => {
    setFromToken(toToken)
    setToToken(fromToken)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-card border border-primary/30 rounded-lg p-6 w-full max-w-md"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-primary">Swap Tokens</h2>
              <button onClick={onClose} className="p-1 hover:bg-primary/10 rounded transition">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* From Token */}
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">From</label>
                <div className="flex gap-2">
                  <select
                    value={fromToken}
                    onChange={(e) => setFromToken(e.target.value)}
                    className="flex-1 bg-background/50 border border-primary/20 rounded px-3 py-2 text-sm text-foreground"
                  >
                    {TOKENS.map((token) => (
                      <option key={token} value={token}>
                        {token}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Amount Input */}
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Amount (Available: {balance.toFixed(4)} {fromToken})
                </label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  className="bg-background/50 border-primary/20"
                />
              </div>

              {/* Swap Button */}
              <div className="flex justify-center">
                <button onClick={handleSwapTokens} className="p-2 hover:bg-primary/10 rounded-full transition">
                  <ArrowRightLeft className="h-5 w-5 text-primary" />
                </button>
              </div>

              {/* To Token */}
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">To</label>
                <div className="flex gap-2">
                  <select
                    value={toToken}
                    onChange={(e) => setToToken(e.target.value)}
                    className="flex-1 bg-background/50 border border-primary/20 rounded px-3 py-2 text-sm text-foreground"
                  >
                    {TOKENS.filter((t) => t !== fromToken).map((token) => (
                      <option key={token} value={token}>
                        {token}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* To Amount */}
              {toAmount && (
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">You will receive</label>
                  <div className="bg-background/50 border border-primary/20 rounded px-3 py-2 text-foreground font-semibold">
                    {toAmount} {toToken}
                  </div>
                </div>
              )}

              {/* Rate Info */}
              <div className="bg-background/50 p-3 rounded border border-primary/10">
                <p className="text-xs text-muted-foreground mb-1">Exchange Rate & Fee</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-primary">
                    1 {fromToken} = 150 {toToken}
                  </span>
                  <span className="text-accent text-xs">0.25% fee</span>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={onClose}
                  className="flex-1 bg-card border border-primary/30 text-foreground hover:bg-card/80"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSwap}
                  disabled={!fromAmount || isLoading}
                  className="flex-1 bg-gradient-to-r from-accent to-primary text-background font-semibold"
                >
                  {isLoading ? (
                    "Swapping..."
                  ) : (
                    <>
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Swap
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
