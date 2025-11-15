import { PublicKey } from "@solana/web3.js"

/**
 * Validate Solana address format
 */
export function isValidSolanaAddress(address: string): boolean {
  try {
    new PublicKey(address)
    return true
  } catch {
    return false
  }
}

/**
 * Truncate wallet address for display
 */
export function truncateAddress(address: string, chars = 4): string {
  if (!address) return ""
  return `${address.slice(0, chars)}...${address.slice(-chars)}`
}

/**
 * Convert lamports to SOL
 */
export function lamportsToSol(lamports: number): number {
  return lamports / 1_000_000_000
}

/**
 * Convert SOL to lamports
 */
export function solToLamports(sol: number): number {
  return sol * 1_000_000_000
}

/**
 * Estimate transaction fee
 */
export function estimateTransactionFee(baseFeeLamports = 5000): number {
  return lamportsToSol(baseFeeLamports)
}
