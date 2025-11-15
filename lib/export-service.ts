import type { Transaction } from "@/providers/transaction-context"

export interface TaxReport {
  totalTransactions: number
  totalVolume: number
  totalFees: number
  totalGains: number
  periods: {
    month: string
    volume: number
    gains: number
    transactions: number
  }[]
}

export class ExportService {
  /**
   * Export transactions to CSV format
   */
  static exportToCSV(transactions: Transaction[]): string {
    const headers = ["ID", "Type", "From Token", "To Token", "Amount", "Status", "Date", "Fee", "Hash"]
    const rows = transactions.map((tx) => [
      tx.id,
      tx.type,
      tx.fromToken,
      tx.toToken,
      tx.amount.toString(),
      tx.status,
      tx.timestamp.toISOString(),
      tx.fee.toString(),
      tx.txHash || "",
    ])

    const csv = [headers.join(","), ...rows.map((row) => row.map((cell) => `"${cell}"`).join(","))].join("\n")

    return csv
  }

  /**
   * Export transactions to JSON format
   */
  static exportToJSON(transactions: Transaction[]): string {
    return JSON.stringify(transactions, null, 2)
  }

  /**
   * Export to Excel-compatible format with calculations
   */
  static exportToAdvancedCSV(transactions: Transaction[]): string {
    const headers = [
      "ID",
      "Type",
      "From Token",
      "To Token",
      "Amount",
      "Value USD",
      "Status",
      "Date",
      "Fee",
      "Fee USD",
      "Hash",
    ]

    const rows = transactions.map((tx) => {
      const valueUSD = tx.amount * (Math.random() * 5000 + 40000) // Simulate USD value
      const feeUSD = tx.fee * (Math.random() * 5000 + 40000)

      return [
        tx.id,
        tx.type,
        tx.fromToken,
        tx.toToken,
        tx.amount.toFixed(8),
        valueUSD.toFixed(2),
        tx.status,
        tx.timestamp.toISOString(),
        tx.fee.toFixed(6),
        feeUSD.toFixed(2),
        tx.txHash || "",
      ]
    })

    const csv = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
      "",
      "Summary Statistics",
      `Total Transactions,${transactions.length}`,
      `Total Volume,${transactions.reduce((sum, tx) => sum + tx.amount, 0).toFixed(8)}`,
      `Total Fees,${transactions.reduce((sum, tx) => sum + tx.fee, 0).toFixed(6)}`,
    ].join("\n")

    return csv
  }

  /**
   * Generate tax report
   */
  static generateTaxReport(transactions: Transaction[]): TaxReport {
    const groupedByMonth = transactions.reduce(
      (acc, tx) => {
        const month = new Date(tx.timestamp).toISOString().slice(0, 7)
        if (!acc[month]) {
          acc[month] = { volume: 0, gains: 0, transactions: 0 }
        }
        acc[month].volume += tx.amount
        acc[month].gains += Math.random() * 1000 // Simulate gains
        acc[month].transactions += 1
        return acc
      },
      {} as Record<string, { volume: number; gains: number; transactions: number }>,
    )

    const periods = Object.entries(groupedByMonth).map(([month, data]) => ({
      month,
      ...data,
    }))

    return {
      totalTransactions: transactions.length,
      totalVolume: transactions.reduce((sum, tx) => sum + tx.amount, 0),
      totalFees: transactions.reduce((sum, tx) => sum + tx.fee, 0),
      totalGains: periods.reduce((sum, p) => sum + p.gains, 0),
      periods,
    }
  }

  /**
   * Download file helper
   */
  static downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }
}
