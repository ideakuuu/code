import { poolClient } from "@/lib/pool-client"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const poolId = searchParams.get("poolId")

  if (!poolId) {
    return Response.json({ success: false, error: "poolId is required" }, { status: 400 })
  }

  try {
    const metrics = await poolClient.getPoolMetrics(poolId)

    if (!metrics) {
      return Response.json({ success: false, error: "Pool not found" }, { status: 404 })
    }

    return Response.json({
      success: true,
      metrics,
    })
  } catch (error) {
    console.error("[v0] Error fetching pool metrics:", error)
    return Response.json({ success: false, error: "Failed to fetch metrics" }, { status: 500 })
  }
}
