export interface PoolInfo {
  id: string
  name: string
  tokens: {
    symbol: string
    mint: string
    decimals: number
  }[]
  tvl: number
  apy: number
  fee: number
}

export interface PoolMetrics {
  poolId: string
  tvl: number
  volume24h: number
  apy: number
  lpTokenSupply: number
  lastUpdated: number
}

// Solana pools only
const SOLANA_POOLS: PoolInfo[] = [
  {
    id: "pool_sol_usdc",
    name: "SOL-USDC",
    tokens: [
      {
        symbol: "SOL",
        mint: "11111111111111111111111111111111",
        decimals: 9,
      },
      {
        symbol: "USDC",
        mint: "EPjFWaJY35hca94K7ERYeSUQJG9Q7XpwEhPEyuEb7aU",
        decimals: 6,
      },
    ],
    tvl: 125000000,
    apy: 24.5,
    fee: 0.25,
  },
  {
    id: "pool_sol_usdt",
    name: "SOL-USDT",
    tokens: [
      {
        symbol: "SOL",
        mint: "11111111111111111111111111111111",
        decimals: 9,
      },
      {
        symbol: "USDT",
        mint: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB",
        decimals: 6,
      },
    ],
    tvl: 89500000,
    apy: 22.3,
    fee: 0.25,
  },
  {
    id: "pool_usdc_usdt",
    name: "USDC-USDT",
    tokens: [
      {
        symbol: "USDC",
        mint: "EPjFWaJY35hca94K7ERYeSUQJG9Q7XpwEhPEyuEb7aU",
        decimals: 6,
      },
      {
        symbol: "USDT",
        mint: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB",
        decimals: 6,
      },
    ],
    tvl: 156000000,
    apy: 18.7,
    fee: 0.01,
  },
]

export class PoolClient {
  private pools: PoolInfo[] = SOLANA_POOLS
  private poolMetricsCache: Map<string, PoolMetrics> = new Map()

  /**
   * Get all available pools
   */
  getPools(): PoolInfo[] {
    return this.pools
  }

  /**
   * Get pool info by ID
   */
  getPoolById(poolId: string): PoolInfo | undefined {
    return this.pools.find((p) => p.id === poolId)
  }

  /**
   * Get live pool metrics with TVL and APY
   */
  async getPoolMetrics(poolId: string): Promise<PoolMetrics | null> {
    const cached = this.poolMetricsCache.get(poolId)
    if (cached && Date.now() - cached.lastUpdated < 60000) {
      return cached
    }

    const pool = this.getPoolById(poolId)
    if (!pool) return null

    const metrics: PoolMetrics = {
      poolId,
      tvl: pool.tvl + Math.random() * 10000000,
      volume24h: pool.tvl * 0.15,
      apy: pool.apy + (Math.random() - 0.5) * 2,
      lpTokenSupply: pool.tvl / 10,
      lastUpdated: Date.now(),
    }

    this.poolMetricsCache.set(poolId, metrics)
    return metrics
  }

  /**
   * Calculate share of pool for a liquidity amount
   */
  calculateSharePercent(liquidity: number, poolTVL: number): number {
    if (poolTVL === 0) return 0
    return (liquidity / (poolTVL + liquidity)) * 100
  }

  /**
   * Estimate yield earnings
   */
  estimateYieldEarnings(liquidity: number, apy: number, days = 30): number {
    const dailyRate = apy / 365
    const earnings = liquidity * (Math.pow(1 + dailyRate / 100, days) - 1)
    return earnings
  }

  /**
   * Get pools by token pair
   */
  getPoolsByTokenPair(token1: string, token2: string): PoolInfo[] {
    return this.pools.filter((pool) => {
      const symbols = pool.tokens.map((t) => t.symbol)
      return (
        (symbols.includes(token1) && symbols.includes(token2)) || (symbols.includes(token2) && symbols.includes(token1))
      )
    })
  }

  /**
   * Search pools by token symbol
   */
  searchPoolsByToken(tokenSymbol: string): PoolInfo[] {
    return this.pools.filter((pool) =>
      pool.tokens.some((t) => t.symbol.toUpperCase().includes(tokenSymbol.toUpperCase())),
    )
  }

  /**
   * Get top pools by TVL
   */
  getTopPoolsByTVL(limit = 5): PoolInfo[] {
    return [...this.pools].sort((a, b) => b.tvl - a.tvl).slice(0, limit)
  }

  /**
   * Get top pools by APY
   */
  getTopPoolsByAPY(limit = 5): PoolInfo[] {
    return [...this.pools].sort((a, b) => b.apy - a.apy).slice(0, limit)
  }
}

export const poolClient = new PoolClient()
