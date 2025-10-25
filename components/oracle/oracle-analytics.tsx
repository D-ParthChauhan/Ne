"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import type { WithdrawalRequest } from "@/lib/types"

interface OracleAnalyticsProps {
  requests: WithdrawalRequest[]
}

export function OracleAnalytics({ requests }: OracleAnalyticsProps) {
  const totalRequests = requests.length
  const pendingRequests = requests.filter((r) => r.status === "pending").length
  const verifiedRequests = requests.filter((r) => r.status === "verified").length
  const rejectedRequests = requests.filter((r) => r.status === "rejected").length

  const totalAmount = requests.reduce((sum, r) => sum + Number(r.amount), 0) / 1e18
  const verifiedAmount =
    requests.filter((r) => r.status === "verified").reduce((sum, r) => sum + Number(r.amount), 0) / 1e18
  const rejectedAmount =
    requests.filter((r) => r.status === "rejected").reduce((sum, r) => sum + Number(r.amount), 0) / 1e18

  // Generate timeline data
  const timelineData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    const dateStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric" })

    const dayRequests = requests.filter((r) => {
      const reqDate = new Date(r.createdAt * 1000)
      return reqDate.toLocaleDateString() === date.toLocaleDateString()
    })

    return {
      date: dateStr,
      verified: dayRequests.filter((r) => r.status === "verified").length,
      rejected: dayRequests.filter((r) => r.status === "rejected").length,
      pending: dayRequests.filter((r) => r.status === "pending").length,
    }
  })

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalRequests}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-yellow-600">{pendingRequests}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Verified</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{verifiedRequests}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Rejected</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">{rejectedRequests}</p>
          </CardContent>
        </Card>
      </div>

      {/* Amount Metrics */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalAmount.toFixed(2)} ETH</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Verified Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{verifiedAmount.toFixed(2)} ETH</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Rejected Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">{rejectedAmount.toFixed(2)} ETH</p>
          </CardContent>
        </Card>
      </div>

      {/* Timeline Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Verification Timeline</CardTitle>
          <CardDescription>Requests processed over the last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="verified" stroke="hsl(var(--color-chart-1))" name="Verified" />
              <Line type="monotone" dataKey="rejected" stroke="hsl(var(--color-destructive))" name="Rejected" />
              <Line type="monotone" dataKey="pending" stroke="hsl(var(--color-chart-2))" name="Pending" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
