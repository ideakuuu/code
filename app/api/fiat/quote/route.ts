import { fiatGateway } from "@/lib/fiat-gateway"

export async function POST(request: Request) {
  try {
    const { type, amount, cryptoToken, currency } = await request.json()

    if (type === "on-ramp") {
      const quote = await fiatGateway.getOnRampQuote(amount, cryptoToken, currency)
      return Response.json({ success: true, quote })
    } else if (type === "off-ramp") {
      const quote = await fiatGateway.getOffRampQuote(amount, cryptoToken, currency)
      return Response.json({ success: true, quote })
    }

    return Response.json({ success: false, error: "Invalid type" }, { status: 400 })
  } catch (error) {
    console.error("[v0] Error getting quote:", error)
    return Response.json({ success: false, error: "Failed to get quote" }, { status: 500 })
  }
}
