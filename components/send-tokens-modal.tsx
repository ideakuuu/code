"use client"

import { useState } from "react"
import { useWalletState } from "@/hooks/use-wallet-state"
import { useTransactions } from "@/providers/transaction-context"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Send, AlertCircle } from "lucide-react"
import { solanaClient } from "@/lib/solana-client"
import { isValidSolanaAddress, estimateTransactionFee } from "@/lib/wallet-utils"

interface SendTokensModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SendTokensModal({ isOpen, onClose }: SendTokensModalProps) {
  const { balance, isConnected } = useWalletState()
  const { addTransaction, updateTransaction } = useTransactions()
  const [recipient, setRecipient] = useState("")
  const [amount, setAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [estimatedFee, setEstimatedFee] = useState(0) // Declare estimatedFee variable

  const handleSend = async () => {
    setError("")

    if (!isConnected) {
      setError("Wallet not connected")
      return
    }

    if (!recipient || !amount) {
      setError("Please fill in all fields")
      return
    }

    if (!isValidSolanaAddress(recipient)) {
      setError("Invalid recipient address")
      return
    }

    const parsedAmount = Number.parseFloat(amount)
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Invalid amount")
      return
    }

    if (parsedAmount > balance) {
      setError("Insufficient balance")
      return
    }

    setIsLoading(true)
    const fee = estimateTransactionFee() // Use the declared variable
    setEstimatedFee(fee) // Set the estimated fee

    try {
      const tx = {
        id: `tx_${Date.now()}`,
        type: "send" as const,
        fromToken: "SOL",
        toToken: "SOL",
        amount: parsedAmount,
        status: "pending" as const,
        timestamp: new Date(),
        fee: fee,
      }

      addTransaction(tx)

      const txHash = await solanaClient.sendSOL(
        window.solanaWallet, // This would come from wallet context in production
        recipient,
        parsedAmount,
      )

      updateTransaction(tx.id, {
        status: "completed",
        txHash,
      })

      setRecipient("")
      setAmount("")
      setIsLoading(false)
      onClose()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Transaction failed"
      setError(errorMessage)
      updateTransaction(`tx_${Date.now()}`, {
        status: "failed",
      })
      setIsLoading(false)
    }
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
              <h2 className="text-xl font-bold text-primary">Send Tokens</h2>
              <button onClick={onClose} className="p-1 hover:bg-primary/10 rounded transition">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Recipient Address</label>
                <Input
                  placeholder="Paste recipient address..."
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="bg-background/50 border-primary/20"
                />
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Amount (Available: {balance.toFixed(4)} SOL)
                </label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="bg-background/50 border-primary/20"
                />
              </div>

              <div className="bg-background/50 p-3 rounded border border-primary/10">
                <p className="text-xs text-muted-foreground mb-1">Estimated Fee</p>
                <p className="text-sm text-primary">{estimatedFee.toFixed(6)} SOL (~$0.00)</p>
              </div>

              {error && (
                <div className="bg-destructive/10 border border-destructive/50 rounded p-3 flex gap-2">
                  <AlertCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={onClose}
                  className="flex-1 bg-card border border-primary/30 text-foreground hover:bg-card/80"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSend}
                  disabled={!recipient || !amount || isLoading || !isConnected}
                  className="flex-1 bg-gradient-to-r from-primary to-secondary text-background font-semibold"
                >
                  {isLoading ? (
                    "Processing..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send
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
