import { analyticsEngine } from "@/lib/analytics"

export async function GET() {
  try {
    const metrics = analyticsEngine.getMetrics()
    const poolAnalytics = analyticsEngine.getPoolAnalytics()
    const growthMetrics = analyticsEngine.getGrowthMetrics()

    return Response.json({
      success: true,
      data: {
        metrics,
        poolAnalytics,
        growthMetrics,
        timestamp: new Date(),
      },
    })
  } catch (error) {
    console.error("[v0] Error fetching admin metrics:", error)
    return Response.json({ success: false, error: "Failed to fetch metrics" }, { status: 500 })
  }
}
