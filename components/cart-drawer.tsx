"use client"

import { useState } from "react"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, X, Plus, Minus, Trash2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false)
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCart()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price)
  }

  return (
    <>
      {/* Cart Button */}
  <Button variant="ghost" size="icon" className="relative bg-white" onClick={() => setIsOpen(true)}>
        <ShoppingCart className="w-5 h-5" />
        {totalItems > 0 && (
          <Badge className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center p-0">
            {totalItems}
          </Badge>
        )}
      </Button>

      {/* Overlay */}
  {isOpen && <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsOpen(false)} />}

      {/* Drawer */}
        <div
  className={`fixed right-0 top-0 h-full w-full sm:max-w-md bg-white border-l border-border z-50 shadow-2xl rounded-l-xl transform transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-white">
            <h2 className="text-lg font-semibold text-foreground">Shopping Cart</h2>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="bg-white">
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 min-h-[200px] max-h-[60vh] bg-white">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center bg-white border border-gray-300 rounded-lg shadow-lg p-8">
                <ShoppingCart className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground mb-4">Add some watches to get started</p>
                <Button onClick={() => setIsOpen(false)} className="bg-black text-white hover:bg-gray-900">Continue Shopping</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row items-center sm:space-x-4 space-y-2 sm:space-y-0 p-4 bg-white border border-gray-300 rounded-lg shadow-lg"
                  >
                    <div className="relative w-24 h-24 sm:w-16 sm:h-16 rounded-md overflow-hidden mb-2 sm:mb-0 flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>

                    <div className="flex-1 min-w-0 w-full">
                      <h4 className="font-medium text-foreground truncate text-base sm:text-sm mb-1">
                        {item.brand} {item.name}
                      </h4>
                      <p className="text-sm text-primary font-medium mb-2">${item.price}</p>

                      <div className="flex items-center space-x-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-10 h-10 sm:w-8 sm:h-8 bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4 sm:w-3 sm:h-3" />
                        </Button>
                        <span className="text-sm font-medium w-10 sm:w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-10 h-10 sm:w-8 sm:h-8 bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4 sm:w-3 sm:h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-10 h-10 sm:w-8 sm:h-8 text-destructive hover:text-destructive"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4 sm:w-3 sm:h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                {items.length > 1 && (
                  <Button
                    variant="outline"
                    className="w-full text-destructive hover:text-destructive bg-white"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-border p-4 space-y-4 bg-white">
              <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
                <span className="text-lg font-semibold text-foreground">Total:</span>
                <span className="text-lg font-bold text-primary">{formatPrice(totalPrice)}</span>
              </div>

              <Separator />

              <div className="space-y-2">
                <Link href="/checkout" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-white text-black border border-black hover:bg-gray-100 text-base sm:text-sm py-3 sm:py-2">
                    Proceed to Checkout
                  </Button>
                </Link>
                <Button variant="outline" className="w-full bg-black text-white text-base sm:text-sm py-3 sm:py-2 hover:bg-gray-900 hover:text-white active:text-white focus:text-white" onClick={() => setIsOpen(false)}>
                  Continue Shopping
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
