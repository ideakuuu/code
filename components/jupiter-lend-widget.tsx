"use client"

import { motion } from "framer-motion"
import { TrendingUp, Plus, Minus } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface LendingPosition {
  asset: string
  amount: number
  apy: number
  earned: number
}

export function JupiterLendWidget() {
  const [activeTab, setActiveTab] = useState("overview")
  const [depositAmount, setDepositAmount] = useState("")
  const [borrowAmount, setBorrowAmount] = useState("")
  const lendingPositions: LendingPosition[] = [
    { asset: "SOL", amount: 10.5, apy: 4.2, earned: 0.185 },
    { asset: "USDC", amount: 500, apy: 5.1, earned: 8.92 },
  ]

  const totalDeposited = lendingPositions.reduce((sum, pos) => sum + pos.amount, 0)
  const totalEarned = lendingPositions.reduce((sum, pos) => sum + pos.earned, 0)

  return (
    <motion.div
      className="border-glow-cyan p-8 rounded-lg glass-card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            Jupiter Lend
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Deposit assets and earn yield or borrow against collateral
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="deposit">Deposit</TabsTrigger>
          <TabsTrigger value="borrow">Borrow</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-background/50 p-4 rounded-lg border border-primary/20">
              <p className="text-sm text-muted-foreground mb-2">Total Deposited</p>
              <p className="text-2xl font-bold text-primary">${totalDeposited.toFixed(2)}</p>
            </div>
            <div className="bg-background/50 p-4 rounded-lg border border-accent/20">
              <p className="text-sm text-muted-foreground mb-2">Total Earned</p>
              <p className="text-2xl font-bold text-accent">${totalEarned.toFixed(2)}</p>
            </div>
            <div className="bg-background/50 p-4 rounded-lg border border-secondary/20">
              <p className="text-sm text-muted-foreground mb-2">Avg APY</p>
              <p className="text-2xl font-bold text-secondary">4.65%</p>
            </div>
          </div>

          {/* Lending Positions */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Your Positions</h3>
            {lendingPositions.map((position, idx) => (
              <motion.div
                key={idx}
                className="bg-background/30 p-4 rounded-lg border border-border/50 hover:border-primary/30 transition"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{position.asset}</p>
                    <p className="text-sm text-muted-foreground">
                      {position.amount} {position.asset}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-accent">{position.apy}% APY</p>
                    <p className="text-xs text-muted-foreground">+${position.earned.toFixed(2)}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Deposit Tab */}
        <TabsContent value="deposit" className="space-y-4">
          <p className="text-sm text-muted-foreground">Deposit assets to earn yield through Jupiter Lend</p>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Asset</label>
            <select className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary">
              <option>SOL</option>
              <option>USDC</option>
              <option>USDT</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Amount</label>
            <Input
              type="number"
              placeholder="0.00"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="bg-background border-border"
            />
          </div>
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Deposit
          </Button>
        </TabsContent>

        {/* Borrow Tab */}
        <TabsContent value="borrow" className="space-y-4">
          <p className="text-sm text-muted-foreground">Borrow assets using your deposits as collateral</p>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Asset</label>
            <select className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary">
              <option>USDC</option>
              <option>USDT</option>
              <option>SOL</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Amount</label>
            <Input
              type="number"
              placeholder="0.00"
              value={borrowAmount}
              onChange={(e) => setBorrowAmount(e.target.value)}
              className="bg-background border-border"
            />
          </div>
          <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <Minus className="w-4 h-4 mr-2" />
            Borrow
          </Button>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}
