"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { useWallet } from "@solana/wallet-adapter-react"
import { Bell, Moon, Sun, Lock, User, Wallet } from "lucide-react"

export default function SettingsPage() {
  const { publicKey, disconnect } = useWallet()
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [displayName, setDisplayName] = useState("Crypto Trader")
  const [notifications, setNotifications] = useState({
    transactions: true,
    yields: true,
    security: true,
    newsletter: false,
  })
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [theme, setTheme] = useState<"dark" | "neon" | "bright">("dark")

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground mb-12">Manage your account, wallets, and preferences</p>
        </motion.div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <motion.div
            className="glass-card p-8 rounded-lg border-glow-cyan"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Profile</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2 font-grotesk">Display Name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:border-primary transition"
                />
              </div>
              <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition">
                Save Changes
              </button>
            </div>
          </motion.div>

          {/* Wallet Management */}
          <motion.div
            className="glass-card p-8 rounded-lg border-glow-magenta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Wallet className="w-6 h-6 text-secondary" />
              <h2 className="text-2xl font-bold text-foreground">Connected Wallets</h2>
            </div>

            {publicKey && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Solana Wallet (Active)</p>
                    <p className="font-mono text-xs text-primary">
                      {publicKey.toString().slice(0, 8)}...{publicKey.toString().slice(-8)}
                    </p>
                  </div>
                  <button
                    onClick={() => disconnect()}
                    className="px-4 py-2 rounded-lg border border-destructive/50 text-destructive hover:bg-destructive/10 transition font-semibold text-sm"
                  >
                    Disconnect
                  </button>
                </div>
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-border">
              <button className="px-6 py-2 rounded-lg bg-primary/10 border border-primary text-primary font-semibold hover:bg-primary/20 transition">
                Connect Another Wallet
              </button>
            </div>
          </motion.div>

          {/* Theme Settings */}
          <motion.div
            className="glass-card p-8 rounded-lg border-glow-lime"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Sun className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-foreground">Appearance</h2>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-foreground mb-4 font-grotesk">Theme</p>
                <div className="grid grid-cols-3 gap-4">
                  {["dark", "neon", "bright"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t as any)}
                      className={`p-4 rounded-lg border-2 transition capitalize font-semibold text-sm ${
                        theme === t
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-foreground hover:border-primary/50"
                      }`}
                    >
                      {t === "dark" && <Moon className="w-4 h-4 mx-auto mb-2" />}
                      {t === "neon" && <Sun className="w-4 h-4 mx-auto mb-2" />}
                      {t === "bright" && <Sun className="w-4 h-4 mx-auto mb-2" />}
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Notifications Settings */}
          <motion.div
            className="glass-card p-8 rounded-lg border-glow-cyan"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Notifications</h2>
            </div>

            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <motion.div
                  key={key}
                  className="flex items-center justify-between p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition"
                  whileHover={{ x: 5 }}
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground capitalize font-grotesk">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {key === "transactions" && "Alerts for your transactions"}
                      {key === "yields" && "Yield earnings and rewards"}
                      {key === "security" && "Security and account alerts"}
                      {key === "newsletter" && "Weekly market updates"}
                    </p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle(key as any)}
                    className={`w-12 h-7 rounded-full transition flex items-center p-1 ${
                      value ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    <motion.div
                      className="w-5 h-5 rounded-full bg-background"
                      animate={{ x: value ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Security Settings */}
          <motion.div
            className="glass-card p-8 rounded-lg border-glow-magenta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-6 h-6 text-secondary" />
              <h2 className="text-2xl font-bold text-foreground">Security</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                <div>
                  <p className="text-sm font-semibold text-foreground font-grotesk">Two-Factor Authentication</p>
                  <p className="text-xs text-muted-foreground mt-1">Add an extra layer of security</p>
                </div>
                <button
                  onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                  className={`w-12 h-7 rounded-full transition flex items-center p-1 ${
                    twoFactorEnabled ? "bg-accent" : "bg-muted"
                  }`}
                >
                  <motion.div
                    className="w-5 h-5 rounded-full bg-background"
                    animate={{ x: twoFactorEnabled ? 20 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>

              <button className="w-full px-6 py-3 rounded-lg border border-muted text-muted-foreground hover:border-primary/50 hover:text-primary transition font-semibold text-sm">
                Change Password
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
