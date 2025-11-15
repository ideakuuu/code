"use client"

import type React from "react"
import { useTransactions } from "@/providers/transaction-context"
import { motion } from "framer-motion"
import { Send, Repeat2, TrendingUp, LogOut, Check, Clock, AlertCircle, Filter } from "lucide-react"
import { useState } from "react"

const transactionIcons: Record<string, React.ReactNode> = {
  send: <Send className="h-4 w-4" />,
  swap: <Repeat2 className="h-4 w-4" />,
  stake: <TrendingUp className="h-4 w-4" />,
  unstake: <LogOut className="h-4 w-4" />,
}

const statusStyles = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  completed: "bg-green-500/10 text-green-500 border-green-500/20",
  failed: "bg-red-500/10 text-red-500 border-red-500/20",
}

const statusIcons = {
  pending: Clock,
  completed: Check,
  failed: AlertCircle,
}

export function TransactionHistory() {
  const { transactions } = useTransactions()
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [sortBy, setSortBy] = useState<"date" | "amount">("date")

  const filteredTransactions = transactions
    .filter((tx) => filterType === "all" || tx.type === filterType)
    .filter((tx) => filterStatus === "all" || tx.status === filterStatus)
    .sort((a, b) => {
      if (sortBy === "date") {
        return b.timestamp.getTime() - a.timestamp.getTime()
      }
      return b.amount - a.amount
    })

  if (transactions.length === 0) {
    return null
  }

  return (
    <motion.div
      className="border-glow-cyan p-6 rounded-lg glass-card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-primary">Transaction History</h3>
        <Filter className="h-5 w-5 text-muted-foreground" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 pb-6 border-b border-border/30">
        <div>
          <label className="text-xs text-muted-foreground mb-2 block">Filter by Type</label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full px-3 py-2 rounded bg-background/50 border border-primary/20 text-sm text-foreground focus:outline-none focus:border-primary"
          >
            <option value="all">All Types</option>
            <option value="send">Send</option>
            <option value="swap">Swap</option>
            <option value="stake">Stake</option>
            <option value="unstake">Unstake</option>
          </select>
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-2 block">Filter by Status</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-3 py-2 rounded bg-background/50 border border-primary/20 text-sm text-foreground focus:outline-none focus:border-primary"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-2 block">Sort by</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "date" | "amount")}
            className="w-full px-3 py-2 rounded bg-background/50 border border-primary/20 text-sm text-foreground focus:outline-none focus:border-primary"
          >
            <option value="date">Date (Newest)</option>
            <option value="amount">Amount (Highest)</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((tx, idx) => {
            const StatusIcon = statusIcons[tx.status]
            const isPositive = tx.type === "stake" || (tx.type === "send" && false)

            return (
              <motion.div
                key={tx.id}
                className="flex items-center justify-between p-4 bg-background/50 rounded border border-primary/10 hover:border-primary/30 transition"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">{transactionIcons[tx.type]}</div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground capitalize">
                      {tx.type} {tx.fromToken}
                    </p>
                    <p className="text-xs text-muted-foreground">{tx.timestamp.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`text-sm font-bold ${isPositive ? "text-accent" : "text-destructive"}`}>
                      {isPositive ? "+" : "-"}
                      {tx.amount} {tx.fromToken}
                    </p>
                    <p className="text-xs text-muted-foreground">Fee: {tx.fee}</p>
                  </div>
                  <div
                    className={`px-2 py-1 rounded border text-xs font-semibold flex items-center gap-1 whitespace-nowrap ${statusStyles[tx.status]}`}
                  >
                    <StatusIcon className="h-3 w-3" />
                    {tx.status}
                  </div>
                </div>
              </motion.div>
            )
          })
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No transactions match your filters</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}
