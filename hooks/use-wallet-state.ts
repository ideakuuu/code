"use client"

import { useWallet } from "@solana/wallet-adapter-react"
import { useState, useEffect } from "react"

export interface WalletState {
  balance: number
  isConnected: boolean
  address: string | null
  network: string
  isLoading: boolean
}

export function useWalletState() {
  const { publicKey, connected } = useWallet()
  const [balance, setBalance] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!publicKey || !connected) {
      setBalance(0)
      return
    }

    setIsLoading(true)

    // Use backend API instead of direct RPC call
    fetch("/api/wallet/balance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address: publicKey.toString() }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.balance !== undefined) {
          setBalance(data.balance)
        } else {
          console.error("Failed to fetch balance:", data.error)
          setBalance(0)
        }
      })
      .catch((error) => {
        console.error("Failed to fetch balance:", error)
        setBalance(0)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [publicKey, connected])

  return {
    balance,
    isConnected: connected,
    address: publicKey?.toString() ?? null,
    network: "Solana Mainnet",
    isLoading,
  }
}
