"use client"

import { useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { VerificationQueue } from "@/components/oracle/verification-queue"
import { VerificationHistory } from "@/components/oracle/verification-history"
import { OracleAnalytics } from "@/components/oracle/oracle-analytics"
import type { WithdrawalRequest } from "@/lib/types"

// Mock data
const mockRequests: WithdrawalRequest[] = [
  {
    id: "1",
    ngoId: "1",
    amount: BigInt("2000000000000000000"),
    reason: "Purchase materials for well construction",
    status: "pending",
    createdAt: Math.floor(Date.now() / 1000) - 3600,
  },
  {
    id: "2",
    ngoId: "2",
    amount: BigInt("3500000000000000000"),
    reason: "School construction materials",
    status: "pending",
    createdAt: Math.floor(Date.now() / 1000) - 7200,
  },
  {
    id: "3",
    ngoId: "1",
    amount: BigInt("1500000000000000000"),
    reason: "Labor costs for installation",
    status: "verified",
    createdAt: Math.floor(Date.now() / 1000) - 86400,
    verifiedAt: Math.floor(Date.now() / 1000) - 43200,
    verifiedBy: "0x1234567890123456789012345678901234567890",
  },
  {
    id: "4",
    ngoId: "2",
    amount: BigInt("1000000000000000000"),
    reason: "Suspicious withdrawal request",
    status: "rejected",
    createdAt: Math.floor(Date.now() / 1000) - 172800,
    rejectionReason: "Insufficient documentation provided",
  },
]

export default function OracleDashboard() {
  const { account, userRole, disconnectWallet } = useWeb3()
  const router = useRouter()
  const [requests, setRequests] = useState<WithdrawalRequest[]>(mockRequests)
  const [activeTab, setActiveTab] = useState<"queue" | "history" | "analytics">("queue")

  // Redirect if not an oracle
  if (userRole !== "oracle") {
    router.push("/")
  }

  const handleVerify = (requestId: string) => {
    setRequests(
      requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: "verified" as const,
              verifiedAt: Math.floor(Date.now() / 1000),
              verifiedBy: account || "",
            }
          : r,
      ),
    )
  }

  const handleReject = (requestId: string, reason: string) => {
    setRequests(
      requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: "rejected" as const,
              rejectionReason: reason,
            }
          : r,
      ),
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Oracle Dashboard</h1>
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
            onClick={() => setActiveTab("queue")}
            className={`py-4 px-2 border-b-2 font-medium transition-colors ${
              activeTab === "queue" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
            }`}
          >
            Verification Queue
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`py-4 px-2 border-b-2 font-medium transition-colors ${
              activeTab === "history" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
            }`}
          >
            History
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
        {activeTab === "queue" && (
          <VerificationQueue requests={requests} onVerify={handleVerify} onReject={handleReject} />
        )}
        {activeTab === "history" && <VerificationHistory requests={requests} />}
        {activeTab === "analytics" && <OracleAnalytics requests={requests} />}
      </main>
    </div>
  )
}
