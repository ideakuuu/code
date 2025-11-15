"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

export type ChainType = "solana" | "base"

interface ChainContextType {
  selectedChain: ChainType
  setSelectedChain: (chain: ChainType) => void
}

const ChainContext = createContext<ChainContextType | undefined>(undefined)

export function ChainProvider({ children }: { children: React.ReactNode }) {
  const [selectedChain, setSelectedChain] = useState<ChainType>("solana")

  return <ChainContext.Provider value={{ selectedChain, setSelectedChain }}>{children}</ChainContext.Provider>
}

export function useChain() {
  const context = useContext(ChainContext)
  if (!context) {
    throw new Error("useChain must be used within ChainProvider")
  }
  return context
}
