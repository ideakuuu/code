"use client"

import { useWalletState } from "@/hooks/use-wallet-state"
import { motion } from "framer-motion"

export function AnimatedFlow() {
  const { isConnected } = useWalletState()

  if (!isConnected) return null

  const flows = ["Solana"]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
      {flows.map((flow, idx) => (
        <motion.div
          key={flow}
          className="relative p-4 rounded-lg border border-primary/30 overflow-hidden bg-background/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: idx * 0.1 }}
        >
          {/* Animated background flow */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
            animate={{ x: [-100, 100] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />

          <div className="relative z-10">
            <p className="text-sm text-muted-foreground mb-2">{flow} Network</p>
            <motion.div
              className="text-2xl font-bold text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              {(Math.random() * 45 + 25).toFixed(1)}% APY
            </motion.div>
          </div>

          {/* Status indicator */}
          <div className="absolute bottom-2 right-2 flex items-center gap-1">
            <motion.div
              className="w-2 h-2 rounded-full bg-accent"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            />
            <span className="text-xs text-accent">Active</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
