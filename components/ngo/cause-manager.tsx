"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Cause } from "@/lib/types"

interface CauseManagerProps {
  causes: Cause[]
  onAddCause: (cause: Omit<Cause, "id" | "raisedAmount">) => void
}

export function CauseManager({ causes, onAddCause }: CauseManagerProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    targetAmount: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.description || !formData.targetAmount) {
      alert("Please fill all fields")
      return
    }

    onAddCause({
      ngoId: "1", // TODO: Get from context
      name: formData.name,
      description: formData.description,
      targetAmount: BigInt(Math.floor(Number.parseFloat(formData.targetAmount) * 1e18)),
    })

    setFormData({ name: "", description: "", targetAmount: "" })
    setIsAdding(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Your Causes</h2>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-primary hover:bg-primary/90">
          {isAdding ? "Cancel" : "Add Cause"}
        </Button>
      </div>

      {isAdding && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Create New Cause</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Cause Name</label>
                <Input
                  placeholder="e.g., Well Construction"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Input
                  placeholder="Describe your cause..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Target Amount (ETH)</label>
                <Input
                  type="number"
                  placeholder="10.5"
                  value={formData.targetAmount}
                  onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                  step="0.01"
                  min="0"
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Create Cause
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {causes.map((cause) => {
          const progress = (Number(cause.raisedAmount) / Number(cause.targetAmount)) * 100
          return (
            <Card key={cause.id}>
              <CardHeader>
                <CardTitle className="text-lg">{cause.name}</CardTitle>
                <CardDescription>{cause.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress</span>
                    <span className="font-semibold">{progress.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: `${Math.min(progress, 100)}%` }} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Raised</p>
                    <p className="font-semibold">{(Number(cause.raisedAmount) / 1e18).toFixed(2)} ETH</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Target</p>
                    <p className="font-semibold">{(Number(cause.targetAmount) / 1e18).toFixed(2)} ETH</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
