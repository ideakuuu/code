"use client"

import { useEffect, useState } from "react"
import type { PoolInfo } from "@/lib/pool-client"
import { motion } from "framer-motion"
import { TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"

type PoolListProps = {}

export function PoolList({}: PoolListProps) {
  const [pools, setPools] = useState<PoolInfo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPools = async () => {
      try {
        const res = await fetch(`/api/pools/list`)
        const data = await res.json()
        if (data.success) {
          setPools(data.pools)
        }
      } catch (error) {
        console.error("[v0] Error fetching pools:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPools()
  }, [])

  if (loading) {
    return <div className="text-center text-muted-foreground">Loading pools...</div>
  }

  return (
    <div className="grid gap-4">
      {pools.map((pool, index) => (
        <motion.div
          key={pool.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="border-primary/20 bg-card/50 backdrop-blur p-4 hover:border-primary/40 transition">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-foreground">{pool.name}</h3>
                <p className="text-sm text-muted-foreground">Fee: {pool.fee}%</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 justify-end">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="text-lg font-bold text-primary">{pool.apy.toFixed(1)}%</span>
                </div>
                <p className="text-sm text-muted-foreground">TVL: ${(pool.tvl / 1000000).toFixed(1)}M</p>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
