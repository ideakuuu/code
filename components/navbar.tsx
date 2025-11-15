"use client"
import { motion } from "framer-motion"
import { WalletConnectButton } from "./wallet-connect-button"
import Link from "next/link"
import { Settings } from "lucide-react"

export function Navbar() {
  return (
    <motion.nav
      className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <span className="text-xs font-bold text-background">Y</span>
          </div>
          <span className="text-xl font-bold text-primary">Yewd</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-6 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="/dashboard" className="text-muted-foreground hover:text-primary transition">
              Dashboard
            </Link>
          </div>
          <Link
            href="/settings"
            className="p-2 hover:bg-background/80 rounded-lg transition text-muted-foreground hover:text-primary"
          >
            <Settings className="w-5 h-5" />
          </Link>
          <WalletConnectButton />
        </div>
      </div>
    </motion.nav>
  )
}
