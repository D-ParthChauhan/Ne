"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { UserRole } from "./types"

interface Web3ContextType {
  account: string | null
  isConnected: boolean
  userRole: UserRole
  setUserRole: (role: UserRole) => void
  connectWallet: () => Promise<void>
  disconnectWallet: () => void
  isLoading: boolean
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined)

export function Web3Provider({ children }: { children: React.ReactNode }) {
  const [account, setAccount] = useState<string | null>(null)
  const [userRole, setUserRole] = useState<UserRole>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Check if wallet is already connected
  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window !== "undefined" && window.ethereum) {
        try {
          const accounts = await window.ethereum.request({
            method: "eth_accounts",
          })
          if (accounts.length > 0) {
            setAccount(accounts[0])
            // Load saved role from localStorage
            const savedRole = localStorage.getItem("userRole") as UserRole
            if (savedRole) {
              setUserRole(savedRole)
            }
          }
        } catch (error) {
          console.error("Error checking wallet connection:", error)
        }
      }
    }

    checkConnection()
  }, [])

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask or another Web3 wallet")
      return
    }

    setIsLoading(true)
    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      })
      setAccount(accounts[0])
    } catch (error) {
      console.error("Error connecting wallet:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = () => {
    setAccount(null)
    setUserRole(null)
    localStorage.removeItem("userRole")
  }

  const handleSetUserRole = (role: UserRole) => {
    setUserRole(role)
    if (role) {
      localStorage.setItem("userRole", role)
    }
  }

  return (
    <Web3Context.Provider
      value={{
        account,
        isConnected: !!account,
        userRole,
        setUserRole: handleSetUserRole,
        connectWallet,
        disconnectWallet,
        isLoading,
      }}
    >
      {children}
    </Web3Context.Provider>
  )
}

export function useWeb3() {
  const context = useContext(Web3Context)
  if (!context) {
    throw new Error("useWeb3 must be used within Web3Provider")
  }
  return context
}
