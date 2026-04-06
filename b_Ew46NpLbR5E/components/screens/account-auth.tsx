"use client"

import { useState } from "react"
import { ArrowLeft, User, LogOut, Mail, Lock, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Screen } from "../extension-shell"

interface AccountAuthProps {
  navigateTo: (screen: Screen) => void
  isLoggedIn: boolean
  setIsLoggedIn: (loggedIn: boolean) => void
  userEmail: string
  setUserEmail: (email: string) => void
  userName: string
  setUserName: (name: string) => void
}

type AuthView = "login" | "signup" | "forgot" | "otp-recovery" | "new-password" | "signup-verify"

export function AccountAuth({
  navigateTo,
  isLoggedIn,
  setIsLoggedIn,
  userEmail,
  setUserEmail,
  userName,
  setUserName,
}: AccountAuthProps) {
  const [authView, setAuthView] = useState<AuthView>("login")
  const [authEmail, setAuthEmail] = useState("")
  const [authPassword, setAuthPassword] = useState("")
  const [authName, setAuthName] = useState("")
  const [otpCode, setOtpCode] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    if (!authEmail || !authPassword) return
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoggedIn(true)
    setUserEmail(authEmail)
    setUserName(authName || authEmail.split("@")[0])
    setIsLoading(false)
  }

  const handleSignup = async () => {
    if (!authEmail || !authPassword || !authName) return
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setAuthView("signup-verify")
    setIsLoading(false)
  }

  const handleVerifyOTP = async () => {
    if (otpCode.length !== 6) return
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    if (authView === "signup-verify") {
      setIsLoggedIn(true)
      setUserEmail(authEmail)
      setUserName(authName)
    } else {
      setAuthView("new-password")
    }
    setIsLoading(false)
  }

  const handleSetNewPassword = async () => {
    if (!newPassword) return
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setAuthView("login")
    setIsLoading(false)
  }

  const handleSendRecoveryCode = async () => {
    if (!authEmail) return
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setAuthView("otp-recovery")
    setIsLoading(false)
  }

  const handleSignOut = () => {
    setIsLoggedIn(false)
    setUserEmail("")
    setUserName("")
    setAuthEmail("")
    setAuthPassword("")
    setAuthName("")
    setOtpCode("")
  }

  // Logged In View
  if (isLoggedIn) {
    return (
      <div className="flex flex-col h-full">
        <header className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-white/5 backdrop-blur-md">
          <button
            onClick={() => navigateTo("home")}
            className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors border border-white/10"
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <h1 className="font-semibold text-foreground">Account</h1>
        </header>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex flex-col items-center py-8 space-y-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 backdrop-blur-lg border border-white/20 flex items-center justify-center shadow-lg shadow-primary/20">
              <User className="w-10 h-10 text-primary" />
            </div>
            <div className="text-center space-y-1">
              <h2 className="text-xl font-semibold text-foreground">{userName}</h2>
              <p className="text-sm text-muted-foreground">{userEmail}</p>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={handleSignOut}
              variant="destructive"
              className="w-full"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Auth Views
  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-white/5 backdrop-blur-md">
        <button
          onClick={() => {
            if (authView === "login" || authView === "signup") {
              navigateTo("home")
            } else if (authView === "forgot") {
              setAuthView("login")
            } else if (authView === "otp-recovery") {
              setAuthView("forgot")
            } else if (authView === "new-password") {
              setAuthView("login")
            } else if (authView === "signup-verify") {
              setAuthView("signup")
            }
          }}
          className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors border border-white/10"
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </button>
        <h1 className="font-semibold text-foreground">Account</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Login View */}
        {authView === "login" && (
          <div className="space-y-5">
            <div className="text-center py-4">
              <h2 className="text-xl font-semibold text-foreground">Welcome Back</h2>
              <p className="text-sm text-muted-foreground mt-1">Sign in to sync your settings</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="auth-email" className="text-sm text-foreground">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="auth-email"
                    type="email"
                    placeholder="you@example.com"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="auth-password" className="text-sm text-foreground">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="pl-10 pr-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                onClick={() => setAuthView("forgot")}
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                Forgot Password?
              </button>

              <Button
                onClick={handleLogin}
                disabled={!authEmail || !authPassword || isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? "Signing in..." : "Log In"}
              </Button>

              <Button
                onClick={() => setAuthView("signup")}
                variant="secondary"
                className="w-full"
              >
                Sign Up
              </Button>
            </div>
          </div>
        )}

        {/* Signup View */}
        {authView === "signup" && (
          <div className="space-y-5">
            <div className="text-center py-4">
              <h2 className="text-xl font-semibold text-foreground">Create Account</h2>
              <p className="text-sm text-muted-foreground mt-1">Join NeuroFilter.AI today</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="auth-name" className="text-sm text-foreground">Full Name</Label>
                <Input
                  id="auth-name"
                  type="text"
                  placeholder="John Doe"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email" className="text-sm text-foreground">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password" className="text-sm text-foreground">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="pl-10 pr-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button
                onClick={handleSignup}
                disabled={!authEmail || !authPassword || !authName || isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? "Creating account..." : "Sign Up"}
              </Button>

              <Button
                onClick={() => setAuthView("login")}
                variant="secondary"
                className="w-full"
              >
                Already have an account? Log In
              </Button>
            </div>
          </div>
        )}

        {/* Forgot Password View */}
        {authView === "forgot" && (
          <div className="space-y-5">
            <div className="text-center py-4">
              <h2 className="text-xl font-semibold text-foreground">Reset Password</h2>
              <p className="text-sm text-muted-foreground mt-1">{"We'll send you a recovery code"}</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recovery-email" className="text-sm text-foreground">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="recovery-email"
                    type="email"
                    placeholder="you@example.com"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              <Button
                onClick={handleSendRecoveryCode}
                disabled={!authEmail || isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? "Sending..." : "Send Code"}
              </Button>
            </div>
          </div>
        )}

        {/* OTP Recovery View */}
        {(authView === "otp-recovery" || authView === "signup-verify") && (
          <div className="space-y-5">
            <div className="text-center py-4">
              <h2 className="text-xl font-semibold text-foreground">
                {authView === "signup-verify" ? "Verify Account" : "Enter Code"}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {"We've sent a 6-digit code to"} {authEmail}
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp-code" className="text-sm text-foreground">Verification Code</Label>
                <Input
                  id="otp-code"
                  type="text"
                  placeholder="000000"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  maxLength={6}
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground text-center text-2xl tracking-[0.5em] font-mono"
                />
              </div>

              <Button
                onClick={handleVerifyOTP}
                disabled={otpCode.length !== 6 || isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? "Verifying..." : "Verify"}
              </Button>
            </div>
          </div>
        )}

        {/* New Password View */}
        {authView === "new-password" && (
          <div className="space-y-5">
            <div className="text-center py-4">
              <h2 className="text-xl font-semibold text-foreground">Set New Password</h2>
              <p className="text-sm text-muted-foreground mt-1">Create a strong password</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="new-password" className="text-sm text-foreground">New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="pl-10 pr-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button
                onClick={handleSetNewPassword}
                disabled={!newPassword || isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? "Setting password..." : "Set Password"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
