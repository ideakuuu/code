import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const tokens = searchParams.get("tokens")?.split(",") || ["SOL", "USDC", "USDT"]

    // Mock price data
    const prices = {
      SOL: { price: 150, change24h: 2.5, change7d: 5.2 },
      USDC: { price: 1.0, change24h: 0.01, change7d: 0.05 },
      USDT: { price: 1.0, change24h: 0.02, change7d: 0.1 },
      RAY: { price: 8.5, change24h: 3.2, change7d: 8.1 },
      ORCA: { price: 4.2, change24h: 1.5, change7d: 3.8 },
    }

    const result: Record<string, any> = {}
    tokens.forEach((token) => {
      if (token in prices) {
        result[token] = prices[token as keyof typeof prices]
      }
    })

    // In production, this would:
    // 1. Query real-time price feeds
    // 2. Aggregate from multiple sources
    // 3. Calculate price changes
    // 4. Return cached results

    return NextResponse.json({
      success: true,
      prices: result,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch prices" }, { status: 500 })
  }
}
