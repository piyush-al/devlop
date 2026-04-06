"use client"

import { useState } from "react"
import { ArrowLeft, Crown, Key, Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Screen } from "../extension-shell"

interface PremiumSubscriptionProps {
  navigateTo: (screen: Screen) => void
  userPlan: "free" | "pro"
  setUserPlan: (plan: "free" | "pro") => void
}

interface PricingPlan {
  id: string
  name: string
  description: string
  price: number
  originalPrice: number
  period: string
  recommended?: boolean
}

const pricingPlans: PricingPlan[] = [
  {
    id: "monthly",
    name: "Monthly",
    description: "Perfect for trying out",
    price: 5,
    originalPrice: 7,
    period: "/month",
  },
  {
    id: "3-month",
    name: "3 Months",
    description: "Most popular choice",
    price: 14,
    originalPrice: 21,
    period: "/3 months",
    recommended: true,
  },
  {
    id: "6-month",
    name: "6 Months",
    description: "Great value",
    price: 24,
    originalPrice: 42,
    period: "/6 months",
  },
  {
    id: "1-year",
    name: "1 Year",
    description: "Best yearly deal",
    price: 43,
    originalPrice: 84,
    period: "/year",
  },
  {
    id: "3-year",
    name: "3 Years",
    description: "Ultimate savings",
    price: 110,
    originalPrice: 252,
    period: "/3 years",
  },
]

export function PremiumSubscription({
  navigateTo,
  userPlan,
  setUserPlan,
}: PremiumSubscriptionProps) {
  const [licenseKey, setLicenseKey] = useState("")
  const [isActivating, setIsActivating] = useState(false)

  const handleActivateLicense = async () => {
    if (!licenseKey.trim()) return
    setIsActivating(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setUserPlan("pro")
    setIsActivating(false)
  }

  const handleSubscribe = (planId: string) => {
    // In real extension, this would open payment flow
    alert(`Opening payment for ${planId} plan...`)
  }

  const handleManageBilling = () => {
    // In real extension, this would open billing portal
    alert("Opening billing portal...")
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-white/5 backdrop-blur-md">
        <button
          onClick={() => navigateTo("home")}
          className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors border border-white/10"
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-pro" />
          <h1 className="font-bold text-foreground">NeuroFilter <span className="text-pro">Pro</span></h1>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Current Status Widget */}
        <div className={`rounded-2xl border p-4 backdrop-blur-lg ${
          userPlan === "pro" 
            ? "border-pro/30 bg-pro/10" 
            : "border-white/10 bg-white/5"
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                userPlan === "pro" 
                  ? "bg-gradient-to-br from-pro to-orange-500 shadow-lg shadow-pro/25" 
                  : "bg-secondary"
              }`}>
                <Crown className={`w-5 h-5 ${userPlan === "pro" ? "text-background" : "text-muted-foreground"}`} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current Plan</p>
                <p className="font-bold text-foreground">
                  {userPlan === "pro" ? "NeuroFilter Pro" : "Free Plan"}
                </p>
              </div>
            </div>
            {userPlan === "pro" ? (
              <Button
                onClick={handleManageBilling}
                variant="secondary"
                size="sm"
                className="rounded-xl"
              >
                Manage
              </Button>
            ) : (
              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-pro/30 to-orange-500/30 text-pro border border-pro/30">
                Upgrade
              </span>
            )}
          </div>
        </div>

        {/* License Key Section */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center">
              <Key className="w-4 h-4 text-accent" />
            </div>
            <h2 className="text-sm font-semibold text-foreground">Activate License Key</h2>
          </div>
          <div className="flex gap-2">
            <Input
              id="license-key"
              type="text"
              placeholder="XXXX-XXXX-XXXX"
              value={licenseKey}
              onChange={(e) => setLicenseKey(e.target.value.toUpperCase())}
              className="flex-1 bg-input border-border text-foreground placeholder:text-muted-foreground font-mono tracking-wider rounded-xl"
            />
            <Button
              onClick={handleActivateLicense}
              disabled={!licenseKey.trim() || isActivating}
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground rounded-xl px-5"
            >
              {isActivating ? "..." : "Activate"}
            </Button>
          </div>
        </div>

        {/* Pricing Plans */}
        {userPlan === "free" && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <Sparkles className="w-4 h-4 text-pro" />
              <h2 className="text-sm font-semibold text-foreground">Choose a Plan</h2>
            </div>

            <div className="space-y-3">
              {pricingPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl border p-4 transition-all backdrop-blur-lg ${
                    plan.recommended
                      ? "border-pro/40 bg-pro/10 shadow-[0_0_30px_rgba(251,191,36,0.2)]"
                      : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-primary/30"
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-2.5 left-4 px-3 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-pro to-orange-500 text-background">
                      Recommended
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <h3 className="font-bold text-foreground">{plan.name}</h3>
                      <p className="text-xs text-muted-foreground">{plan.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xs text-muted-foreground line-through">
                          ${plan.originalPrice}
                        </span>
                        <span className={`text-xl font-bold ${plan.recommended ? "text-pro" : "text-foreground"}`}>
                          ${plan.price}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">{plan.period}</span>
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => handleSubscribe(plan.id)}
                    className={`w-full mt-3 rounded-xl ${
                      plan.recommended
                        ? "bg-gradient-to-r from-pro to-orange-500 hover:opacity-90 text-background font-bold"
                        : "bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground"
                    }`}
                    size="sm"
                  >
                    Subscribe Now
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pro Benefits */}
        {userPlan === "pro" && (
          <div className="rounded-2xl border border-pro/30 bg-pro/10 backdrop-blur-lg p-4 space-y-3">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pro" />
              Pro Benefits Active
            </h3>
            <ul className="space-y-2">
              {[
                "Unlimited AI queries per day",
                "Advanced semantic filtering",
                "Priority processing speed",
                "Custom filter presets",
                "Early access to new features",
              ].map((benefit, index) => (
                <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-success flex-shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
