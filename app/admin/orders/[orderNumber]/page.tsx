"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Phone, MapPin, Package, MessageSquare, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

interface OrderDetails {
  id: number
  order_number: string
  customer: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    postal_code: string
  }
  items: Array<{
    id: number
    product: {
      name: string
      brand: string
      price: string
    }
    quantity: number
    price: string
    total_price: number
  }>
  status: string
  subtotal: string
  shipping_cost: string
  total_amount: string
  notes: string
  created_at: string
  updated_at: string
}

export default function OrderDetailPage({ params }: { params: { orderNumber: string } }) {
  const [order, setOrder] = useState<OrderDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [notification, setNotification] = useState<any>(null)

  useEffect(() => {
    fetchOrderDetails()
  }, [params.orderNumber])

  const fetchOrderDetails = async () => {
    try {
      setLoading(true)
      const mockOrder = {
        id: 1,
        order_number: params.orderNumber,
        customer: {
          name: "John Smith",
          email: "john@example.com",
          phone: "+1 (555) 123-4567",
          address: "123 Main Street, Apt 4B",
          city: "New York",
          postal_code: "10001",
        },
        items: [
          {
            id: 1,
            product: {
              name: "Submariner Date",
              brand: "Rolex",
              price: "12500.00",
            },
            quantity: 1,
            price: "12500.00",
            total_price: 12500,
          },
        ],
        status: "pending",
        subtotal: "12500.00",
        shipping_cost: "0.00",
        total_amount: "12500.00",
        notes: "Please handle with care",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      setOrder(mockOrder)
    } catch (error) {
      console.error("Error fetching order details:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (newStatus: string) => {
    if (!order) return

    try {
      setUpdating(true)
      console.log("[v0] Updating order status to:", newStatus)

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const updatedOrder = { ...order, status: newStatus }
      setOrder(updatedOrder)
      setNotification({
        type: "success",
        message: `Order status updated to ${newStatus}`,
        whatsapp: { success: true },
      })
    } catch (error) {
      console.error("Error updating order status:", error)
      setNotification({
        type: "error",
        message: "Failed to update order status",
      })
    } finally {
      setUpdating(false)
    }
  }

  const resendNotification = async (type: "customer" | "admin" = "customer") => {
    if (!order) return

    try {
      console.log("[v0] Resending notification to:", type)

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      setNotification({
        type: "success",
        message: `Notification sent to ${type} successfully`,
        whatsapp: { success: true },
      })
    } catch (error) {
      console.error("Error resending notification:", error)
      setNotification({
        type: "error",
        message: "Failed to resend notification",
      })
    }
  }

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-blue-100 text-blue-800",
      processing: "bg-purple-100 text-purple-800",
      shipped: "bg-green-100 text-green-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading order details...</p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Order not found</p>
          <Link href="/admin/orders">
            <Button variant="outline">Back to Orders</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center space-x-4 mb-6">
          <Link href="/admin/orders">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Orders
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Order #{order.order_number}</h1>
            <p className="text-muted-foreground">Placed on {new Date(order.created_at).toLocaleDateString()}</p>
          </div>
        </div>

        {notification && (
          <Alert
            className={`mb-6 ${notification.type === "success" ? "border-primary bg-primary/5" : "border-destructive bg-destructive/5"}`}
          >
            {notification.type === "success" ? (
              <CheckCircle className="h-4 w-4 text-primary" />
            ) : (
              <AlertCircle className="h-4 w-4 text-destructive" />
            )}
            <AlertDescription className="text-foreground">
              {notification.message}
              {notification.whatsapp && (
                <div className="mt-2 text-sm">
                  WhatsApp notification: {notification.whatsapp.success ? "Sent successfully" : "Failed to send"}
                </div>
              )}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-card-foreground">Order Items</span>
                  <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="space-y-1">
                      <h4 className="font-medium text-card-foreground">
                        {item.product.brand} {item.product.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity} × ${Number.parseFloat(item.price).toLocaleString()}
                      </p>
                    </div>
                    <p className="font-semibold text-card-foreground">${item.total_price.toLocaleString()}</p>
                  </div>
                ))}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-card-foreground">
                    <span>Subtotal</span>
                    <span>${Number.parseFloat(order.subtotal).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-card-foreground">
                    <span>Shipping</span>
                    <span className="text-primary">
                      {Number.parseFloat(order.shipping_cost) === 0
                        ? "Free"
                        : `$${Number.parseFloat(order.shipping_cost).toLocaleString()}`}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold text-card-foreground">
                    <span>Total</span>
                    <span>${Number.parseFloat(order.total_amount).toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {order.notes && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Special Instructions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-card-foreground">{order.notes}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Customer Info & Actions */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-medium text-card-foreground">{order.customer.name}</p>
                  {order.customer.email && <p className="text-sm text-muted-foreground">{order.customer.email}</p>}
                </div>

                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-card-foreground">{order.customer.phone}</span>
                </div>

                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                  <div className="text-card-foreground">
                    <p>{order.customer.address}</p>
                    <p>
                      {order.customer.city} {order.customer.postal_code}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Order Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">Update Status</label>
                  <Select value={order.status} onValueChange={updateOrderStatus} disabled={updating}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Button onClick={() => resendNotification("customer")} variant="outline" className="w-full">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Resend Customer Notification
                  </Button>
                  <Button onClick={() => resendNotification("admin")} variant="outline" className="w-full">
                    <Package className="w-4 h-4 mr-2" />
                    Send Admin Notification
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
