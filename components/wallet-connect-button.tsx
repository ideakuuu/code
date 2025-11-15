"use client"

import { useWallet } from "@solana/wallet-adapter-react"
import { useWalletModal } from "@solana/wallet-adapter-react-ui"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { LogOut, Wallet } from "lucide-react"

const WalletPortalRings = () => {
  const rings = [
    { delay: 0, duration: 8, size: 80 },
    { delay: 0.2, duration: 10, size: 120 },
    { delay: 0.4, duration: 12, size: 160 },
  ]

  return (
    <div className="relative w-24 h-24 mx-auto mb-4">
      {rings.map((ring, idx) => (
        <motion.div
          key={idx}
          className="absolute inset-0 border border-primary/30 rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: ring.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: ring.delay,
          }}
          style={{
            width: `${ring.size}px`,
            height: `${ring.size}px`,
            left: `${(96 - ring.size) / 2}px`,
            top: `${(96 - ring.size) / 2}px`,
          }}
        />
      ))}

      {/* Center glow */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full glow-cyan flex items-center justify-center">
          <Wallet className="w-6 h-6 text-background" />
        </div>
      </motion.div>
    </div>
  )
}

export function WalletConnectButton() {
  const { publicKey, disconnect, connected } = useWallet()
  const { setVisible } = useWalletModal()
  const [showDropdown, setShowDropdown] = useState(false)

  const displayAddress = publicKey ? `${publicKey.toString().slice(0, 6)}...${publicKey.toString().slice(-4)}` : ""

  if (!connected) {
    return (
      <motion.button
        onClick={() => setVisible(true)}
        className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Wallet className="w-4 h-4" />
        Connect Wallet
      </motion.button>
    )
  }

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.button
        onClick={() => setShowDropdown(!showDropdown)}
        className="px-4 py-2 rounded-lg bg-primary/10 border border-primary/50 text-primary hover:bg-primary/20 transition flex items-center gap-2 font-mono text-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
        {displayAddress}
      </motion.button>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            className="absolute right-0 mt-2 w-56 glass-card rounded-lg border-glow-cyan z-50 overflow-hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <div className="p-4 border-b border-primary/20">
              <p className="text-xs text-muted-foreground uppercase font-grotesk font-semibold mb-2">
                Connected Wallet
              </p>
              <p className="text-sm text-primary font-mono break-all">{publicKey?.toString()}</p>
            </div>
            <motion.button
              onClick={() => {
                disconnect()
                setShowDropdown(false)
              }}
              className="w-full px-4 py-2 text-left text-sm text-destructive hover:bg-destructive/10 flex items-center gap-2 transition"
              whileHover={{ x: 4 }}
            >
              <LogOut className="h-4 w-4" />
              Disconnect
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
