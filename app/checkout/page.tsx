"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useCart } from "@/contexts/cart-context"
import { useCustomerAuth } from "@/contexts/customer-auth-context"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ShoppingCart, CreditCard, Truck, CheckCircle, AlertCircle, User, LogIn } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { createOrder } from "@/lib/api"

export default function CheckoutPage() {
  const { items: cartItems, totalPrice, clearCart } = useCart()
  const { isAuthenticated, customer } = useCustomerAuth()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postal_code: "",
    notes: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderResult, setOrderResult] = useState<any>(null)

  useEffect(() => {
    if (isAuthenticated && customer) {
      setFormData({
        name: `${customer.firstName} ${customer.lastName}`,
        email: customer.email,
        phone: customer.phone || "",
        address: customer.address || "",
        city: "",
        postal_code: "",
        notes: "",
      })
    }
  }, [isAuthenticated, customer])

  const subtotal = cartItems.reduce((sum, item) => {
    const price = Number.parseFloat(item.price.replace(/,/g, ""))
    return sum + price * item.quantity
  }, 0)
  const shipping = 0 // Free shipping
  const total = subtotal + shipping

  if (cartItems.length === 0 && !orderResult) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto" />
            <h1 className="text-3xl font-bold text-foreground">Your cart is empty</h1>
            <p className="text-muted-foreground">Add some watches to your cart before proceeding to checkout.</p>
            <Link href="/">
              <Button className="bg-primary hover:bg-primary/90">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const orderData = {
      customer: formData,
      items: cartItems.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
        price: Number.parseFloat(item.price.replace(/,/g, "")),
      })),
      subtotal: subtotal,
      shipping_cost: shipping,
      total_amount: total,
      notes: formData.notes,
    }

    try {
      const result = await createOrder(orderData)
      setOrderResult({
        ...result,
        notifications: {
          customer_notification: { success: true },
          admin_notification: { success: true },
        },
      })

      clearCart()

      // Clear form on success
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        postal_code: "",
        notes: "",
      })
    } catch (error) {
      console.error("Error placing order:", error)
      setOrderResult({
        error: "Failed to place order. Please try again.",
        notifications: {
          customer_notification: { success: false },
          admin_notification: { success: false },
        },
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (orderResult && !orderResult.error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Order Placed Successfully!</h1>
            <p className="text-muted-foreground">
              Thank you for your order. Your order number is <strong>{orderResult.order_number}</strong>
            </p>

            <div className="space-y-4">
              {orderResult.notifications?.customer_notification?.success ? (
                <Alert className="border-primary bg-primary/5">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <AlertDescription className="text-foreground">
                    WhatsApp confirmation sent to your phone number
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert className="border-destructive bg-destructive/5">
                  <AlertCircle className="h-4 w-4 text-destructive" />
                  <AlertDescription className="text-foreground">
                    WhatsApp notification failed. We'll contact you via phone.
                    {orderResult.notifications?.customer_notification?.fallback_sent &&
                      " Email confirmation sent as backup."}
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <div className="bg-muted/50 rounded-lg p-6 space-y-4">
              <h3 className="font-semibold text-foreground">What happens next?</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <span className="text-primary">1.</span>
                  <span>We'll confirm your order within 2 hours</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary">2.</span>
                  <span>Your watch will be carefully prepared and packaged</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary">3.</span>
                  <span>We'll contact you to arrange delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary">4.</span>
                  <span>Pay cash on delivery when you receive your order</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => (window.location.href = "/")} className="bg-primary hover:bg-primary/90">
                Continue Shopping
              </Button>
              {isAuthenticated && (
                <Button variant="outline" onClick={() => (window.location.href = "/customer/account")}>
                  <User className="w-4 h-4 mr-2" />
                  View My Account
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Checkout</h1>
            <p className="text-muted-foreground">Complete your order with cash on delivery</p>
          </div>

          {!isAuthenticated && (
            <Alert className="mb-6 border-primary bg-primary/5">
              <LogIn className="h-4 w-4 text-primary" />
              <AlertDescription className="text-foreground">
                <div className="flex items-center justify-between">
                  <span>Sign in to your account for faster checkout and order tracking</span>
                  <div className="flex space-x-2 ml-4">
                    <Button asChild variant="outline" size="sm">
                      <Link href="/customer/signin">Sign In</Link>
                    </Button>
                    <Button asChild variant="default" size="sm">
                      <Link href="/customer/signup">Sign Up</Link>
                    </Button>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {orderResult?.error && (
            <Alert className="mb-6 border-destructive bg-destructive/5">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <AlertDescription className="text-foreground">{orderResult.error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Customer Information Form */}
            <div className="lg:col-span-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Truck className="w-5 h-5 text-primary" />
                      <span>Delivery Information</span>
                    </div>
                    {isAuthenticated && customer && (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>Signed in as {customer.firstName}</span>
                      </div>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="bg-background border-border"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="bg-background border-border"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address {isAuthenticated ? "(From Account)" : "(Optional)"}</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-background border-border"
                        disabled={isAuthenticated}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address *</Label>
                      <Textarea
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        className="bg-background border-border"
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="bg-background border-border"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="postal_code">Postal Code</Label>
                        <Input
                          id="postal_code"
                          name="postal_code"
                          value={formData.postal_code}
                          onChange={handleInputChange}
                          className="bg-background border-border"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Special Instructions (Optional)</Label>
                      <Textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        className="bg-background border-border"
                        rows={3}
                        placeholder="Any special delivery instructions..."
                      />
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <ShoppingCart className="w-5 h-5 text-primary" />
                    <span>Order Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4">
                      <div className="w-16 h-16 relative rounded-md border border-border overflow-hidden">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-card-foreground">{item.brand}</h4>
                        <p className="text-sm text-muted-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-card-foreground">${item.price}</p>
                    </div>
                  ))}

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-card-foreground">
                      <span>Subtotal</span>
                      <span>${subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-card-foreground">
                      <span>Shipping</span>
                      <span className="text-primary">Free</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold text-card-foreground">
                      <span>Total</span>
                      <span>${total.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <span>Payment Method</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3 p-4 bg-muted/50 rounded-lg border border-border">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground text-sm">💰</span>
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">Cash on Delivery</p>
                      <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button
                onClick={handleSubmit}
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Placing Order..." : "Place Order"}
              </Button>

              <div className="text-center space-y-2">
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <span className="text-primary">✓</span>
                  <span>WhatsApp confirmation</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <span className="text-primary">✓</span>
                  <span>Free insured delivery</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <span className="text-primary">✓</span>
                  <span>2-year warranty included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
