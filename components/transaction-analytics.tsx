"use client"

import { useTransactions } from "@/providers/transaction-context"
import { motion } from "framer-motion"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

// Mock analytics data
const dailyAnalytics = [
  { date: "Mon", sent: 2.5, received: 1.2, swapped: 3.1 },
  { date: "Tue", sent: 1.8, received: 2.5, swapped: 2.4 },
  { date: "Wed", sent: 3.2, received: 1.9, swapped: 4.1 },
  { date: "Thu", sent: 2.1, received: 3.3, swapped: 2.8 },
  { date: "Fri", sent: 4.5, received: 2.1, swapped: 5.2 },
  { date: "Sat", sent: 3.8, received: 4.2, swapped: 3.9 },
  { date: "Sun", sent: 2.9, received: 1.8, swapped: 2.5 },
]

const cumulativeData = [
  { time: "00:00", total: 0 },
  { time: "04:00", total: 1250 },
  { time: "08:00", total: 2100 },
  { time: "12:00", total: 4320 },
  { time: "16:00", total: 7150 },
  { time: "20:00", total: 9800 },
  { time: "24:00", total: 12500 },
]

export function TransactionAnalytics() {
  const { transactions } = useTransactions()

  const totalTransactions = transactions.length
  const totalVolume = transactions.reduce((sum, tx) => sum + tx.amount, 0)
  const successRate =
    transactions.length > 0
      ? ((transactions.filter((tx) => tx.status === "completed").length / transactions.length) * 100).toFixed(1)
      : 0

  const transactionsByType = {
    send: transactions.filter((tx) => tx.type === "send").length,
    swap: transactions.filter((tx) => tx.type === "swap").length,
    stake: transactions.filter((tx) => tx.type === "stake").length,
    unstake: transactions.filter((tx) => tx.type === "unstake").length,
  }

  return (
    <motion.div
      className="space-y-8 mt-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, staggerChildren: 0.1 }}
    >
      {/* Summary Stats */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {[
          { label: "Total Transactions", value: totalTransactions, suffix: "" },
          { label: "Total Volume", value: totalVolume.toFixed(2), suffix: " SOL" },
          { label: "Success Rate", value: successRate, suffix: "%" },
          {
            label: "Avg. Transaction",
            value: totalTransactions > 0 ? (totalVolume / totalTransactions).toFixed(2) : 0,
            suffix: " SOL",
          },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            className="neon-border-cyan p-4 rounded-lg bg-card/50 backdrop-blur"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <p className="text-xs text-muted-foreground mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-primary">
              {stat.value}
              <span className="text-sm text-secondary">{stat.suffix}</span>
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Transaction Types Distribution */}
      <motion.div
        className="neon-border-magenta p-6 rounded-lg bg-card/50 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h4 className="text-lg font-bold text-primary mb-6">Transaction Types</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(transactionsByType).map(([type, count], idx) => (
            <motion.div
              key={type}
              className="p-3 bg-background/50 rounded border border-primary/10 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
            >
              <p className="text-xs text-muted-foreground mb-2 capitalize">{type}</p>
              <motion.p
                className="text-2xl font-bold text-accent"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: idx * 0.2 }}
              >
                {count}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Daily Volume Chart */}
      <motion.div
        className="neon-border-cyan p-6 rounded-lg bg-card/50 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <h4 className="text-lg font-bold text-primary mb-6">Daily Volume</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dailyAnalytics}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 217, 255, 0.1)" />
            <XAxis dataKey="date" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f1535",
                border: "1px solid rgba(0, 217, 255, 0.3)",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Bar dataKey="sent" fill="#00d9ff" radius={[8, 8, 0, 0]} />
            <Bar dataKey="received" fill="#ff00ff" radius={[8, 8, 0, 0]} />
            <Bar dataKey="swapped" fill="#39ff14" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Cumulative Volume Chart */}
      <motion.div
        className="neon-border-magenta p-6 rounded-lg bg-card/50 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h4 className="text-lg font-bold text-primary mb-6">Cumulative Volume</h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={cumulativeData}>
            <defs>
              <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 217, 255, 0.1)" />
            <XAxis dataKey="time" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f1535",
                border: "1px solid rgba(0, 217, 255, 0.3)",
                borderRadius: "8px",
              }}
              formatter={(value) => `$${Number(value).toFixed(2)}`}
            />
            <Line type="monotone" dataKey="total" stroke="#00d9ff" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  )
}
