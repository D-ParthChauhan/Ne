"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface PlatformAnalyticsProps {
  totalDonations: number
  totalNGOs: number
  totalCauses: number
  totalWithdrawals: number
}

export function PlatformAnalytics({
  totalDonations,
  totalNGOs,
  totalCauses,
  totalWithdrawals,
}: PlatformAnalyticsProps) {
  // Mock data for charts
  const donationTrend = [
    { date: "Mon", amount: 2.5 },
    { date: "Tue", amount: 3.2 },
    { date: "Wed", amount: 2.8 },
    { date: "Thu", amount: 4.1 },
    { date: "Fri", amount: 3.9 },
    { date: "Sat", amount: 5.2 },
    { date: "Sun", amount: 4.6 },
  ]

  const ngoDistribution = [
    { name: "Water", value: 35 },
    { name: "Education", value: 28 },
    { name: "Healthcare", value: 22 },
    { name: "Other", value: 15 },
  ]

  const withdrawalStatus = [
    { name: "Verified", value: 65, fill: "hsl(var(--color-chart-1))" },
    { name: "Pending", value: 25, fill: "hsl(var(--color-chart-2))" },
    { name: "Rejected", value: 10, fill: "hsl(var(--color-destructive))" },
  ]

  const COLORS = [
    "hsl(var(--color-chart-1))",
    "hsl(var(--color-chart-2))",
    "hsl(var(--color-chart-3))",
    "hsl(var(--color-chart-4))",
  ]

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Donations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalDonations.toFixed(2)} ETH</p>
            <p className="text-xs text-muted-foreground mt-1">+12% from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active NGOs</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalNGOs}</p>
            <p className="text-xs text-muted-foreground mt-1">+3 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Causes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalCauses}</p>
            <p className="text-xs text-muted-foreground mt-1">+8 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Withdrawals Processed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalWithdrawals}</p>
            <p className="text-xs text-muted-foreground mt-1">92% verified</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Donation Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Donation Trend</CardTitle>
            <CardDescription>Daily donations over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={donationTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="hsl(var(--color-primary))" name="ETH" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* NGO Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>NGO Distribution by Cause</CardTitle>
            <CardDescription>Breakdown of NGOs by cause type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ngoDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {ngoDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Withdrawal Status */}
        <Card>
          <CardHeader>
            <CardTitle>Withdrawal Status</CardTitle>
            <CardDescription>Distribution of withdrawal request statuses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={withdrawalStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {withdrawalStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top NGOs */}
        <Card>
          <CardHeader>
            <CardTitle>Top NGOs by Donations</CardTitle>
            <CardDescription>NGOs with highest total donations</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { name: "Clean Water", donations: 50 },
                  { name: "Education", donations: 45 },
                  { name: "Healthcare", donations: 38 },
                  { name: "Food Aid", donations: 32 },
                  { name: "Housing", donations: 28 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="donations" fill="hsl(var(--color-primary))" name="ETH" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
