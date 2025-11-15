"use client"

import { useWalletState } from "@/hooks/use-wallet-state"
import { motion } from "framer-motion"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

// Mock data for portfolio performance
const portfolioData = [
  { time: "00:00", value: 100 },
  { time: "04:00", value: 112 },
  { time: "08:00", value: 105 },
  { time: "12:00", value: 118 },
  { time: "16:00", value: 125 },
  { time: "20:00", value: 122 },
  { time: "24:00", value: 135 },
]

export function PortfolioOverview() {
  const { balance, isConnected } = useWalletState()

  if (!isConnected) return null

  const baseValue = balance * 150
  const scaledData = portfolioData.map((d) => ({
    ...d,
    value: (d.value / 100) * baseValue,
  }))

  return (
    <motion.div
      className="border-glow-cyan p-6 rounded-lg bg-card/50 backdrop-blur mt-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <h3 className="text-lg font-bold text-primary mb-6">Portfolio Performance</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={scaledData}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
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
          <Area type="monotone" dataKey="value" stroke="#00d9ff" fillOpacity={1} fill="url(#colorValue)" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
