"use client"

import { useTransactions } from "@/providers/transaction-context"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ArrowUpRight, ArrowDownLeft, CheckCircle, Clock, XCircle, Copy } from "lucide-react"
import { useState } from "react"

export function TransactionHistoryDetailed() {
  const { transactions } = useTransactions()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash)
    setCopiedId(hash)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-primary" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-destructive" />
      default:
        return null
    }
  }

  const getTypeIcon = (type: string) => {
    if (type === "send") return <ArrowUpRight className="h-5 w-5 text-destructive" />
    if (type === "swap") return <ArrowDownLeft className="h-5 w-5 text-primary" />
    return <ArrowDownLeft className="h-5 w-5 text-accent" />
  }

  return (
    <div className="space-y-2">
      {transactions.length === 0 ? (
        <Card className="border-primary/20 bg-card/50 backdrop-blur p-6 text-center">
          <p className="text-muted-foreground">No transactions yet</p>
        </Card>
      ) : (
        transactions.map((tx, index) => (
          <motion.div
            key={tx.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="border-primary/20 bg-card/50 backdrop-blur p-4 hover:border-primary/40 transition">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-background/50 rounded-full">{getTypeIcon(tx.type)}</div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-foreground capitalize">
                      {tx.type} {tx.fromToken} → {tx.toToken}
                    </p>
                    <div>{getStatusIcon(tx.status)}</div>
                  </div>
                  <p className="text-xs text-muted-foreground">{new Date(tx.timestamp).toLocaleString()}</p>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-foreground">
                    {tx.amount.toFixed(8)} {tx.toToken}
                  </p>
                  <p className="text-xs text-muted-foreground">Fee: {tx.fee.toFixed(6)}</p>
                </div>
              </div>

              {tx.txHash && (
                <div className="mt-3 pt-3 border-t border-primary/10">
                  <button
                    onClick={() => handleCopyHash(tx.txHash!)}
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition"
                  >
                    <Copy className="h-3 w-3" />
                    <span className="font-mono">
                      {copiedId === tx.txHash ? "Copied!" : tx.txHash.slice(0, 12) + "..."}
                    </span>
                  </button>
                </div>
              )}
            </Card>
          </motion.div>
        ))
      )}
    </div>
  )
}
