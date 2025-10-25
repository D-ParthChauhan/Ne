"use client"

import { useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { NGODiscovery } from "@/components/donor/ngo-discovery"
import { DonationModal } from "@/components/donor/donation-modal"
import { DonationHistory } from "@/components/donor/donation-history"
import type { Cause, NGO, Donation } from "@/lib/types"

// Mock data
const mockDonations: Donation[] = [
  {
    id: "1",
    donorAddress: "0x1234567890123456789012345678901234567890",
    ngoId: "1",
    causeId: "1-1",
    amount: BigInt("1000000000000000000"),
    timestamp: Math.floor(Date.now() / 1000) - 86400,
    transactionHash: "0xabcdef1234567890abcdef1234567890abcdef12",
  },
]

export default function DonorDashboard() {
  const { account, userRole, disconnectWallet } = useWeb3()
  const router = useRouter()
  const [selectedCause, setSelectedCause] = useState<Cause | null>(null)
  const [selectedNGO, setSelectedNGO] = useState<NGO | null>(null)
  const [donations, setDonations] = useState<Donation[]>(mockDonations)

  // Redirect if not a donor
  if (userRole !== "donor") {
    router.push("/")
  }

  const handleSelectCause = (cause: Cause, ngo: NGO) => {
    setSelectedCause(cause)
    setSelectedNGO(ngo)
  }

  const handleDonate = async (amount: string) => {
    // TODO: Call smart contract to make donation
    console.log(`Donating ${amount} ETH to cause ${selectedCause?.id}`)

    // Mock: Add to donations list
    const newDonation: Donation = {
      id: String(donations.length + 1),
      donorAddress: account || "",
      ngoId: selectedNGO?.id || "",
      causeId: selectedCause?.id || "",
      amount: BigInt(Math.floor(Number.parseFloat(amount) * 1e18)),
      timestamp: Math.floor(Date.now() / 1000),
      transactionHash: "0x" + Math.random().toString(16).slice(2),
    }
    setDonations([...donations, newDonation])
  }

  const totalDonated = donations.reduce((sum, d) => sum + Number(d.amount), 0) / 1e18

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Donor Dashboard</h1>
            <p className="text-sm text-muted-foreground font-mono">
              {account?.slice(0, 10)}...{account?.slice(-8)}
            </p>
          </div>
          <Button variant="outline" onClick={disconnectWallet}>
            Disconnect
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Donated</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{totalDonated.toFixed(2)} ETH</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Donations Made</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{donations.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Causes Supported</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{new Set(donations.map((d) => d.causeId)).size}</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <NGODiscovery onSelectCause={handleSelectCause} />
          </div>

          <div>
            <DonationHistory donations={donations} />
          </div>
        </div>
      </main>

      {/* Donation Modal */}
      {selectedCause && selectedNGO && (
        <DonationModal
          cause={selectedCause}
          ngo={selectedNGO}
          onClose={() => {
            setSelectedCause(null)
            setSelectedNGO(null)
          }}
          onDonate={handleDonate}
        />
      )}
    </div>
  )
}
