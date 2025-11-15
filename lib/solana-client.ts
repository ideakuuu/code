import { Connection, PublicKey, SystemProgram, Transaction, LAMPORTS_PER_SOL } from "@solana/web3.js"
import {
  createTransferCheckedInstruction,
  getAssociatedTokenAddress,
  createAssociatedTokenAccountInstruction,
} from "@solana/spl-token"

const MAINNET_RPC = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com"

export class SolanaClient {
  private connection: Connection

  constructor() {
    this.connection = new Connection(MAINNET_RPC, "confirmed")
  }

  /**
   * Send SOL to a recipient with proper transaction signing
   */
  async sendSOL(fromWallet: any, toAddress: string, amount: number): Promise<string> {
    try {
      if (!fromWallet.publicKey) throw new Error("Wallet not connected")

      const toPublicKey = new PublicKey(toAddress)
      const lamports = Math.floor(amount * LAMPORTS_PER_SOL)

      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: fromWallet.publicKey,
          toPubkey: toPublicKey,
          lamports,
        }),
      )

      transaction.feePayer = fromWallet.publicKey
      transaction.recentBlockhash = (await this.connection.getLatestBlockhash()).blockhash

      const signedTx = await fromWallet.signTransaction(transaction)
      const txHash = await this.connection.sendRawTransaction(signedTx.serialize())

      await this.connection.confirmTransaction(txHash, "confirmed")

      return txHash
    } catch (error) {
      console.error("[v0] Error sending SOL:", error)
      throw new Error(`Failed to send SOL: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  /**
   * Send SPL tokens with proper verification
   */
  async sendToken(
    fromWallet: any,
    toAddress: string,
    tokenMint: string,
    amount: number,
    decimals = 6,
  ): Promise<string> {
    try {
      if (!fromWallet.publicKey) throw new Error("Wallet not connected")

      const toPublicKey = new PublicKey(toAddress)
      const mintPublicKey = new PublicKey(tokenMint)

      const fromTokenAccount = await getAssociatedTokenAddress(mintPublicKey, fromWallet.publicKey)

      const toTokenAccount = await getAssociatedTokenAddress(mintPublicKey, toPublicKey)

      const transaction = new Transaction()

      // Check if recipient token account exists
      const toAccountInfo = await this.connection.getAccountInfo(toTokenAccount)
      if (!toAccountInfo) {
        transaction.add(
          createAssociatedTokenAccountInstruction(fromWallet.publicKey, toTokenAccount, toPublicKey, mintPublicKey),
        )
      }

      const tokenAmount = Math.floor(amount * Math.pow(10, decimals))

      transaction.add(
        createTransferCheckedInstruction(
          fromTokenAccount,
          mintPublicKey,
          toTokenAccount,
          fromWallet.publicKey,
          tokenAmount,
          decimals,
        ),
      )

      transaction.feePayer = fromWallet.publicKey
      transaction.recentBlockhash = (await this.connection.getLatestBlockhash()).blockhash

      const signedTx = await fromWallet.signTransaction(transaction)
      const txHash = await this.connection.sendRawTransaction(signedTx.serialize())

      await this.connection.confirmTransaction(txHash, "confirmed")

      return txHash
    } catch (error) {
      console.error("[v0] Error sending token:", error)
      throw new Error(`Failed to send token: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  /**
   * Get token balance for an address
   */
  async getTokenBalance(address: string, tokenMint: string): Promise<number> {
    try {
      const publicKey = new PublicKey(address)
      const mintPublicKey = new PublicKey(tokenMint)

      const tokenAccount = await getAssociatedTokenAddress(mintPublicKey, publicKey)

      const balance = await this.connection.getTokenAccountBalance(tokenAccount)
      return balance.value.uiAmount || 0
    } catch (error) {
      console.error("[v0] Error getting token balance:", error)
      return 0
    }
  }

  /**
   * Get SOL balance for an address
   */
  async getSolBalance(address: string): Promise<number> {
    try {
      const publicKey = new PublicKey(address)
      const lamports = await this.connection.getBalance(publicKey)
      return lamports / LAMPORTS_PER_SOL
    } catch (error) {
      console.error("[v0] Error getting SOL balance:", error)
      return 0
    }
  }

  /**
   * Verify transaction status on chain
   */
  async getTransactionStatus(txHash: string): Promise<"confirmed" | "failed" | "pending"> {
    try {
      const status = await this.connection.getSignatureStatus(txHash)

      if (!status.value) return "pending"
      if (status.value.err) return "failed"
      if (status.value.confirmations !== null) return "confirmed"

      return "pending"
    } catch (error) {
      console.error("[v0] Error checking transaction status:", error)
      return "pending"
    }
  }

  /**
   * Get transaction details
   */
  async getTransaction(txHash: string) {
    try {
      return await this.connection.getTransaction(txHash)
    } catch (error) {
      console.error("[v0] Error fetching transaction:", error)
      return null
    }
  }
}

export const solanaClient = new SolanaClient()
