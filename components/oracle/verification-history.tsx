"use client"

import { Card, CardContent } from "@/components/ui/card"
import type { WithdrawalRequest } from "@/lib/types"

interface VerificationHistoryProps {
  requests: WithdrawalRequest[]
}

export function VerificationHistory({ requests }: VerificationHistoryProps) {
  const verifiedRequests = requests.filter((r) => r.status === "verified")
  const rejectedRequests = requests.filter((r) => r.status === "rejected")

  return (
    <div className="space-y-6">
      {/* Verified */}
      {verifiedRequests.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-700">Verified & Approved</h3>
          <div className="space-y-3">
            {verifiedRequests.map((request) => (
              <Card key={request.id} className="border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{(Number(request.amount) / 1e18).toFixed(2)} ETH</p>
                      <p className="text-sm text-muted-foreground">{request.reason}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Verified {new Date(request.verifiedAt! * 1000).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      Verified
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Rejected */}
      {rejectedRequests.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 text-red-700">Rejected</h3>
          <div className="space-y-3">
            {rejectedRequests.map((request) => (
              <Card key={request.id} className="border-red-200 bg-red-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{(Number(request.amount) / 1e18).toFixed(2)} ETH</p>
                      <p className="text-sm text-muted-foreground">{request.reason}</p>
                      {request.rejectionReason && (
                        <p className="text-xs text-red-600 mt-1">Reason: {request.rejectionReason}</p>
                      )}
                    </div>
                    <span className="bg-red-200 text-red-800 px-3 py-1 rounded-full text-sm font-medium">Rejected</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {verifiedRequests.length === 0 && rejectedRequests.length === 0 && (
        <Card>
          <CardContent className="pt-6 text-center text-muted-foreground">No verification history</CardContent>
        </Card>
      )}
    </div>
  )
}
