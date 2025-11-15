"use client"

import { useState } from "react"
import { useWalletState } from "@/hooks/use-wallet-state"
import { SendTokensModal } from "./send-tokens-modal"
import { SwapTokensModal } from "./swap-tokens-modal"
import { Button } from "@/components/ui/button"
import { Send, Repeat2, TrendingUp } from "lucide-react"

export function TransactionActions() {
  const { isConnected } = useWalletState()
  const [showSendModal, setShowSendModal] = useState(false)
  const [showSwapModal, setShowSwapModal] = useState(false)

  if (!isConnected) {
    return null
  }

  return (
    <>
      <div className="flex gap-4 mt-12 mb-12">
        <Button
          onClick={() => setShowSendModal(true)}
          className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-background font-semibold py-6"
        >
          <Send className="h-5 w-5 mr-2" />
          Send
        </Button>
        <Button
          onClick={() => setShowSwapModal(true)}
          className="flex-1 bg-gradient-to-r from-accent to-primary hover:opacity-90 text-background font-semibold py-6"
        >
          <Repeat2 className="h-5 w-5 mr-2" />
          Swap
        </Button>
        <Button className="flex-1 bg-gradient-to-r from-secondary to-accent hover:opacity-90 text-background font-semibold py-6">
          <TrendingUp className="h-5 w-5 mr-2" />
          Stake
        </Button>
      </div>

      <SendTokensModal isOpen={showSendModal} onClose={() => setShowSendModal(false)} />
      <SwapTokensModal isOpen={showSwapModal} onClose={() => setShowSwapModal(false)} />
    </>
  )
}
