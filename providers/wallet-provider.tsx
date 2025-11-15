"use client"

import type React from "react"
import { useMemo } from "react"
import { ConnectionProvider, WalletProvider as SolanaWalletProvider } from "@solana/wallet-adapter-react"
import { PhantomWalletAdapter, SolflareWalletAdapter } from "@solana/wallet-adapter-wallets"
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui"
import { Connection } from "@solana/web3.js"

const RPC_ENDPOINTS = [
  "https://api.mainnet-beta.solana.com", // Official Solana endpoint
  "https://solana-api.projectserum.com", // Project Serum endpoint
  "https://rpc.ankr.com/solana", // Ankr endpoint
]

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const endpoint = useMemo(() => {
    // Use the first RPC endpoint; in production you might implement failover
    return RPC_ENDPOINTS[0]
  }, [])

  const connection = useMemo(
    () =>
      new Connection(endpoint, {
        commitment: "confirmed",
        wsEndpoint: endpoint.replace("https", "wss"),
      }),
    [endpoint],
  )

  const wallets = useMemo(() => [new PhantomWalletAdapter(), new SolflareWalletAdapter()], [])

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>{children}</WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  )
}
