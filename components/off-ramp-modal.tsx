"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, TrendingDown, ArrowRight, Zap } from "lucide-react"
import { fiatGateway, type OffRampQuote, type PaymentMethod, type FiatCurrency } from "@/lib/fiat-gateway"
import { Card } from "@/components/ui/card"

interface OffRampModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function OffRampModal({ open, onOpenChange }: OffRampModalProps) {
  const [cryptoAmount, setCryptoAmount] = useState("")
  const [currency, setCurrency] = useState<FiatCurrency>("USD")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("instant_bank")
  const [bankAccount, setBankAccount] = useState("")
  const [quote, setQuote] = useState<OffRampQuote | null>(null)
  const [loading, setLoading] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [error, setError] = useState("")

  const handleGetQuote = async () => {
    setError("")
    if (!cryptoAmount || Number(cryptoAmount) <= 0) {
      setError("Please enter a valid amount")
      return
    }

    setLoading(true)
    try {
      const newQuote = await fiatGateway.getOffRampQuote(Number(cryptoAmount), "SOL", currency)
      const supportedMethods = fiatGateway.getSupportedPaymentMethods(currency)
      setPaymentMethod(supportedMethods[0])
      setQuote(newQuote)
    } catch (err) {
      setError("Failed to get quote")
    } finally {
      setLoading(false)
    }
  }

  const handleInitiate = async () => {
    if (!quote) {
      setError("Please get a quote first")
      return
    }
    if (!bankAccount) {
      setError(currency === "NGN" ? "Please enter your account number" : "Please enter your IBAN or account")
      return
    }
    setLoading(true)
    try {
      await fiatGateway.initiateOffRamp(quote, paymentMethod, bankAccount)
      setCompleted(true)
    } catch (err) {
      setError("Failed to initiate transaction")
    } finally {
      setLoading(false)
    }
  }

  const supportedMethods = fiatGateway.getSupportedPaymentMethods(currency)

  const getPaymentMethodLabel = (method: PaymentMethod): string => {
    const labels: Record<PaymentMethod, string> = {
      bank_transfer: "Bank Transfer",
      instant_bank: "Instant Bank Transfer",
      card: "Visa / Mastercard",
      paypal: "PayPal",
      apple_pay: "Apple Pay",
      ussd: "USSD (Mobile)",
    }
    return labels[method]
  }

  const getBankAccountPlaceholder = (): string => {
    switch (currency) {
      case "NGN":
        return "1234567890"
      case "EUR":
      case "GBP":
      case "CAD":
        return "DE89370400440532013000"
      case "AUD":
        return "062-123 123456"
      case "USD":
      default:
        return "123456789"
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            className="bg-card border border-primary/30 rounded-lg p-6 w-full max-w-md"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                <TrendingDown className="h-5 w-5" />
                Sell Crypto
              </h2>
              <button onClick={() => onOpenChange(false)} className="p-1 hover:bg-primary/10 rounded transition">
                <X className="h-5 w-5" />
              </button>
            </div>

            {!completed ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Amount (SOL)</label>
                  <Input
                    type="number"
                    placeholder="1.5"
                    value={cryptoAmount}
                    onChange={(e) => setCryptoAmount(e.target.value)}
                    className="bg-background/50 border-primary/20"
                    disabled={!!quote}
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Receive Currency</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as FiatCurrency)}
                    className="w-full px-3 py-2 rounded bg-background/50 border border-primary/20 text-foreground"
                    disabled={!!quote}
                  >
                    {["USD", "EUR", "GBP", "CAD", "AUD", "NGN"].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {!quote ? (
                  <Button
                    onClick={handleGetQuote}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-primary to-secondary text-background font-semibold"
                  >
                    {loading ? "Getting Quote..." : "Get Quote"}
                  </Button>
                ) : (
                  <>
                    <Card className="border-primary/20 bg-background/50 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">You send</span>
                        <span className="text-lg font-semibold text-foreground">
                          {quote.cryptoAmount.toFixed(8)} SOL
                        </span>
                      </div>
                      <div className="flex justify-center">
                        <ArrowRight className="h-4 w-4 text-primary rotate-90" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">You receive</span>
                        <span className="text-lg font-semibold text-primary">
                          {quote.fiatAmount.toFixed(2)} {quote.fiatCurrency}
                        </span>
                      </div>
                      <div className="border-t border-primary/10 pt-3 text-sm">
                        <div className="flex justify-between mb-2">
                          <span className="text-muted-foreground">Fee</span>
                          <span className="text-destructive">{quote.fee.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center justify-between text-primary gap-1 bg-primary/10 p-2 rounded">
                          <div className="flex items-center gap-1">
                            <Zap className="h-4 w-4" />
                            <span className="font-semibold text-xs">Instant Settlement</span>
                          </div>
                        </div>
                      </div>
                    </Card>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Payment Method</label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                        className="w-full px-3 py-2 rounded bg-background/50 border border-primary/20 text-foreground"
                      >
                        {supportedMethods.map((method) => (
                          <option key={method} value={method}>
                            {getPaymentMethodLabel(method)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        {currency === "NGN"
                          ? "Account Number"
                          : currency === "AUD"
                            ? "Account Details (BSB-Account)"
                            : "IBAN / Account"}
                      </label>
                      <Input
                        placeholder={getBankAccountPlaceholder()}
                        value={bankAccount}
                        onChange={(e) => setBankAccount(e.target.value)}
                        className="bg-background/50 border-primary/20"
                      />
                    </div>

                    <Button
                      onClick={handleInitiate}
                      disabled={loading || !bankAccount}
                      className="w-full bg-gradient-to-r from-primary to-secondary text-background font-semibold"
                    >
                      {loading ? "Processing..." : "Confirm Sale"}
                    </Button>
                  </>
                )}

                {error && (
                  <div className="bg-destructive/10 border border-destructive/50 rounded p-3">
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-12 h-12 rounded-full bg-primary/20 mx-auto flex items-center justify-center"
                >
                  <Zap className="h-6 w-6 text-primary" />
                </motion.div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Sale Complete</h3>
                  <p className="text-sm text-muted-foreground">
                    Your funds have been instantly transferred to your account. Settlement is complete!
                  </p>
                </div>
                <Button onClick={() => onOpenChange(false)} className="w-full">
                  Done
                </Button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
