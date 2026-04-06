"use client"

import { useState, useRef, useEffect } from "react"
import { HomeDashboard } from "./screens/home-dashboard"
import { AlgorithmFilters } from "./screens/algorithm-filters"
import { AccountAuth } from "./screens/account-auth"
import { PremiumSubscription } from "./screens/premium-subscription"

export type Screen = "home" | "algorithm" | "account" | "premium"

interface Blob {
  x: number
  y: number
  targetX: number
  targetY: number
  size: number
  color: string
  velocity: { x: number; y: number }
}

export function ExtensionShell() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [isFilterEnabled, setIsFilterEnabled] = useState(true)
  const [userPlan, setUserPlan] = useState<"free" | "pro">("free")
  const [queriesUsed, setQueriesUsed] = useState(7)
  const [maxQueries, setMaxQueries] = useState(10)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [userName, setUserName] = useState("")
  
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 180, y: 300 })
  const [blobs, setBlobs] = useState<Blob[]>([
    { x: 100, y: 150, targetX: 100, targetY: 150, size: 180, color: "rgba(244, 114, 182, 0.4)", velocity: { x: 0, y: 0 } },
    { x: 260, y: 400, targetX: 260, targetY: 400, size: 160, color: "rgba(129, 140, 248, 0.35)", velocity: { x: 0, y: 0 } },
    { x: 180, y: 280, targetX: 180, targetY: 280, size: 140, color: "rgba(52, 211, 153, 0.3)", velocity: { x: 0, y: 0 } },
    { x: 80, y: 450, targetX: 80, targetY: 450, size: 120, color: "rgba(251, 191, 36, 0.25)", velocity: { x: 0, y: 0 } },
  ])

  const navigateTo = (screen: Screen) => setCurrentScreen(screen)

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        })
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener("mousemove", handleMouseMove)
      return () => container.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  // Fluid blob animation
  useEffect(() => {
    const animate = () => {
      setBlobs(prevBlobs => 
        prevBlobs.map((blob, index) => {
          // Each blob has different attraction strength to mouse
          const attraction = 0.02 + index * 0.008
          const friction = 0.92
          
          // Calculate direction to mouse
          const dx = mousePos.x - blob.x
          const dy = mousePos.y - blob.y
          
          // Apply smooth acceleration
          const newVelocityX = (blob.velocity.x + dx * attraction) * friction
          const newVelocityY = (blob.velocity.y + dy * attraction) * friction
          
          // Update position with velocity
          const newX = blob.x + newVelocityX
          const newY = blob.y + newVelocityY
          
          return {
            ...blob,
            x: newX,
            y: newY,
            velocity: { x: newVelocityX, y: newVelocityY }
          }
        })
      )
    }

    const interval = setInterval(animate, 16)
    return () => clearInterval(interval)
  }, [mousePos])

  return (
    <div 
      ref={containerRef}
      className="w-[360px] h-[600px] overflow-hidden flex flex-col relative"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #0f0f18 50%, #0a0a12 100%)" }}
    >
      {/* Fluid blobs background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {blobs.map((blob, index) => (
          <div
            key={index}
            className="absolute rounded-full blur-3xl transition-transform"
            style={{
              left: blob.x - blob.size / 2,
              top: blob.y - blob.size / 2,
              width: blob.size,
              height: blob.size,
              background: blob.color,
              transform: `scale(${1 + Math.sin(Date.now() / 1000 + index) * 0.1})`,
            }}
          />
        ))}
        {/* Mouse glow */}
        <div
          className="absolute rounded-full blur-2xl pointer-events-none"
          style={{
            left: mousePos.x - 60,
            top: mousePos.y - 60,
            width: 120,
            height: 120,
            background: "radial-gradient(circle, rgba(244, 114, 182, 0.3) 0%, transparent 70%)",
          }}
        />
      </div>
      
      {/* Glass overlay */}
      <div className="absolute inset-0 backdrop-blur-xl bg-background/60 pointer-events-none" />
      
      {/* Content container with glass effect */}
      <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
      {currentScreen === "home" && (
        <HomeDashboard
          isFilterEnabled={isFilterEnabled}
          setIsFilterEnabled={setIsFilterEnabled}
          userPlan={userPlan}
          queriesUsed={queriesUsed}
          maxQueries={maxQueries}
          navigateTo={navigateTo}
          isLoggedIn={isLoggedIn}
        />
      )}
      {currentScreen === "algorithm" && (
        <AlgorithmFilters navigateTo={navigateTo} />
      )}
      {currentScreen === "account" && (
        <AccountAuth
          navigateTo={navigateTo}
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
          userEmail={userEmail}
          setUserEmail={setUserEmail}
          userName={userName}
          setUserName={setUserName}
        />
      )}
      {currentScreen === "premium" && (
        <PremiumSubscription
          navigateTo={navigateTo}
          userPlan={userPlan}
          setUserPlan={setUserPlan}
        />
      )}
      </div>
    </div>
  )
}
