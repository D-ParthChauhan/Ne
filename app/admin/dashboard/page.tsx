"use client"

import { useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { PlatformAnalytics } from "@/components/admin/platform-analytics"
import { SystemHealth } from "@/components/admin/system-health"

export default function AdminDashboard() {
  const { account, disconnectWallet } = useWeb3()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"analytics" | "health">("analytics")

  // Mock data
  const totalDonations = 127.5
  const totalNGOs = 12
  const totalCauses = 28
  const totalWithdrawals = 45

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground font-mono">
              {account?.slice(0, 10)}...{account?.slice(-8)}
            </p>
          </div>
          <Button variant="outline" onClick={disconnectWallet}>
            Disconnect
          </Button>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 flex gap-8">
          <button
            onClick={() => setActiveTab("analytics")}
            className={`py-4 px-2 border-b-2 font-medium transition-colors ${
              activeTab === "analytics" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
            }`}
          >
            Platform Analytics
          </button>
          <button
            onClick={() => setActiveTab("health")}
            className={`py-4 px-2 border-b-2 font-medium transition-colors ${
              activeTab === "health" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
            }`}
          >
            System Health
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "analytics" && (
          <PlatformAnalytics
            totalDonations={totalDonations}
            totalNGOs={totalNGOs}
            totalCauses={totalCauses}
            totalWithdrawals={totalWithdrawals}
          />
        )}
        {activeTab === "health" && <SystemHealth />}
      </main>
    </div>
  )
}
