"use client"

import Link from "next/link"
import { Search, Menu, User, LogOut, Settings, UserCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CartDrawer } from "@/components/cart-drawer"
import { useAuth } from "@/contexts/auth-context"
import { useCustomerAuth } from "@/contexts/customer-auth-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { isAuthenticated: isAdminAuth, user: adminUser, logout: adminLogout } = useAuth()
  const { isAuthenticated: isCustomerAuth, customer, logout: customerLogout } = useCustomerAuth()

  const handleAdminLogout = () => {
    adminLogout()
    setIsMenuOpen(false)
  }

  const handleCustomerLogout = () => {
    customerLogout()
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D9%82%20%283%29.png-jQw8n8AiaNAd0wg7x7u3zOhFo0S3JA.jpeg"
              alt="Kabbary Logo"
              className="w-10 h-10 object-contain"
            />
            <span className="font-bold text-xl text-foreground">Kabbary</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 ml-12">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/categories" className="text-foreground hover:text-primary transition-colors">
              Categories
            </Link>
            <Link href="/brands" className="text-foreground hover:text-primary transition-colors">
              Brands
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input placeholder="Search watches..." className="pl-10 bg-muted border-border" />
            </div>
          </div>

          {/* Cart, Auth, and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <CartDrawer />

            {isCustomerAuth ? (
              <div className="hidden md:block">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <UserCircle className="w-5 h-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1.5 text-sm font-medium">
                      {customer?.firstName} {customer?.lastName}
                    </div>
                    <div className="px-2 py-1.5 text-xs text-muted-foreground">{customer?.email}</div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/customer/account" className="flex items-center">
                        <User className="mr-2 h-4 w-4" />
                        My Account
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleCustomerLogout} className="text-red-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : isAdminAuth ? (
              <div className="hidden md:block">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <User className="w-5 h-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1.5 text-sm font-medium">{adminUser?.email}</div>
                    <div className="px-2 py-1.5 text-xs text-muted-foreground">Admin</div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="flex items-center">
                        <Settings className="mr-2 h-4 w-4" />
                        Admin Panel
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleAdminLogout} className="text-red-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Button asChild variant="ghost" size="sm">
                  <Link href="/customer/signin">Sign In</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href="/customer/signup">Sign Up</Link>
                </Button>
                <Button asChild variant="ghost" size="sm" className="text-xs text-muted-foreground">
                  <Link href="/login">Admin</Link>
                </Button>
              </div>
            )}

            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input placeholder="Search watches..." className="pl-10 bg-muted border-border" />
              </div>
              <Link href="/" className="text-foreground hover:text-primary transition-colors py-2">
                Home
              </Link>
              <Link href="/categories" className="text-foreground hover:text-primary transition-colors py-2">
                Categories
              </Link>
              <Link href="/brands" className="text-foreground hover:text-primary transition-colors py-2">
                Brands
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors py-2">
                About
              </Link>

              <div className="border-t border-border pt-4">
                {isCustomerAuth ? (
                  <>
                    <div className="text-sm text-muted-foreground mb-2">
                      Signed in as {customer?.firstName} {customer?.lastName}
                    </div>
                    <Link
                      href="/customer/account"
                      className="text-foreground hover:text-primary transition-colors py-2 block"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      My Account
                    </Link>
                    <button
                      onClick={handleCustomerLogout}
                      className="text-red-600 hover:text-red-700 transition-colors py-2 text-left w-full"
                    >
                      Sign Out
                    </button>
                  </>
                ) : isAdminAuth ? (
                  <>
                    <div className="text-sm text-muted-foreground mb-2">Admin: {adminUser?.email}</div>
                    <Link
                      href="/admin"
                      className="text-foreground hover:text-primary transition-colors py-2 block"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                    <button
                      onClick={handleAdminLogout}
                      className="text-red-600 hover:text-red-700 transition-colors py-2 text-left w-full"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className="space-y-2">
                    <Link
                      href="/customer/signin"
                      className="text-foreground hover:text-primary transition-colors py-2 block"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/customer/signup"
                      className="text-foreground hover:text-primary transition-colors py-2 block"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                    <Link
                      href="/login"
                      className="text-muted-foreground hover:text-primary transition-colors py-2 block text-sm"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Admin Login
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
