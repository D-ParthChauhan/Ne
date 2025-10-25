"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { WithdrawalRequest } from "@/lib/types"

interface WithdrawalRequestsProps {
  requests: WithdrawalRequest[]
  onRequestWithdrawal: (amount: string, reason: string) => void
}

export function WithdrawalRequests({ requests, onRequestWithdrawal }: WithdrawalRequestsProps) {
  const [isRequesting, setIsRequesting] = useState(false)
  const [formData, setFormData] = useState({
    amount: "",
    reason: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.amount || !formData.reason) {
      alert("Please fill all fields")
      return
    }

    onRequestWithdrawal(formData.amount, formData.reason)
    setFormData({ amount: "", reason: "" })
    setIsRequesting(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const pendingRequests = requests.filter((r) => r.status === "pending")
  const verifiedRequests = requests.filter((r) => r.status === "verified")
  const rejectedRequests = requests.filter((r) => r.status === "rejected")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Withdrawal Requests</h2>
        <Button onClick={() => setIsRequesting(!isRequesting)} className="bg-primary hover:bg-primary/90">
          {isRequesting ? "Cancel" : "Request Withdrawal"}
        </Button>
      </div>

      {isRequesting && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Request Withdrawal</CardTitle>
            <CardDescription>Submit a withdrawal request for oracle verification</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Amount (ETH)</label>
                <Input
                  type="number"
                  placeholder="5.0"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  step="0.01"
                  min="0"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Reason for Withdrawal</label>
                <Input
                  placeholder="e.g., Purchase materials for well construction"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Submit Request
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Pending Requests */}
      {pendingRequests.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-700">Pending Verification</h3>
          <div className="space-y-3">
            {pendingRequests.map((request) => (
              <Card key={request.id} className="border-yellow-200 bg-yellow-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{(Number(request.amount) / 1e18).toFixed(2)} ETH</p>
                      <p className="text-sm text-muted-foreground">{request.reason}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Requested {new Date(request.createdAt * 1000).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor("pending")}`}>
                      Pending
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Verified Requests */}
      {verifiedRequests.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-700">Verified & Paid</h3>
          <div className="space-y-3">
            {verifiedRequests.map((request) => (
              <Card key={request.id} className="border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{(Number(request.amount) / 1e18).toFixed(2)} ETH</p>
                      <p className="text-sm text-muted-foreground">{request.reason}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Verified by {request.verifiedBy?.slice(0, 10)}...
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor("verified")}`}>
                      Verified
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Rejected Requests */}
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
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor("rejected")}`}>
                      Rejected
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {requests.length === 0 && (
        <Card>
          <CardContent className="pt-6 text-center text-muted-foreground">No withdrawal requests yet</CardContent>
        </Card>
      )}
    </div>
  )
}
