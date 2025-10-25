export type UserRole = "donor" | "ngo" | "oracle" | null

export interface User {
  address: string
  role: UserRole
  name?: string
  email?: string
}

export interface NGO {
  id: string
  address: string
  name: string
  description: string
  image?: string
  verified: boolean
  totalDonations: bigint
  causes: Cause[]
}

export interface Cause {
  id: string
  ngoId: string
  name: string
  description: string
  targetAmount: bigint
  raisedAmount: bigint
  image?: string
}

export interface Donation {
  id: string
  donorAddress: string
  ngoId: string
  causeId: string
  amount: bigint
  timestamp: number
  transactionHash: string
}

export interface WithdrawalRequest {
  id: string
  ngoId: string
  amount: bigint
  reason: string
  status: "pending" | "verified" | "rejected"
  createdAt: number
  verifiedAt?: number
  verifiedBy?: string
  rejectionReason?: string
}

export interface Milestone {
  id: string
  causeId: string
  description: string
  targetAmount: bigint
  status: "pending" | "verified" | "paid"
  verifiedAt?: number
  verifiedBy?: string
}
