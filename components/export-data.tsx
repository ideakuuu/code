"use client"

import { useTransactions } from "@/providers/transaction-context"
import { Button } from "@/components/ui/button"
import { FileJson, FileText } from "lucide-react"

export function ExportData() {
  const { transactions } = useTransactions()

  const handleExportCSV = () => {
    const headers = ["ID", "Type", "From Token", "To Token", "Amount", "Status", "Fee", "Timestamp"]
    const rows = transactions.map((tx) => [
      tx.id,
      tx.type,
      tx.fromToken,
      tx.toToken,
      tx.amount,
      tx.status,
      tx.fee,
      tx.timestamp.toISOString(),
    ])

    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n")
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `transactions_${new Date().toISOString().split("T")[0]}.csv`
    a.click()
  }

  const handleExportJSON = () => {
    const jsonContent = JSON.stringify(transactions, null, 2)
    const blob = new Blob([jsonContent], { type: "application/json" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `transactions_${new Date().toISOString().split("T")[0]}.json`
    a.click()
  }

  if (transactions.length === 0) return null

  return (
    <div className="flex gap-2">
      <Button
        onClick={handleExportCSV}
        className="bg-card border border-primary/30 text-foreground hover:bg-card/80 text-sm"
        size="sm"
      >
        <FileText className="h-4 w-4 mr-2" />
        CSV
      </Button>
      <Button
        onClick={handleExportJSON}
        className="bg-card border border-primary/30 text-foreground hover:bg-card/80 text-sm"
        size="sm"
      >
        <FileJson className="h-4 w-4 mr-2" />
        JSON
      </Button>
    </div>
  )
}
