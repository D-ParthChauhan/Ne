"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import type { Cause } from "@/lib/types"

interface DonationAnalyticsProps {
  causes: Cause[]
}

export function DonationAnalytics({ causes }: DonationAnalyticsProps) {
  const chartData = causes.map((cause) => ({
    name: cause.name,
    raised: Number(cause.raisedAmount) / 1e18,
    target: Number(cause.targetAmount) / 1e18,
  }))

  const totalRaised = causes.reduce((sum, c) => sum + Number(c.raisedAmount), 0) / 1e18
  const totalTarget = causes.reduce((sum, c) => sum + Number(c.targetAmount), 0) / 1e18

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Raised</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalRaised.toFixed(2)} ETH</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Target</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalTarget.toFixed(2)} ETH</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{((totalRaised / totalTarget) * 100).toFixed(0)}%</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cause Performance</CardTitle>
          <CardDescription>Donations raised vs target for each cause</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="raised" fill="hsl(var(--color-primary))" name="Raised (ETH)" />
              <Bar dataKey="target" fill="hsl(var(--color-muted))" name="Target (ETH)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
