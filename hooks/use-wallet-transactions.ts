"use client"

import { useCallback, useState } from "react"
import { useWallet } from "@solana/wallet-adapter-react"
import { solanaClient } from "@/lib/solana-client"
import { useTransactions } from "@/providers/transaction-context"

/**
 * Hook for handling wallet transactions with proper error handling and verification
 */
export function useWalletTransactions() {
  const wallet = useWallet()
  const { addTransaction, updateTransaction } = useTransactions()
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendTransaction = useCallback(
    async (toAddress: string, amount: number) => {
      setError(null)
      setIsProcessing(true)

      try {
        if (!wallet.publicKey) throw new Error("Wallet not connected")

        const txId = `tx_${Date.now()}`
        addTransaction({
          id: txId,
          type: "send",
          fromToken: "SOL",
          toToken: "SOL",
          amount,
          status: "pending",
          timestamp: new Date(),
          fee: 0.00025,
        })

        const txHash = await solanaClient.sendSOL(wallet, toAddress, amount)

        updateTransaction(txId, {
          status: "completed",
          txHash,
        })

        return txHash
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Transaction failed"
        setError(errorMessage)
        throw err
      } finally {
        setIsProcessing(false)
      }
    },
    [wallet, addTransaction, updateTransaction],
  )

  return {
    sendTransaction,
    isProcessing,
    error,
  }
}
