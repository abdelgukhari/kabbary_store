"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"

export function SessionMonitor() {
  const { isAuthenticated, logout, refreshSession } = useAuth()
  const [showWarning, setShowWarning] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)

  useEffect(() => {
    if (!isAuthenticated) {
      setShowWarning(false)
      return
    }

    const checkSession = () => {
      const lastActivity = localStorage.getItem("ticktile-last-activity")
      if (lastActivity) {
        const timeSinceActivity = Date.now() - Number.parseInt(lastActivity)
        const warningThreshold = 1.5 * 60 * 60 * 1000 // Show warning at 1.5 hours of inactivity
        const sessionTimeout = 2 * 60 * 60 * 1000 // 2 hours total

        if (timeSinceActivity > warningThreshold && timeSinceActivity < sessionTimeout) {
          const remaining = sessionTimeout - timeSinceActivity
          setTimeLeft(Math.ceil(remaining / (60 * 1000))) // Minutes remaining
          setShowWarning(true)
        } else {
          setShowWarning(false)
        }
      }
    }

    const interval = setInterval(checkSession, 30000) // Check every 30 seconds
    checkSession() // Initial check

    return () => clearInterval(interval)
  }, [isAuthenticated])

  const handleExtendSession = () => {
    refreshSession()
    setShowWarning(false)
  }

  if (!showWarning) return null

  return (
    <div className="fixed top-20 right-4 z-50 max-w-sm">
      <Alert className="border-yellow-200 bg-yellow-50">
        <AlertTriangle className="h-4 w-4 text-yellow-600" />
        <AlertDescription className="text-yellow-800">
          <div className="space-y-2">
            <p className="font-medium">Session expiring soon</p>
            <p className="text-sm">Your session will expire in {timeLeft} minutes due to inactivity.</p>
            <div className="flex space-x-2">
              <Button size="sm" onClick={handleExtendSession} className="bg-yellow-600 hover:bg-yellow-700">
                Stay Logged In
              </Button>
              <Button size="sm" variant="outline" onClick={logout}>
                Sign Out
              </Button>
            </div>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  )
}
