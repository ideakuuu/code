import { poolClient } from "@/lib/pool-client"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const chain = (searchParams.get("chain") || "solana") as "solana" | "base"

  try {
    const pools = poolClient.getPools(chain)

    return Response.json({
      success: true,
      chain,
      pools: pools.map((pool) => ({
        ...pool,
        tvl: new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: 0,
        }).format(pool.tvl),
      })),
    })
  } catch (error) {
    console.error("[v0] Error fetching pools:", error)
    return Response.json({ success: false, error: "Failed to fetch pools" }, { status: 500 })
  }
}
