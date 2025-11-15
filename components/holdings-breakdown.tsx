"use client"

import { useWalletState } from "@/hooks/use-wallet-state"
import { motion } from "framer-motion"
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts"

const COLORS = ["#00d9ff", "#ff00ff", "#39ff14"]

export function HoldingsBreakdown() {
  const { balance, isConnected } = useWalletState()

  if (!isConnected) return null

  const holdingsData = [
    { name: "SOL", value: balance * 0.6 },
    { name: "USDC", value: balance * 0.25 },
    { name: "Other", value: balance * 0.15 },
  ]

  return (
    <motion.div
      className="neon-border-magenta p-6 rounded-lg bg-card/50 backdrop-blur mt-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      <h3 className="text-lg font-bold text-primary mb-6">Holdings Breakdown - SOLANA</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={holdingsData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value.toFixed(2)}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {holdingsData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `${Number(value).toFixed(2)} SOL`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
