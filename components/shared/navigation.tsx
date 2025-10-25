"use client"

import { useWeb3 } from "@/lib/web3-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const { account, userRole, disconnectWallet } = useWeb3()
  const router = useRouter()

  if (!account) return null

  return (
    <nav className="border-b bg-card">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold">Charity DApp</h1>
          {userRole && (
            <span className="text-sm text-muted-foreground capitalize">
              {userRole === "ngo" ? "NGO" : userRole === "oracle" ? "Oracle" : "Donor"}
            </span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground font-mono">
            {account.slice(0, 6)}...{account.slice(-4)}
          </span>
          <Button variant="outline" size="sm" onClick={disconnectWallet}>
            Disconnect
          </Button>
        </div>
      </div>
    </nav>
  )
}
