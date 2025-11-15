export async function fetchBalance(address: string) {
  const response = await fetch("/api/wallet/balance", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address }),
  })
  return response.json()
}

export async function sendTransaction(fromAddress: string, toAddress: string, amount: number, token: string) {
  const response = await fetch("/api/transactions/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fromAddress, toAddress, amount, token }),
  })
  return response.json()
}

export async function swapTokens(
  walletAddress: string,
  fromToken: string,
  toToken: string,
  amount: number,
  slippage = 0.5,
) {
  const response = await fetch("/api/transactions/swap", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      walletAddress,
      fromToken,
      toToken,
      amount,
      slippage,
    }),
  })
  return response.json()
}

export async function stakeTokens(walletAddress: string, amount: number, token: string, pool?: string) {
  const response = await fetch("/api/transactions/stake", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ walletAddress, amount, token, pool }),
  })
  return response.json()
}

export async function getTransactionHistory(address: string, limit = 50, offset = 0) {
  const params = new URLSearchParams({
    address,
    limit: limit.toString(),
    offset: offset.toString(),
  })
  const response = await fetch(`/api/transactions/history?${params}`)
  return response.json()
}

export async function getPrices(tokens: string[]) {
  const params = new URLSearchParams({
    tokens: tokens.join(","),
  })
  const response = await fetch(`/api/market/prices?${params}`)
  return response.json()
}

export async function calculateRoute(fromToken: string, toToken: string, amount: number) {
  const response = await fetch("/api/market/routes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fromToken, toToken, amount }),
  })
  return response.json()
}

export async function getAPY(pool?: string) {
  const params = new URLSearchParams()
  if (pool) params.append("pool", pool)
  const response = await fetch(`/api/yield/apy?${params}`)
  return response.json()
}
