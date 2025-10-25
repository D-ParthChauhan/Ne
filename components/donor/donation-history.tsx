"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Donation } from "@/lib/types"

interface DonationHistoryProps {
  donations: Donation[]
}

export function DonationHistory({ donations }: DonationHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Donations</CardTitle>
        <CardDescription>Track all your contributions</CardDescription>
      </CardHeader>
      <CardContent>
        {donations.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No donations yet. Start making an impact!</p>
        ) : (
          <div className="space-y-4">
            {donations.map((donation) => (
              <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-semibold">Cause #{donation.causeId}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(donation.timestamp * 1000).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{(Number(donation.amount) / 1e18).toFixed(4)} ETH</p>
                  <p className="text-xs text-muted-foreground font-mono">{donation.transactionHash.slice(0, 10)}...</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
