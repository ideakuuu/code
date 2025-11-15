"use client"

import { useState } from "react"
import { useTransactions } from "@/providers/transaction-context"
import { ExportService, type TaxReport } from "@/lib/export-service"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download, FileJson, FileText, BarChart3 } from "lucide-react"

export function TransactionExport() {
  const { transactions } = useTransactions()
  const [showTaxReport, setShowTaxReport] = useState(false)
  const [taxReport, setTaxReport] = useState<TaxReport | null>(null)

  const handleExportCSV = () => {
    const csv = ExportService.exportToAdvancedCSV(transactions)
    ExportService.downloadFile(csv, `transactions-${new Date().toISOString().split("T")[0]}.csv`, "text/csv")
  }

  const handleExportJSON = () => {
    const json = ExportService.exportToJSON(transactions)
    ExportService.downloadFile(json, `transactions-${new Date().toISOString().split("T")[0]}.json`, "application/json")
  }

  const handleGenerateTaxReport = () => {
    const report = ExportService.generateTaxReport(transactions)
    setTaxReport(report)
    setShowTaxReport(true)
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button
          onClick={handleExportCSV}
          variant="outline"
          className="flex-1 gap-2 border-primary/30 hover:bg-primary/5 bg-transparent"
        >
          <FileText className="h-4 w-4" />
          Export CSV
        </Button>
        <Button
          onClick={handleExportJSON}
          variant="outline"
          className="flex-1 gap-2 border-primary/30 hover:bg-primary/5 bg-transparent"
        >
          <FileJson className="h-4 w-4" />
          Export JSON
        </Button>
        <Button
          onClick={handleGenerateTaxReport}
          variant="outline"
          className="flex-1 gap-2 border-primary/30 hover:bg-primary/5 bg-transparent"
        >
          <BarChart3 className="h-4 w-4" />
          Tax Report
        </Button>
      </div>

      <AnimatePresence>
        {showTaxReport && taxReport && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
            <Card className="border-primary/20 bg-card/50 backdrop-blur p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Tax Report</h3>
                <button onClick={() => setShowTaxReport(false)} className="text-muted-foreground hover:text-foreground">
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-background/50 p-3 rounded border border-primary/10">
                  <p className="text-xs text-muted-foreground mb-1">Total Transactions</p>
                  <p className="text-lg font-semibold text-foreground">{taxReport.totalTransactions}</p>
                </div>
                <div className="bg-background/50 p-3 rounded border border-primary/10">
                  <p className="text-xs text-muted-foreground mb-1">Total Volume</p>
                  <p className="text-lg font-semibold text-foreground">{taxReport.totalVolume.toFixed(4)}</p>
                </div>
                <div className="bg-background/50 p-3 rounded border border-primary/10">
                  <p className="text-xs text-muted-foreground mb-1">Total Fees</p>
                  <p className="text-lg font-semibold text-destructive">{taxReport.totalFees.toFixed(6)}</p>
                </div>
                <div className="bg-background/50 p-3 rounded border border-primary/10">
                  <p className="text-xs text-muted-foreground mb-1">Estimated Gains</p>
                  <p className="text-lg font-semibold text-primary">${taxReport.totalGains.toFixed(2)}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">Monthly Breakdown</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {taxReport.periods.map((period) => (
                    <div
                      key={period.month}
                      className="flex items-center justify-between text-sm p-2 bg-background/50 rounded"
                    >
                      <span className="text-muted-foreground">{period.month}</span>
                      <div className="flex gap-4 text-right">
                        <div>
                          <p className="text-xs text-muted-foreground">{period.transactions} txs</p>
                          <p className="font-mono text-xs">{period.volume.toFixed(4)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Gains</p>
                          <p className="font-mono text-xs text-primary">${period.gains.toFixed(0)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => {
                  const csv = ExportService.exportToCSV(transactions)
                  ExportService.downloadFile(
                    csv,
                    `tax-report-${new Date().toISOString().split("T")[0]}.csv`,
                    "text/csv",
                  )
                }}
                className="w-full gap-2 bg-gradient-to-r from-primary to-secondary text-background"
              >
                <Download className="h-4 w-4" />
                Download Tax Report
              </Button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
