"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { NGO, Cause } from "@/lib/types"

// Mock data - replace with contract calls
const mockNGOs: NGO[] = [
  {
    id: "1",
    address: "0x1234567890123456789012345678901234567890",
    name: "Clean Water Initiative",
    description: "Providing clean water to rural communities",
    verified: true,
    totalDonations: BigInt("50000000000000000000"),
    causes: [
      {
        id: "1-1",
        ngoId: "1",
        name: "Well Construction",
        description: "Build water wells in villages",
        targetAmount: BigInt("10000000000000000000"),
        raisedAmount: BigInt("7500000000000000000"),
        image: "/water-well.jpg",
      },
      {
        id: "1-2",
        ngoId: "1",
        name: "Water Purification",
        description: "Install purification systems",
        targetAmount: BigInt("15000000000000000000"),
        raisedAmount: BigInt("12000000000000000000"),
        image: "/water-purification.jpg",
      },
    ],
  },
  {
    id: "2",
    address: "0x0987654321098765432109876543210987654321",
    name: "Education for All",
    description: "Building schools and providing education",
    verified: true,
    totalDonations: BigInt("75000000000000000000"),
    causes: [
      {
        id: "2-1",
        ngoId: "2",
        name: "School Construction",
        description: "Build schools in underserved areas",
        targetAmount: BigInt("20000000000000000000"),
        raisedAmount: BigInt("18000000000000000000"),
        image: "/school-building.jpg",
      },
    ],
  },
]

interface NGODiscoveryProps {
  onSelectCause: (cause: Cause, ngo: NGO) => void
}

export function NGODiscovery({ onSelectCause }: NGODiscoveryProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedNGO, setSelectedNGO] = useState<NGO | null>(null)

  const filteredNGOs = mockNGOs.filter(
    (ngo) =>
      ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ngo.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (selectedNGO) {
    return (
      <div className="space-y-6">
        <Button variant="outline" onClick={() => setSelectedNGO(null)}>
          ← Back to NGOs
        </Button>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl">{selectedNGO.name}</CardTitle>
                <CardDescription>{selectedNGO.description}</CardDescription>
              </div>
              {selectedNGO.verified && (
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">Verified</span>
              )}
            </div>
          </CardHeader>
        </Card>

        <div>
          <h3 className="text-lg font-semibold mb-4">Causes</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {selectedNGO.causes.map((cause) => {
              const progress = (Number(cause.raisedAmount) / Number(cause.targetAmount)) * 100
              return (
                <Card key={cause.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <img
                    src={cause.image || "/placeholder.svg?height=200&width=300&query=cause"}
                    alt={cause.name}
                    className="w-full h-40 object-cover"
                  />
                  <CardContent className="pt-4">
                    <h4 className="font-semibold mb-2">{cause.name}</h4>
                    <p className="text-sm text-muted-foreground mb-4">{cause.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span className="font-semibold">{progress.toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{(Number(cause.raisedAmount) / 1e18).toFixed(2)} ETH raised</span>
                        <span>{(Number(cause.targetAmount) / 1e18).toFixed(2)} ETH target</span>
                      </div>
                    </div>

                    <Button
                      onClick={() => onSelectCause(cause, selectedNGO)}
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      Donate to This Cause
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Discover NGOs</h2>
        <Input
          placeholder="Search NGOs or causes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredNGOs.map((ngo) => (
          <Card
            key={ngo.id}
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedNGO(ngo)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{ngo.name}</CardTitle>
                  <CardDescription>{ngo.description}</CardDescription>
                </div>
                {ngo.verified && (
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">Verified</span>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Donations</p>
                  <p className="text-lg font-semibold">{(Number(ngo.totalDonations) / 1e18).toFixed(2)} ETH</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Active Causes</p>
                  <p className="text-lg font-semibold">{ngo.causes.length}</p>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
