"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Wallet, Send, ArrowUpRight, ArrowDownLeft, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function DemoPage() {
  const [step, setStep] = useState(0)
  const [demoBalance, setDemoBalance] = useState(50.0)
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      type: "receive",
      asset: "SOL",
      amount: 10.5,
      address: "demo...wallet",
      timestamp: "2 hours ago",
      status: "completed",
    },
  ])

  const handleSendCrypto = () => {
    const newTransaction = {
      id: transactions.length + 1,
      type: "send",
      asset: "SOL",
      amount: 2.5,
      address: "recipient...address",
      timestamp: "just now",
      status: "completed",
    }
    setTransactions([newTransaction, ...transactions])
    setDemoBalance(demoBalance - 2.5)
    setStep(2)
  }

  const handleBuyCrypto = () => {
    const newTransaction = {
      id: transactions.length + 1,
      type: "receive",
      asset: "SOL",
      amount: 5.0,
      address: "on-ramp",
      timestamp: "just now",
      status: "completed",
    }
    setTransactions([newTransaction, ...transactions])
    setDemoBalance(demoBalance + 5.0)
    setStep(3)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">Try Demo</h1>
          <p className="text-muted-foreground text-lg">
            Experience YEWD with mock balances. Send, receive, and trade crypto risk-free.
          </p>
        </motion.div>

        {/* Demo Balance Display */}
        <motion.div
          className="glass-card p-8 rounded-lg border border-primary/20 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Wallet className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Demo Wallet</h2>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Total Balance</p>
              <p className="text-5xl font-bold text-primary">${(demoBalance * 150).toFixed(2)}</p>
              <p className="text-sm text-muted-foreground mt-2">{demoBalance.toFixed(2)} SOL</p>
            </div>
          </div>
        </motion.div>

        {/* Interactive Demo Steps */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Send Crypto Demo */}
          <motion.div
            className="glass-card p-6 rounded-lg border border-primary/20 hover:border-primary/50 transition"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Send className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Send Crypto</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Send 2.5 SOL to a recipient and earn yield on the transaction.
            </p>
            <button
              onClick={handleSendCrypto}
              className="w-full py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition disabled:opacity-50"
              disabled={step > 1}
            >
              {step > 1 ? "✓ Completed" : "Simulate Send"}
            </button>
          </motion.div>

          {/* Buy Crypto Demo */}
          <motion.div
            className="glass-card p-6 rounded-lg border border-secondary/20 hover:border-secondary/50 transition"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <ArrowDownLeft className="w-5 h-5 text-secondary" />
              <h3 className="text-lg font-semibold text-foreground">Buy Crypto</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Purchase 5 SOL with fiat using the on-ramp feature.</p>
            <button
              onClick={handleBuyCrypto}
              className="w-full py-2 rounded-lg bg-gradient-to-r from-secondary to-accent text-background font-semibold hover:shadow-lg hover:shadow-secondary/50 transition disabled:opacity-50"
              disabled={step > 2}
            >
              {step > 2 ? "✓ Completed" : "Simulate Purchase"}
            </button>
          </motion.div>
        </motion.div>

        {/* Transaction History */}
        <motion.div
          className="glass-card p-8 rounded-lg border border-primary/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-foreground mb-6">Transaction History</h2>
          <div className="space-y-4">
            {transactions.map((tx) => (
              <motion.div
                key={tx.id}
                className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-primary/10"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    {tx.type === "send" ? (
                      <ArrowUpRight className="w-5 h-5 text-primary" />
                    ) : (
                      <ArrowDownLeft className="w-5 h-5 text-secondary" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {tx.type === "send" ? "Sent" : "Received"} {tx.amount} {tx.asset}
                    </p>
                    <p className="text-sm text-muted-foreground">{tx.address}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">{tx.timestamp}</p>
                  <p className="text-sm font-semibold text-green-400 flex items-center gap-1 justify-end">
                    <CheckCircle className="w-4 h-4" /> Complete
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="text-muted-foreground mb-6">Ready to start for real?</p>
          <Link
            href="/dashboard"
            className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition"
          >
            Go to Dashboard
          </Link>
        </motion.div>
      </div>
    </main>
  )
}
