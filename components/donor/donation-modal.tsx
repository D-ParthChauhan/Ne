"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Cause, NGO } from "@/lib/types"

interface DonationModalProps {
  cause: Cause
  ngo: NGO
  onClose: () => void
  onDonate: (amount: string) => Promise<void>
}

export function DonationModal({ cause, ngo, onClose, onDonate }: DonationModalProps) {
  const [amount, setAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleDonate = async () => {
    if (!amount || Number.parseFloat(amount) <= 0) {
      alert("Please enter a valid amount")
      return
    }

    setIsLoading(true)
    try {
      await onDonate(amount)
      setAmount("")
      onClose()
    } catch (error) {
      console.error("Donation error:", error)
      alert("Donation failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Make a Donation</CardTitle>
          <CardDescription>Support {ngo.name}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-semibold mb-2">{cause.name}</h4>
            <p className="text-sm text-muted-foreground">{cause.description}</p>
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Progress</p>
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold">
                {(Number(cause.raisedAmount) / 1e18).toFixed(2)} / {(Number(cause.targetAmount) / 1e18).toFixed(2)} ETH
              </span>
              <span className="text-sm">
                {((Number(cause.raisedAmount) / Number(cause.targetAmount)) * 100).toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full"
                style={{
                  width: `${Math.min((Number(cause.raisedAmount) / Number(cause.targetAmount)) * 100, 100)}%`,
                }}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Donation Amount (ETH)</label>
            <Input
              type="number"
              placeholder="0.5"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.01"
              min="0"
              disabled={isLoading}
            />
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} disabled={isLoading} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleDonate} disabled={isLoading} className="flex-1 bg-primary hover:bg-primary/90">
              {isLoading ? "Processing..." : "Donate"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
