"use client"

import { useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { CauseManager } from "@/components/ngo/cause-manager"
import { WithdrawalRequests } from "@/components/ngo/withdrawal-requests"
import { DonationAnalytics } from "@/components/ngo/donation-analytics"
import type { Cause, WithdrawalRequest } from "@/lib/types"

// Mock data
const mockCauses: Cause[] = [
  {
    id: "1-1",
    ngoId: "1",
    name: "Well Construction",
    description: "Build water wells in villages",
    targetAmount: BigInt("10000000000000000000"),
    raisedAmount: BigInt("7500000000000000000"),
  },
  {
    id: "1-2",
    ngoId: "1",
    name: "Water Purification",
    description: "Install purification systems",
    targetAmount: BigInt("15000000000000000000"),
    raisedAmount: BigInt("12000000000000000000"),
  },
]

const mockWithdrawals: WithdrawalRequest[] = [
  {
    id: "1",
    ngoId: "1",
    amount: BigInt("2000000000000000000"),
    reason: "Purchase materials for well construction",
    status: "pending",
    createdAt: Math.floor(Date.now() / 1000) - 86400,
  },
  {
    id: "2",
    ngoId: "1",
    amount: BigInt("1500000000000000000"),
    reason: "Labor costs for installation",
    status: "verified",
    createdAt: Math.floor(Date.now() / 1000) - 172800,
    verifiedAt: Math.floor(Date.now() / 1000) - 86400,
    verifiedBy: "0x1234567890123456789012345678901234567890",
  },
]

export default function NGODashboard() {
  const { account, userRole, disconnectWallet } = useWeb3()
  const router = useRouter()
  const [causes, setCauses] = useState<Cause[]>(mockCauses)
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(mockWithdrawals)
  const [activeTab, setActiveTab] = useState<"causes" | "withdrawals" | "analytics">("causes")

  // Redirect if not an NGO
  if (userRole !== "ngo") {
    router.push("/")
  }

  const handleAddCause = (newCause: Omit<Cause, "id" | "raisedAmount">) => {
    const cause: Cause = {
      ...newCause,
      id: String(causes.length + 1),
      raisedAmount: BigInt(0),
    }
    setCauses([...causes, cause])
  }

  const handleRequestWithdrawal = (amount: string, reason: string) => {
    const request: WithdrawalRequest = {
      id: String(withdrawals.length + 1),
      ngoId: "1",
      amount: BigInt(Math.floor(Number.parseFloat(amount) * 1e18)),
      reason,
      status: "pending",
      createdAt: Math.floor(Date.now() / 1000),
    }
    setWithdrawals([...withdrawals, request])
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">NGO Dashboard</h1>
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
            onClick={() => setActiveTab("causes")}
            className={`py-4 px-2 border-b-2 font-medium transition-colors ${
              activeTab === "causes" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
            }`}
          >
            Causes
          </button>
          <button
            onClick={() => setActiveTab("withdrawals")}
            className={`py-4 px-2 border-b-2 font-medium transition-colors ${
              activeTab === "withdrawals" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
            }`}
          >
            Withdrawals
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`py-4 px-2 border-b-2 font-medium transition-colors ${
              activeTab === "analytics" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
            }`}
          >
            Analytics
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "causes" && <CauseManager causes={causes} onAddCause={handleAddCause} />}
        {activeTab === "withdrawals" && (
          <WithdrawalRequests requests={withdrawals} onRequestWithdrawal={handleRequestWithdrawal} />
        )}
        {activeTab === "analytics" && <DonationAnalytics causes={causes} />}
      </main>
    </div>
  )
}
