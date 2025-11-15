import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const address = searchParams.get("address")
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    if (!address) {
      return NextResponse.json({ error: "Wallet address is required" }, { status: 400 })
    }

    // Mock transaction history
    const transactions = Array.from({ length: 10 }, (_, i) => ({
      id: `tx_${Date.now()}_${i}`,
      type: ["send", "swap", "stake"][Math.floor(Math.random() * 3)],
      fromToken: "SOL",
      toToken: ["USDC", "USDT", "RAY"][Math.floor(Math.random() * 3)],
      amount: Math.random() * 5 + 0.5,
      status: ["completed", "pending", "failed"][Math.floor(Math.random() * 2)],
      fee: 0.00025,
      timestamp: new Date(Date.now() - i * 3600000).toISOString(),
      txHash: `0x${Array(64)
        .fill(0)
        .map(() => Math.floor(Math.random() * 16).toString(16))
        .join("")}`,
    }))

    // In production, this would:
    // 1. Query blockchain explorer API
    // 2. Filter by address and parameters
    // 3. Parse transaction data
    // 4. Return paginated results

    return NextResponse.json({
      success: true,
      address,
      transactions: transactions.slice(offset, offset + limit),
      total: transactions.length,
      limit,
      offset,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch transaction history" }, { status: 500 })
  }
}
