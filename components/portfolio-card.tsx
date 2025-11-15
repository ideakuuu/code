"use client"

import type React from "react"

import { motion } from "framer-motion"

interface PortfolioCardProps {
  label: string
  value: string
  change?: number
  icon?: React.ReactNode
}

export function PortfolioCard({ label, value, change, icon }: PortfolioCardProps) {
  const isPositive = (change ?? 0) >= 0

  return (
    <motion.div
      className="neon-border-cyan p-4 rounded-lg bg-card/50 backdrop-blur"
      whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(0, 217, 255, 0.5)" }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-muted-foreground text-sm mb-2">{label}</p>
          <p className="text-2xl font-bold text-primary">{value}</p>
          {change !== undefined && (
            <p className={`text-xs mt-2 ${isPositive ? "text-accent" : "text-destructive"}`}>
              {isPositive ? "+" : ""}
              {change.toFixed(2)}%
            </p>
          )}
        </div>
        {icon && <div className="text-primary opacity-60">{icon}</div>}
      </div>
    </motion.div>
  )
}
