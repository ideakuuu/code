"use client"

import { useEffect, useState } from "react"
import { analyticsEngine, type AnalyticsMetrics, type PoolAnalytics } from "@/lib/analytics"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { TrendingUp, Users, DollarSign, Activity } from "lucide-react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState<AnalyticsMetrics | null>(null)
  const [poolData, setPoolData] = useState<PoolAnalytics[]>([])
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    // Initial load
    setMetrics(analyticsEngine.getMetrics())
    setPoolData(analyticsEngine.getPoolAnalytics())

    // Generate chart data
    const data = Array.from({ length: 30 }, (_, i) => ({
      day: i + 1,
      volume: Math.random() * 20000000 + 5000000,
      yield: Math.random() * 500000 + 100000,
      users: Math.floor(Math.random() * 500) + 2000,
    }))
    setChartData(data)

    // Live updates simulation
    const interval = setInterval(() => {
      setMetrics(analyticsEngine.getMetrics())
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  if (!metrics) return <div>Loading...</div>

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value)

  return (
    <main className="min-h-screen bg-background p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Real-time platform analytics and metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Active Users",
            value: metrics.activeUsers.toLocaleString(),
            icon: Users,
            trend: "+12.5%",
          },
          {
            label: "Total Pool TVL",
            value: formatCurrency(metrics.totalPoolTVL),
            icon: DollarSign,
            trend: "+8.3%",
          },
          {
            label: "Yield Generated",
            value: formatCurrency(metrics.totalYieldGenerated),
            icon: TrendingUp,
            trend: "+15.7%",
          },
          {
            label: "Daily Volume",
            value: formatCurrency(metrics.dailyVolume),
            icon: Activity,
            trend: "+4.2%",
          },
        ].map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="border-primary/20 bg-card/50 backdrop-blur p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-primary mt-2">{stat.trend}</p>
                  </div>
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-primary/20 bg-card/50 backdrop-blur p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Volume Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "1px solid rgba(0,217,255,0.3)" }} />
              <Line type="monotone" dataKey="volume" stroke="#00d9ff" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="border-primary/20 bg-card/50 backdrop-blur p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Yield Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "1px solid rgba(255,0,255,0.3)" }} />
              <Bar dataKey="yield" fill="#ff00ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Top Pools */}
      <Card className="border-primary/20 bg-card/50 backdrop-blur p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Top Performing Pools</h2>
        <div className="space-y-3">
          {poolData.map((pool, i) => (
            <motion.div
              key={pool.poolId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-primary/10 hover:border-primary/30 transition"
            >
              <div>
                <p className="font-semibold text-foreground">{pool.name}</p>
                <p className="text-sm text-muted-foreground">
                  {pool.uniqueLPs.toLocaleString()} LPs · {pool.transactions24h} txs
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary">{pool.apy.toFixed(1)}% APY</p>
                <p className="text-sm text-muted-foreground">{formatCurrency(pool.tvl)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </main>
  )
}
