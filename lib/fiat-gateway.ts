export type FiatCurrency = "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "NGN"
export type PaymentMethod = "bank_transfer" | "card" | "paypal" | "apple_pay" | "ussd" | "instant_bank"

export interface OnRampQuote {
  id: string
  fiatAmount: number
  fiatCurrency: FiatCurrency
  cryptoAmount: number
  cryptoToken: string
  rate: number
  fee: number
  feePct: number
  processingTime: "instant" | "< 1 minute"
  expiresIn: number
}

export interface OffRampQuote {
  id: string
  cryptoAmount: number
  cryptoToken: string
  fiatAmount: number
  fiatCurrency: FiatCurrency
  rate: number
  fee: number
  feePct: number
  processingTime: "instant" | "< 1 minute"
  expiresIn: number
}

export interface Transaction {
  id: string
  type: "on-ramp" | "off-ramp"
  status: "pending" | "processing" | "completed" | "failed"
  timestamp: Date
  fiatAmount?: number
  fiatCurrency?: FiatCurrency
  cryptoAmount: number
  cryptoToken: string
  paymentMethod?: PaymentMethod
  bankAccount?: string
}

export class FiatGateway {
  private exchangeRates: Record<FiatCurrency, number> = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    CAD: 1.36,
    AUD: 1.53,
    NGN: 1500,
  }

  private transactions: Transaction[] = []

  /**
   * Get on-ramp quote (fiat to crypto)
   */
  async getOnRampQuote(
    fiatAmount: number,
    cryptoToken: string,
    fiatCurrency: FiatCurrency = "USD",
  ): Promise<OnRampQuote> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const rate = Math.random() * 5000 + 40000
    const feePercentage = fiatCurrency === "NGN" ? 0.005 : 0.01
    const fee = Math.max(fiatAmount * feePercentage, 1)
    const totalFiat = fiatAmount + fee
    const cryptoAmount = totalFiat / rate

    return {
      id: `quote_${Date.now()}`,
      fiatAmount,
      fiatCurrency,
      cryptoAmount: Number(cryptoAmount.toFixed(8)),
      cryptoToken,
      rate: Number(rate.toFixed(2)),
      fee: Number(fee.toFixed(2)),
      feePct: feePercentage * 100,
      processingTime: "instant",
      expiresIn: 600,
    }
  }

  /**
   * Get off-ramp quote (crypto to fiat)
   */
  async getOffRampQuote(
    cryptoAmount: number,
    cryptoToken: string,
    fiatCurrency: FiatCurrency = "USD",
  ): Promise<OffRampQuote> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const rate = Math.random() * 5000 + 40000
    const fiatAmount = cryptoAmount * rate
    const feePercentage = fiatCurrency === "NGN" ? 0.005 : 0.01
    const fee = Math.max(fiatAmount * feePercentage, 1)
    const netFiat = fiatAmount - fee

    return {
      id: `quote_${Date.now()}`,
      cryptoAmount,
      cryptoToken,
      fiatAmount: Number(netFiat.toFixed(2)),
      fiatCurrency,
      rate: Number(rate.toFixed(2)),
      fee: Number(fee.toFixed(2)),
      feePct: feePercentage * 100,
      processingTime: "instant",
      expiresIn: 600,
    }
  }

  /**
   * Initiate on-ramp transaction
   */
  async initiateOnRamp(quote: OnRampQuote, paymentMethod: PaymentMethod, bankAccount?: string): Promise<Transaction> {
    const tx: Transaction = {
      id: `tx_${Date.now()}`,
      type: "on-ramp",
      status: "pending",
      timestamp: new Date(),
      fiatAmount: quote.fiatAmount,
      fiatCurrency: quote.fiatCurrency,
      cryptoAmount: quote.cryptoAmount,
      cryptoToken: quote.cryptoToken,
      paymentMethod,
      bankAccount,
    }

    this.transactions.push(tx)

    // Simulate transaction processing
    setTimeout(() => {
      const index = this.transactions.findIndex((t) => t.id === tx.id)
      if (index !== -1) {
        this.transactions[index].status = "processing"
      }
    }, 2000)

    return tx
  }

  /**
   * Initiate off-ramp transaction
   */
  async initiateOffRamp(quote: OffRampQuote, paymentMethod: PaymentMethod, bankAccount: string): Promise<Transaction> {
    const tx: Transaction = {
      id: `tx_${Date.now()}`,
      type: "off-ramp",
      status: "pending",
      timestamp: new Date(),
      cryptoAmount: quote.cryptoAmount,
      cryptoToken: quote.cryptoToken,
      fiatAmount: quote.fiatAmount,
      fiatCurrency: quote.fiatCurrency,
      paymentMethod,
      bankAccount,
    }

    this.transactions.push(tx)

    // Simulate transaction processing
    setTimeout(() => {
      const index = this.transactions.findIndex((t) => t.id === tx.id)
      if (index !== -1) {
        this.transactions[index].status = "processing"
      }
    }, 2000)

    return tx
  }

  /**
   * Get transaction status
   */
  getTransactionStatus(txId: string): Transaction | undefined {
    return this.transactions.find((tx) => tx.id === txId)
  }

  /**
   * Get user transactions
   */
  getUserTransactions(limit = 10): Transaction[] {
    return [...this.transactions].reverse().slice(0, limit)
  }

  /**
   * Get supported payment methods
   */
  getSupportedPaymentMethods(fiatCurrency?: FiatCurrency): PaymentMethod[] {
    if (fiatCurrency === "NGN") {
      return ["instant_bank", "ussd", "card"]
    }
    return ["bank_transfer", "instant_bank", "card", "paypal", "apple_pay"]
  }

  /**
   * Get supported fiat currencies
   */
  getSupportedCurrencies(): FiatCurrency[] {
    return Object.keys(this.exchangeRates) as FiatCurrency[]
  }
}

export const fiatGateway = new FiatGateway()
