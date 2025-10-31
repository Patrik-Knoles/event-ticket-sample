"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

interface TicketFormProps {
  onSubmit: (data: { name: string; email: string }) => void
}

export function TicketForm({ onSubmit }: TicketFormProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name.trim()) {
      setError("Please enter your full name")
      return
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/register-ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: email.trim() || undefined,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to register ticket")
      }

      onSubmit({ name, email })
    } catch (err) {
      setError("Failed to register. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-2 border-primary/20 shadow-lg">
      <div className="p-8 md:p-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-2">Get Your Ticket</h1>
          <p className="text-muted-foreground text-lg">Join us for an unforgettable experience</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="border-b pb-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Your Information</h2>

            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-semibold text-foreground">
                Full Name <span className="text-destructive">*</span>
              </label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                className="h-12 text-base border-2 border-border focus:border-primary"
              />
            </div>

            <div className="space-y-2 mt-4">
              <label htmlFor="email" className="block text-sm font-semibold text-foreground">
                Email Address <span className="text-muted-foreground text-xs">(Optional)</span>
              </label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="h-12 text-base border-2 border-border focus:border-primary"
              />
            </div>
          </div>

          {error && (
            <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Registering...
              </>
            ) : (
              "Register for Ticket"
            )}
          </Button>
        </form>

        {/* Footer text */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Your ticket will be sent to your email instantly {email.trim() ? "" : "(if provided)"}
        </p>
      </div>
    </Card>
  )
}
