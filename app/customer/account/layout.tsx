import type React from "react"
import { CustomerProtectedRoute } from "@/components/customer-protected-route"

export default function CustomerAccountLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <CustomerProtectedRoute requireAuth={true}>{children}</CustomerProtectedRoute>
}
