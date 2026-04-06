"use client"

import { Brain, Sparkles, User, Sliders, Star, Settings } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import type { Screen } from "../extension-shell"

interface HomeDashboardProps {
  isFilterEnabled: boolean
  setIsFilterEnabled: (enabled: boolean) => void
  userPlan: "free" | "pro"
  queriesUsed: number
  maxQueries: number
  navigateTo: (screen: Screen) => void
  isLoggedIn: boolean
}

export function HomeDashboard({
  isFilterEnabled,
  setIsFilterEnabled,
  userPlan,
  queriesUsed,
  maxQueries,
  navigateTo,
  isLoggedIn,
}: HomeDashboardProps) {
  const progressPercent = (queriesUsed / maxQueries) * 100

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/25">
            <Brain className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-foreground tracking-tight">NeuroFilter<span className="text-primary">.AI</span></span>
        </div>
        <button
          onClick={() => navigateTo("account")}
          className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors border border-white/10"
          aria-label="Account"
        >
          <User className="w-4 h-4 text-muted-foreground" />
        </button>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Hero Widget - Master Control */}
        <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-5 overflow-hidden">
          {/* Decorative gradient orbs */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
          
          {/* Glow effect when enabled */}
          {isFilterEnabled && (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
          )}
          <div className="relative flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-foreground">Master Control</h2>
              <p className={`text-sm font-medium ${isFilterEnabled ? "text-success" : "text-muted-foreground"}`}>
                {isFilterEnabled ? "Active — Filtering Enabled" : "Disabled"}
              </p>
            </div>
            <div className="relative">
              {isFilterEnabled && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-accent/60 rounded-full blur-lg animate-pulse" />
              )}
              <Switch
                id="master-toggle"
                checked={isFilterEnabled}
                onCheckedChange={setIsFilterEnabled}
                className="relative data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-primary data-[state=checked]:to-accent"
              />
            </div>
          </div>
        </div>

        {/* Usage Mini-Widget */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-foreground">Current Plan</span>
              {userPlan === "pro" ? (
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-pro/30 to-orange-500/30 text-pro border border-pro/30">
                  PRO
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-muted-foreground">
                  FREE
                </span>
              )}
            </div>
            <span className="text-sm font-medium text-foreground">
              {queriesUsed} / {maxQueries}
            </span>
          </div>
          <Progress value={progressPercent} className="h-2.5 bg-secondary [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-accent" />
          <p className="text-xs text-muted-foreground mt-2">
            Queries used today
          </p>
        </div>

        {/* Navigation Grid */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground px-1">Navigation</h3>
          
          {/* Algorithm & Filters */}
          <button
            onClick={() => navigateTo("algorithm")}
            className="w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-4 flex items-center gap-4 hover:bg-white/10 hover:border-primary/40 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center group-hover:from-primary/40 group-hover:to-accent/40 transition-colors shadow-lg shadow-primary/20">
              <Sliders className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="font-medium text-foreground">Algorithm & Filters</h4>
              <p className="text-sm text-muted-foreground">Configure your AI filtering engine</p>
            </div>
          </button>

          {/* Premium & Plans */}
          <button
            onClick={() => navigateTo("premium")}
            className="w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-4 flex items-center gap-4 hover:bg-white/10 hover:border-pro/40 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pro/30 to-orange-500/30 flex items-center justify-center group-hover:from-pro/40 group-hover:to-orange-500/40 transition-colors shadow-lg shadow-pro/20">
              <Star className="w-6 h-6 text-pro" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="font-medium text-foreground">Premium & Plans</h4>
              <p className="text-sm text-muted-foreground">Upgrade for unlimited queries</p>
            </div>
          </button>

          {/* Account & Settings */}
          <button
            onClick={() => navigateTo("account")}
            className="w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-4 flex items-center gap-4 hover:bg-white/10 hover:border-success/40 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success/30 to-accent/30 flex items-center justify-center group-hover:from-success/40 group-hover:to-accent/40 transition-colors shadow-lg shadow-success/20">
              <Settings className="w-6 h-6 text-success group-hover:text-success transition-colors" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="font-medium text-foreground">Account & Settings</h4>
              <p className="text-sm text-muted-foreground">
                {isLoggedIn ? "Manage your account" : "Sign in to sync settings"}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="px-4 py-3 border-t border-white/10 bg-white/5 backdrop-blur-md">
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Sparkles className="w-3 h-3 text-primary" />
          <span>Powered by <span className="text-foreground font-medium">semantic AI</span></span>
        </div>
      </footer>
    </div>
  )
}
