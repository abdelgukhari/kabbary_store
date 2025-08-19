"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getProducts } from "@/lib/api"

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

interface Brand {
  name: string
  description: string
  founded: string
  country: string
  specialties: string[]
  logo: string
  products: Product[]
}

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBrands()
  }, [])

  const fetchBrands = async () => {
    try {
      const data = await getProducts()

      // Group products by brand
      const productsByBrand =
        data.results?.reduce((acc: any, product: Product) => {
          if (!acc[product.brand]) {
            acc[product.brand] = []
          }
          acc[product.brand].push(product)
          return acc
        }, {}) || {}

      if (Object.keys(productsByBrand).length === 0) {
        // Use fallback brand data with mock products
        const fallbackBrands = [
          {
            name: "Rolex",
            description:
              "The crown of watchmaking excellence, Rolex has been crafting legendary timepieces since 1905. Known for precision, durability, and timeless design.",
            founded: "1905",
            country: "Switzerland",
            specialties: ["Luxury", "Dive", "GMT"],
            logo: "rolex-logo.png",
            products: data.results?.filter((p: Product) => p.brand === "Rolex").slice(0, 4) || [],
          },
          {
            name: "Omega",
            description:
              "Official timekeeper of the Olympic Games and chosen by NASA for space missions. Omega combines innovation with Swiss craftsmanship since 1848.",
            founded: "1848",
            country: "Switzerland",
            specialties: ["Sport", "Dive", "Chronograph"],
            logo: "omega-logo.png",
            products: data.results?.filter((p: Product) => p.brand === "Omega").slice(0, 4) || [],
          },
          {
            name: "TAG Heuer",
            description:
              "Swiss luxury watchmaker known for sports watches and chronographs. A pioneer in precision timekeeping since 1860.",
            founded: "1860",
            country: "Switzerland",
            specialties: ["Sport", "Racing", "Chronograph"],
            logo: "tag-heuer-logo.png",
            products: data.results?.filter((p: Product) => p.brand === "TAG Heuer").slice(0, 4) || [],
          },
          {
            name: "Breitling",
            description:
              "Aviation-inspired luxury watches with precision instruments for professionals. Masters of chronometry since 1884.",
            founded: "1884",
            country: "Switzerland",
            specialties: ["Aviation", "Professional", "Chronograph"],
            logo: "breitling-logo.png",
            products: data.results?.filter((p: Product) => p.brand === "Breitling").slice(0, 4) || [],
          },
        ]
        setBrands(fallbackBrands)
        return
      }

      const brandInfo = {
        Rolex: {
          description:
            "The crown of watchmaking excellence, Rolex has been crafting legendary timepieces since 1905. Known for precision, durability, and timeless design.",
          founded: "1905",
          country: "Switzerland",
          specialties: ["Luxury", "Dive", "GMT"],
        },
        Omega: {
          description:
            "Official timekeeper of the Olympic Games and chosen by NASA for space missions. Omega combines innovation with Swiss craftsmanship since 1848.",
          founded: "1848",
          country: "Switzerland",
          specialties: ["Sport", "Dive", "Chronograph"],
        },
        "TAG Heuer": {
          description:
            "Swiss luxury watchmaker known for sports watches and chronographs. A pioneer in precision timekeeping since 1860.",
          founded: "1860",
          country: "Switzerland",
          specialties: ["Sport", "Racing", "Chronograph"],
        },
        Breitling: {
          description:
            "Aviation-inspired luxury watches with precision instruments for professionals. Masters of chronometry since 1884.",
          founded: "1884",
          country: "Switzerland",
          specialties: ["Aviation", "Professional", "Chronograph"],
        },
      }

      const brandsData = Object.keys(productsByBrand).map((brandName) => ({
        name: brandName,
        description:
          brandInfo[brandName as keyof typeof brandInfo]?.description ||
          "Premium Swiss timepieces crafted with precision and excellence.",
        founded: brandInfo[brandName as keyof typeof brandInfo]?.founded || "1900",
        country: brandInfo[brandName as keyof typeof brandInfo]?.country || "Switzerland",
        specialties: brandInfo[brandName as keyof typeof brandInfo]?.specialties || ["Luxury"],
        logo: `${brandName.toLowerCase()} logo`,
        products: productsByBrand[brandName].slice(0, 4), // Show first 4 products
      }))

      setBrands(brandsData)
    } catch (error) {
      console.error("Error fetching brands:", error)
      setBrands([
        {
          name: "Rolex",
          description: "The crown of watchmaking excellence, Rolex has been crafting legendary timepieces since 1905.",
          founded: "1905",
          country: "Switzerland",
          specialties: ["Luxury", "Dive", "GMT"],
          logo: "rolex-logo.png",
          products: [],
        },
        {
          name: "Omega",
          description: "Official timekeeper of the Olympic Games and chosen by NASA for space missions.",
          founded: "1848",
          country: "Switzerland",
          specialties: ["Sport", "Dive", "Chronograph"],
          logo: "omega-logo.png",
          products: [],
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Premium Watch Brands</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explore timepieces from the world's most prestigious watchmakers, each with their own legacy of excellence
            and innovation
          </p>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading brands...</p>
            </div>
          ) : (
            <div className="space-y-16">
              {brands.map((brand, index) => (
                <div key={brand.name} className={`${index % 2 === 1 ? "bg-muted/20 -mx-4 px-4 py-12 rounded-lg" : ""}`}>
                  <div className="flex flex-col lg:flex-row items-start gap-8 mb-8">
                    <div className="w-full lg:w-32 h-32 relative rounded-lg overflow-hidden bg-card border border-border flex items-center justify-center">
                      <div
                        className="w-24 h-24 bg-cover bg-center"
                        style={{
                          backgroundImage: `url('/${brand.logo}')`,
                        }}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                        <h2 className="text-3xl font-bold text-foreground">{brand.name}</h2>
                        <div className="flex gap-2">
                          <Badge variant="outline">Est. {brand.founded}</Badge>
                          <Badge variant="outline">{brand.country}</Badge>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-lg mb-6">{brand.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {brand.specialties.map((specialty) => (
                          <Badge key={specialty} variant="secondary">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                      <Button className="bg-primary hover:bg-primary/90">View All {brand.name} Watches</Button>
                    </div>
                  </div>

                  {/* Featured Products from Brand */}
                  {brand.products.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-6">Featured {brand.name} Collection</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {brand.products.map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Brand Partnership Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Authorized Dealer</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            TICK & TILE is proud to be an authorized dealer for all featured brands, ensuring authenticity and full
            manufacturer warranties on every timepiece.
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-60">
            {brands.map((brand) => (
              <div key={brand.name} className="w-24 h-16 relative">
                <div
                  className="w-full h-full bg-cover bg-center filter grayscale"
                  style={{
                    backgroundImage: `url('/${brand.logo}')`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
