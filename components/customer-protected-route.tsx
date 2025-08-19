"use client"

import type React from "react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCustomerAuth } from "@/contexts/customer-auth-context"
import { Loader2 } from "lucide-react"

interface CustomerProtectedRouteProps {
  children: React.ReactNode
  requireAuth?: boolean
}

export function CustomerProtectedRoute({ children, requireAuth = true }: CustomerProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useCustomerAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && requireAuth && !isAuthenticated) {
      router.push("/customer/signin")
    }
  }, [isAuthenticated, isLoading, requireAuth, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-green-600" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (requireAuth && !isAuthenticated) {
    return null
  }

  return <>{children}</>
}
