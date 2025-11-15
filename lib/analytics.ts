export interface AnalyticsMetrics {
  activeUsers: number
  totalYieldGenerated: number
  totalPoolTVL: number
  transactionsCount: number
  averageAPY: number
  newUsersToday: number
  dailyVolume: number
}

export interface UserActivity {
  userId: string
  walletAddress: string
  lastActive: Date
  totalTransactions: number
  totalYieldEarned: number
  poolsInvested: string[]
}

export interface PoolAnalytics {
  poolId: string
  name: string
  tvl: number
  apy: number
  volume24h: number
  uniqueLPs: number
  transactions24h: number
}

export class AnalyticsEngine {
  private metrics: AnalyticsMetrics = {
    activeUsers: 2847,
    totalYieldGenerated: 5234891,
    totalPoolTVL: 892456234,
    transactionsCount: 45892,
    averageAPY: 21.3,
    newUsersToday: 234,
    dailyVolume: 12456789,
  }

  private userActivities: UserActivity[] = []
  private poolAnalytics: PoolAnalytics[] = []

  /**
   * Get current analytics metrics
   */
  getMetrics(): AnalyticsMetrics {
    return {
      ...this.metrics,
      activeUsers: this.metrics.activeUsers + Math.floor(Math.random() * 50 - 25),
      totalYieldGenerated: this.metrics.totalYieldGenerated + Math.random() * 50000,
      dailyVolume: this.metrics.dailyVolume + Math.random() * 1000000,
    }
  }

  /**
   * Get user activity data
   */
  getUserActivities(limit = 20): UserActivity[] {
    if (this.userActivities.length === 0) {
      this.userActivities = this.generateMockUsers(limit)
    }
    return this.userActivities.slice(0, limit)
  }

  /**
   * Get pool analytics data
   */
  getPoolAnalytics(): PoolAnalytics[] {
    if (this.poolAnalytics.length === 0) {
      this.poolAnalytics = this.generateMockPoolAnalytics()
    }
    return this.poolAnalytics
  }

  /**
   * Track user transaction
   */
  trackTransaction(userId: string, amount: number, poolId: string): void {
    const user = this.userActivities.find((u) => u.userId === userId)
    if (user) {
      user.totalTransactions++
      user.lastActive = new Date()
      if (!user.poolsInvested.includes(poolId)) {
        user.poolsInvested.push(poolId)
      }
    }
  }

  /**
   * Calculate yield metrics
   */
  calculateYieldMetrics() {
    const totalYield = this.userActivities.reduce((sum, user) => sum + user.totalYieldEarned, 0)
    const avgYield = totalYield / (this.userActivities.length || 1)

    return {
      totalYield,
      avgYield,
      topEarner: this.userActivities.reduce((max, user) => (user.totalYieldEarned > max.totalYieldEarned ? user : max)),
    }
  }

  /**
   * Get trending pools
   */
  getTrendingPools(limit = 5): PoolAnalytics[] {
    return [...this.poolAnalytics].sort((a, b) => b.volume24h - a.volume24h).slice(0, limit)
  }

  /**
   * Get growth metrics
   */
  getGrowthMetrics() {
    return {
      userGrowth: 12.5, // percent
      volumeGrowth: 8.3,
      yieldGrowth: 15.7,
      retentionRate: 82.4,
    }
  }

  // Helper: generate mock user data
  private generateMockUsers(count: number): UserActivity[] {
    const users: UserActivity[] = []
    for (let i = 0; i < count; i++) {
      users.push({
        userId: `user_${i}`,
        walletAddress: `${Math.random().toString(36).slice(2, 6)}...${Math.random().toString(36).slice(2, 6)}`,
        lastActive: new Date(Date.now() - Math.random() * 86400000),
        totalTransactions: Math.floor(Math.random() * 50) + 1,
        totalYieldEarned: Math.random() * 10000,
        poolsInvested: [`pool_${Math.floor(Math.random() * 5)}`],
      })
    }
    return users
  }

  // Helper: generate mock pool analytics
  private generateMockPoolAnalytics(): PoolAnalytics[] {
    return [
      {
        poolId: "pool_sol_usdc",
        name: "SOL-USDC",
        tvl: 125000000,
        apy: 24.5,
        volume24h: 12500000,
        uniqueLPs: 892,
        transactions24h: 3429,
      },
      {
        poolId: "pool_sol_usdt",
        name: "SOL-USDT",
        tvl: 89500000,
        apy: 22.3,
        volume24h: 8900000,
        uniqueLPs: 654,
        transactions24h: 2187,
      },
      {
        poolId: "pool_usdc_usdt",
        name: "USDC-USDT",
        tvl: 156000000,
        apy: 18.7,
        volume24h: 15600000,
        uniqueLPs: 1203,
        transactions24h: 4521,
      },
    ]
  }
}

export const analyticsEngine = new AnalyticsEngine()
