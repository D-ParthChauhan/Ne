"use client"

import { useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function LoginPage() {
  const { account, isConnected, connectWallet, setUserRole, isLoading } = useWeb3()
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<"donor" | "ngo" | "oracle" | null>(null)

  const handleRoleSelect = (role: "donor" | "ngo" | "oracle") => {
    setSelectedRole(role)
    setUserRole(role)

    // Route based on role
    switch (role) {
      case "donor":
        router.push("/donor/dashboard")
        break
      case "ngo":
        router.push("/ngo/dashboard")
        break
      case "oracle":
        router.push("/oracle/dashboard")
        break
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Transparent Charity</h1>
          <p className="text-lg text-muted-foreground">Blockchain-powered donations with oracle verification</p>
        </div>

        {/* Wallet Connection */}
        {!isConnected ? (
          <Card className="mb-8 border-2 border-primary/20">
            <CardHeader className="text-center">
              <CardTitle>Connect Your Wallet</CardTitle>
              <CardDescription>Start by connecting your Web3 wallet to access the platform</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button onClick={connectWallet} disabled={isLoading} size="lg" className="bg-primary hover:bg-primary/90">
                {isLoading ? "Connecting..." : "Connect Wallet"}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Connected Status */}
            <Card className="mb-8 bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">
                  Connected Wallet:{" "}
                  <span className="font-mono font-semibold text-foreground">
                    {account?.slice(0, 6)}...{account?.slice(-4)}
                  </span>
                </p>
              </CardContent>
            </Card>

            {/* Role Selection */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Donor Card */}
              <Card
                className={`cursor-pointer transition-all border-2 ${
                  selectedRole === "donor" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
                onClick={() => handleRoleSelect("donor")}
              >
                <CardHeader>
                  <div className="text-3xl mb-2">💝</div>
                  <CardTitle>Donor</CardTitle>
                  <CardDescription>Support causes you care about</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li>✓ Browse NGOs and causes</li>
                    <li>✓ Make donations</li>
                    <li>✓ Track progress</li>
                    <li>✓ View impact</li>
                  </ul>
                </CardContent>
              </Card>

              {/* NGO Card */}
              <Card
                className={`cursor-pointer transition-all border-2 ${
                  selectedRole === "ngo" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
                onClick={() => handleRoleSelect("ngo")}
              >
                <CardHeader>
                  <div className="text-3xl mb-2">🏢</div>
                  <CardTitle>NGO</CardTitle>
                  <CardDescription>Manage your organization</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li>✓ Create causes</li>
                    <li>✓ Track donations</li>
                    <li>✓ Request withdrawals</li>
                    <li>✓ View analytics</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Oracle Card */}
              <Card
                className={`cursor-pointer transition-all border-2 ${
                  selectedRole === "oracle" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
                onClick={() => handleRoleSelect("oracle")}
              >
                <CardHeader>
                  <div className="text-3xl mb-2">✓</div>
                  <CardTitle>Oracle</CardTitle>
                  <CardDescription>Verify withdrawals</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li>✓ Review requests</li>
                    <li>✓ Verify milestones</li>
                    <li>✓ Approve withdrawals</li>
                    <li>✓ View analytics</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
