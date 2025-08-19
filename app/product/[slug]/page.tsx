"use client"

import { useState, useEffect } from "react"
import { useCart } from "@/contexts/cart-context"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Star, Heart, Share2, ShoppingCart } from "lucide-react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { getProducts } from "@/lib/api"

interface Product {
  id: number
  name: string
  brand: string
  price: string
  description: string
  category_name: string
  case_material: string
  strap_material: string
  movement_type: string
  water_resistance: string
  case_diameter: string
  stock_quantity: number
  is_in_stock: boolean
  slug: string
  primary_image: string | null
  images: Array<{
    image: string
    alt_text: string
    is_primary: boolean
  }>
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        console.log("[v0] Fetching product with slug:", params.slug)
        const response = await getProducts()
        const products = response.results || response

        // Find product by slug
        const foundProduct = products.find((p: any) => p.slug === params.slug)

        if (foundProduct) {
          // Ensure product has images array for gallery
          const productWithImages = {
            ...foundProduct,
            images: foundProduct.images || [
              {
                image: foundProduct.primary_image || "/placeholder.svg",
                alt_text: "Product image",
                is_primary: true,
              },
            ],
          }
          setProduct(productWithImages)
          console.log("[v0] Product found:", productWithImages)
        } else {
          console.log("[v0] Product not found for slug:", params.slug)
        }
      } catch (error) {
        console.error("[v0] Error fetching product:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [params.slug])

  const handleAddToCart = () => {
    if (!product) return

    const cartItem = {
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.images[0]?.image || product.primary_image || "/placeholder.svg",
      slug: params.slug,
    }

    // Add items based on selected quantity
    for (let i = 0; i < quantity; i++) {
      addItem(cartItem)
    }

    toast({
      title: "Added to cart!",
      description: `${quantity} ${product.brand} ${product.name} added to your cart.`,
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading product...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist.</p>
            <Button asChild>
              <a href="/">Back to Home</a>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-4 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square relative overflow-hidden rounded-lg border border-border">
              <Image
                src={product.images[selectedImage]?.image || product.primary_image || "/placeholder.svg"}
                alt={product.images[selectedImage]?.alt_text || product.name}
                fill
                className="object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 md:gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square relative overflow-hidden rounded-lg border-2 transition-colors ${
                      selectedImage === index ? "border-primary" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Image src={image.image || "/placeholder.svg"} alt={image.alt_text} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-4 md:space-y-6">
            <div>
              <Badge variant="outline" className="mb-2">
                {product.category_name}
              </Badge>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {product.brand} {product.name}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">(24 reviews)</span>
                </div>
              </div>
              <p className="text-3xl md:text-4xl font-bold text-primary mb-4">${product.price}</p>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{product.description}</p>
            </div>

            <Separator />

            {/* Specifications */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {product.case_material && (
                  <div>
                    <p className="text-sm text-muted-foreground">Case Material</p>
                    <p className="font-medium text-foreground">{product.case_material}</p>
                  </div>
                )}
                {product.strap_material && (
                  <div>
                    <p className="text-sm text-muted-foreground">Strap Material</p>
                    <p className="font-medium text-foreground">{product.strap_material}</p>
                  </div>
                )}
                {product.movement_type && (
                  <div>
                    <p className="text-sm text-muted-foreground">Movement</p>
                    <p className="font-medium text-foreground">{product.movement_type}</p>
                  </div>
                )}
                {product.water_resistance && (
                  <div>
                    <p className="text-sm text-muted-foreground">Water Resistance</p>
                    <p className="font-medium text-foreground">{product.water_resistance}</p>
                  </div>
                )}
                {product.case_diameter && (
                  <div>
                    <p className="text-sm text-muted-foreground">Case Diameter</p>
                    <p className="font-medium text-foreground">{product.case_diameter}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Stock</p>
                  <p className="font-medium text-foreground">{product.stock_quantity} available</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Purchase Options */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <label className="text-sm font-medium text-foreground">Quantity:</label>
                <div className="flex items-center border border-border rounded-md w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-muted transition-colors text-sm md:text-base"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x border-border text-sm md:text-base">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                    className="px-3 py-2 hover:bg-muted transition-colors text-sm md:text-base"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:gap-3">
                <Button
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={handleAddToCart}
                  disabled={!product.is_in_stock}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {product.is_in_stock ? "Add to Cart" : "Out of Stock"}
                </Button>
                <div className="flex space-x-3 sm:space-x-0 sm:flex-col lg:flex-row lg:space-x-3">
                  <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                    <Heart className="w-5 h-5 mr-2" />
                    <span className="hidden sm:inline">Wishlist</span>
                  </Button>
                  <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                    <Share2 className="w-5 h-5 mr-2" />
                    <span className="hidden sm:inline">Share</span>
                  </Button>
                </div>
              </div>

              <Card className="bg-muted/50 border-border">
                <CardContent className="p-3 md:p-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="text-primary">✓</span>
                    <span className="text-foreground">Cash on Delivery Available</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm mt-2">
                    <span className="text-primary">✓</span>
                    <span className="text-foreground">Free Insured Shipping</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm mt-2">
                    <span className="text-primary">✓</span>
                    <span className="text-foreground">2-Year Manufacturer Warranty</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
