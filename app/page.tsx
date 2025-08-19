"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { getProducts, getCategories } from "@/lib/api"

interface Product {
  id: number
  name: string
  brand: string
  price: string
  category_name: string
  primary_image: string | null
  is_in_stock: boolean
  slug: string
}

interface Category {
  id: number
  name: string
  description: string
  product_count: number
  created_at: string
}

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      console.log("[v0] Fetching featured products and categories")

      const productsData = await getProducts({ featured: true })
      setFeaturedProducts(productsData.results?.slice(0, 4) || [])

      const categoriesData = await getCategories()
      setCategories(categoriesData.results || [])

      console.log("[v0] Data loaded successfully:", {
        products: productsData.results?.length || 0,
        categories: categoriesData.results?.length || 0,
      })
    } catch (error) {
      console.error("[v0] Error fetching data:", error)
      setFeaturedProducts([])
      setCategories([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find the perfect timepiece for every occasion and style preference
            </p>
          </div>

          {categories.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No categories available. Add categories from the admin panel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link key={category.id} href={`/categories?category=${encodeURIComponent(category.name)}`}>
                  <div className="group cursor-pointer bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all duration-300">
                    <div className="aspect-square relative">
                      <div
                        className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                        style={{
                          backgroundImage: `url('/placeholder-knfgg.png')`,
                        }}
                      />
                    </div>
                    <div className="p-4 text-center">
                      <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{category.product_count} watches</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Featured Collection</h2>
              <p className="text-muted-foreground">
                Handpicked timepieces that represent the pinnacle of watchmaking excellence
              </p>
            </div>
            <Link href="/categories">
              <Button variant="outline" className="hidden md:block bg-transparent">
                View All Products
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading featured products...</p>
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No featured products available. Add products from the admin panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-8 md:hidden">
            <Link href="/categories">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-primary-foreground text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Authentic Guarantee</h3>
              <p className="text-muted-foreground">
                Every watch comes with a certificate of authenticity and manufacturer warranty
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-primary-foreground text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Free Delivery</h3>
              <p className="text-muted-foreground">
                Complimentary insured shipping on all orders with cash on delivery option
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-primary-foreground text-2xl">💬</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">24/7 Support</h3>
              <p className="text-muted-foreground">Expert consultation and customer support via WhatsApp and email</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="space-y-4 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center">
                  <span className="text-foreground font-bold text-sm">K</span>
                </div>
                <span className="font-bold text-xl">Kabbary</span>
              </div>
              <p className="text-background/80 text-sm md:text-base">
                Your trusted destination for luxury timepieces and exceptional service.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Quick Links</h4>
              <div className="space-y-2">
                <Link
                  href="/about"
                  className="text-background/80 hover:text-background cursor-pointer text-sm md:text-base block"
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className="text-background/80 hover:text-background cursor-pointer text-sm md:text-base block"
                >
                  Contact
                </Link>
                <p className="text-background/80 hover:text-background cursor-pointer text-sm md:text-base">Shipping</p>
                <p className="text-background/80 hover:text-background cursor-pointer text-sm md:text-base">Returns</p>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Categories</h4>
              <div className="space-y-2">
                {categories.slice(0, 4).map((category) => (
                  <Link
                    key={category.id}
                    href={`/categories?category=${encodeURIComponent(category.name)}`}
                    className="text-background/80 hover:text-background cursor-pointer text-sm md:text-base block"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Contact Info</h4>
              <div className="space-y-2">
                <p className="text-background/80 text-sm md:text-base">+201029699335</p>
                <p className="text-background/80 hover:text-background cursor-pointer text-sm md:text-base">
                  info@kabbary.com
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-background/20 mt-6 md:mt-8 pt-6 md:pt-8 text-center">
            <p className="text-background/60 text-sm">© 2024 Kabbary. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
