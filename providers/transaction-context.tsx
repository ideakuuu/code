"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

export interface Transaction {
  id: string
  type: "send" | "swap" | "stake" | "unstake"
  fromToken: string
  toToken: string
  amount: number
  status: "pending" | "completed" | "failed"
  timestamp: Date
  txHash?: string
  fee: number
}

interface TransactionContextType {
  transactions: Transaction[]
  addTransaction: (tx: Transaction) => void
  updateTransaction: (id: string, updates: Partial<Transaction>) => void
  clearTransactions: () => void
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined)

export function TransactionProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([])

  const addTransaction = useCallback((tx: Transaction) => {
    setTransactions((prev) => [tx, ...prev])
  }, [])

  const updateTransaction = useCallback((id: string, updates: Partial<Transaction>) => {
    setTransactions((prev) => prev.map((tx) => (tx.id === id ? { ...tx, ...updates } : tx)))
  }, [])

  const clearTransactions = useCallback(() => {
    setTransactions([])
  }, [])

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction, updateTransaction, clearTransactions }}>
      {children}
    </TransactionContext.Provider>
  )
}

export function useTransactions() {
  const context = useContext(TransactionContext)
  if (!context) {
    throw new Error("useTransactions must be used within TransactionProvider")
  }
  return context
}
