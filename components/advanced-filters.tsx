"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, Filter } from "lucide-react"

interface FilterOptions {
  type: string
  status: string
  dateRange: "7d" | "30d" | "90d" | "all"
  minAmount: string
  maxAmount: string
}

export function AdvancedFilters() {
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState<FilterOptions>({
    type: "all",
    status: "all",
    dateRange: "7d",
    minAmount: "",
    maxAmount: "",
  })

  const handleReset = () => {
    setFilters({
      type: "all",
      status: "all",
      dateRange: "7d",
      minAmount: "",
      maxAmount: "",
    })
  }

  const isFiltered = Object.values(filters).some((v) => v !== "all" && v !== "7d" && v !== "")

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-primary/10 rounded-lg transition inline-flex items-center gap-2"
      >
        <Filter className="h-5 w-5 text-primary" />
        <span className="text-sm text-muted-foreground">Filters</span>
        {isFiltered && <span className="w-2 h-2 bg-accent rounded-full" />}
      </motion.button>

      {isOpen && (
        <motion.div
          className="mt-4 p-4 rounded-lg border border-primary/30 bg-card/50 backdrop-blur space-y-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          {/* Transaction Type */}
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Transaction Type</label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="w-full bg-background/50 border border-primary/20 rounded px-3 py-2 text-sm text-foreground"
            >
              <option value="all">All Types</option>
              <option value="send">Send</option>
              <option value="swap">Swap</option>
              <option value="stake">Stake</option>
              <option value="unstake">Unstake</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full bg-background/50 border border-primary/20 rounded px-3 py-2 text-sm text-foreground"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          {/* Date Range */}
          <div>
            <label className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              Date Range
            </label>
            <div className="grid grid-cols-4 gap-2">
              {["7d", "30d", "90d", "all"].map((range) => (
                <button
                  key={range}
                  onClick={() => setFilters({ ...filters, dateRange: range as any })}
                  className={`px-3 py-2 rounded text-xs font-semibold transition ${
                    filters.dateRange === range
                      ? "bg-primary text-background"
                      : "bg-background/50 text-muted-foreground hover:text-primary"
                  }`}
                >
                  {range === "all" ? "All" : range}
                </button>
              ))}
            </div>
          </div>

          {/* Amount Range */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">Min Amount</label>
              <Input
                type="number"
                placeholder="0"
                value={filters.minAmount}
                onChange={(e) => setFilters({ ...filters, minAmount: e.target.value })}
                className="bg-background/50 border-primary/20"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">Max Amount</label>
              <Input
                type="number"
                placeholder="1000"
                value={filters.maxAmount}
                onChange={(e) => setFilters({ ...filters, maxAmount: e.target.value })}
                className="bg-background/50 border-primary/20"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              onClick={handleReset}
              className="flex-1 bg-card border border-primary/30 text-foreground hover:bg-card/80"
              size="sm"
            >
              Reset
            </Button>
            <Button
              onClick={() => setIsOpen(false)}
              className="flex-1 bg-primary text-background hover:bg-primary/90"
              size="sm"
            >
              Apply
            </Button>
          </div>
        </motion.div>
      )}
    </>
  )
}
