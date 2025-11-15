import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "@solana/wallet-adapter-react-ui/styles.css"
import "./globals.css"
import { WalletProvider } from "@/providers/wallet-provider"
import { TransactionProvider } from "@/providers/transaction-context"
import { ClientLayout } from "./ClientLayout"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
})

export const metadata: Metadata = {
  title: "Yewd - Dark-Tech Web3 Transaction Platform",
  description: "Send Crypto. Earn Crypto. Experience the future of decentralized transfers.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${montserrat.variable} ${spaceGrotesk.variable}`}>
      <body className={`font-sans antialiased bg-background text-foreground`}>
        <WalletProvider>
          <TransactionProvider>
            <ClientLayout>{children}</ClientLayout>
          </TransactionProvider>
        </WalletProvider>
        <Analytics />
      </body>
    </html>
  )
}
