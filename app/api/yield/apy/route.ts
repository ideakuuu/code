import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const pool = searchParams.get("pool") || "default"

    // Mock APY data
    const apyRates = {
      default: 35.8,
      "solana-native": 8.5,
      "raydium-orca": 42.3,
      "marinade-lido": 12.1,
      sanctum: 38.9,
    }

    const apy = apyRates[pool as keyof typeof apyRates] || 35.8

    // In production, this would:
    // 1. Query on-chain pool data
    // 2. Calculate time-weighted APY
    // 3. Account for slashing risks
    // 4. Return historical data

    return NextResponse.json({
      success: true,
      pool,
      apy,
      tvl: `$${(Math.random() * 100000000 + 10000000).toFixed(0)}`,
      users: Math.floor(Math.random() * 50000 + 1000),
      riskLevel: "low",
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch APY" }, { status: 500 })
  }
}
