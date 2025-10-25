"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function SystemHealth() {
  const healthMetrics = [
    {
      name: "Smart Contract",
      status: "healthy",
      uptime: "99.9%",
      lastCheck: "2 minutes ago",
    },
    {
      name: "Oracle Service",
      status: "healthy",
      uptime: "99.8%",
      lastCheck: "1 minute ago",
    },
    {
      name: "Database",
      status: "healthy",
      uptime: "99.95%",
      lastCheck: "30 seconds ago",
    },
    {
      name: "API Gateway",
      status: "healthy",
      uptime: "99.7%",
      lastCheck: "45 seconds ago",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "bg-green-100 text-green-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">System Health</h2>

      <div className="grid md:grid-cols-2 gap-4">
        {healthMetrics.map((metric) => (
          <Card key={metric.name}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{metric.name}</CardTitle>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(metric.status)}`}>
                  {metric.status.charAt(0).toUpperCase() + metric.status.slice(1)}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Uptime</span>
                <span className="font-semibold">{metric.uptime}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Last Check</span>
                <span className="font-semibold">{metric.lastCheck}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 mt-3">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${Number.parseFloat(metric.uptime)}%` }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
