"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { WithdrawalRequest } from "@/lib/types"

interface VerificationQueueProps {
  requests: WithdrawalRequest[]
  onVerify: (requestId: string) => void
  onReject: (requestId: string, reason: string) => void
}

export function VerificationQueue({ requests, onVerify, onReject }: VerificationQueueProps) {
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null)
  const [rejectionReason, setRejectionReason] = useState("")

  const pendingRequests = requests.filter((r) => r.status === "pending")

  const handleReject = (requestId: string) => {
    if (!rejectionReason.trim()) {
      alert("Please provide a rejection reason")
      return
    }
    onReject(requestId, rejectionReason)
    setSelectedRequest(null)
    setRejectionReason("")
  }

  if (pendingRequests.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-muted-foreground">
          No pending withdrawal requests to verify
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {pendingRequests.map((request) => (
        <Card key={request.id} className="border-yellow-200 bg-yellow-50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">{(Number(request.amount) / 1e18).toFixed(2)} ETH</CardTitle>
                <CardDescription>NGO ID: {request.ngoId}</CardDescription>
              </div>
              <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">Pending</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-1">Reason for Withdrawal</p>
              <p className="text-sm text-muted-foreground">{request.reason}</p>
            </div>

            <div>
              <p className="text-sm font-medium mb-1">Requested</p>
              <p className="text-sm text-muted-foreground">{new Date(request.createdAt * 1000).toLocaleString()}</p>
            </div>

            {selectedRequest === request.id ? (
              <div className="space-y-3 pt-4 border-t">
                <div>
                  <label className="text-sm font-medium mb-2 block">Rejection Reason (if rejecting)</label>
                  <input
                    type="text"
                    placeholder="e.g., Insufficient documentation"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => onVerify(request.id)} className="flex-1 bg-green-600 hover:bg-green-700">
                    Approve
                  </Button>
                  <Button
                    onClick={() => handleReject(request.id)}
                    variant="outline"
                    className="flex-1 bg-red-50 hover:bg-red-100 text-red-700"
                  >
                    Reject
                  </Button>
                  <Button
                    onClick={() => {
                      setSelectedRequest(null)
                      setRejectionReason("")
                    }}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <Button onClick={() => setSelectedRequest(request.id)} className="w-full bg-primary hover:bg-primary/90">
                Review Request
              </Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
