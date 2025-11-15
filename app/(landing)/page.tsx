"use client"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { TrendingUp, Lock } from "lucide-react"
import Link from "next/link"

const FloatingParticles = () => {
  const particles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 8 + Math.random() * 4,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-primary/30 rounded-full"
          style={{ top: `${p.top}%`, left: `${p.left}%` }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <FloatingParticles />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

        <motion.div
          className="text-center z-10 max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 font-sans leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Send Crypto
            </span>
            <br />
            <span className="text-foreground">Earn Crypto</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Every transfer is an experience, not just a transaction. Experience micro-yield in real-time as you move
            crypto across networks.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link
              href="/dashboard"
              className="glass-dark px-8 py-4 rounded-lg border-glow-cyan hover:shadow-lg hover:shadow-primary/50 transition font-semibold text-primary"
            >
              Connect Wallet
            </Link>
            <Link
              href="/demo"
              className="px-8 py-4 rounded-lg border border-primary/30 hover:border-primary/60 transition font-semibold text-foreground"
            >
              Try Demo
            </Link>
          </motion.div>

          {/* Feature Showcase */}
          <motion.div
            className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {[
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "Real-time Yield",
                desc: "Watch your rewards accumulate in real-time with every transaction",
              },
              {
                icon: <Lock className="w-6 h-6" />,
                title: "Cross-Chain Support",
                desc: "Lightning-fast transactions on the Solana blockchain",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="glass-dark p-6 rounded-lg border-l-2 border-accent hover:border-primary transition"
                whileHover={{ y: -5 }}
              >
                <div className="text-accent mb-3 neon-lime">{feature.icon}</div>
                <h3 className="font-semibold text-foreground mb-2 text-sm">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
    </main>
  )
}
