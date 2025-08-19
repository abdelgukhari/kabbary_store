"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getProducts, getCategories } from "@/lib/api"
import Link from "next/link"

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

interface CategoryWithProducts extends Category {
  products: Product[]
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<CategoryWithProducts[]>([])
  const [allCategories, setAllCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const searchParams = useSearchParams()

  useEffect(() => {
    const categoryParam = searchParams.get("category")
    setSelectedCategory(categoryParam)
    fetchCategories(categoryParam)
  }, [searchParams])

  const fetchCategories = async (filterCategory?: string | null) => {
    try {
      setLoading(true)

      // Fetch all categories for navigation
      const categoriesData = await getCategories()
      const allCats = categoriesData.results || []
      setAllCategories(allCats)

      // Fetch products (filtered by category if specified)
      const productsData = await getProducts(filterCategory ? { category: filterCategory } : {})
      const products = productsData.results || []

      if (filterCategory) {
        // Show only the filtered category with its products
        const filteredCategory = allCats.find((cat) => cat.name.toLowerCase() === filterCategory.toLowerCase())

        if (filteredCategory) {
          setCategories([
            {
              ...filteredCategory,
              products: products,
            },
          ])
        } else {
          setCategories([])
        }
      } else {
        // Group products by category
        const productsByCategory = products.reduce((acc: any, product: Product) => {
          if (!acc[product.category_name]) {
            acc[product.category_name] = []
          }
          acc[product.category_name].push(product)
          return acc
        }, {})

        // Create category objects with their products
        const categoriesWithProducts = allCats.map((category) => ({
          ...category,
          products: productsByCategory[category.name] || [],
        }))

        setCategories(categoriesWithProducts)
      }
    } catch (error) {
      console.error("Error fetching categories:", error)
      setCategories([])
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
          <h1 className="text-4xl font-bold text-foreground mb-4">
            {selectedCategory ? `${selectedCategory} Watches` : "Watch Categories"}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {selectedCategory
              ? `Discover our collection of ${selectedCategory.toLowerCase()} timepieces`
              : "Discover our curated collection of timepieces, organized by style and purpose to help you find the perfect watch"}
          </p>
          {selectedCategory && (
            <div className="mt-6">
              <Link href="/categories">
                <Button variant="outline">View All Categories</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Category Navigation */}
      {!selectedCategory && allCategories.length > 0 && (
        <section className="py-8 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-4 justify-center">
              {allCategories.map((category) => (
                <Link key={category.id} href={`/categories?category=${encodeURIComponent(category.name)}`}>
                  <Badge
                    variant="outline"
                    className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {category.name} ({category.product_count})
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading categories...</p>
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-foreground mb-4">No Categories Found</h3>
              <p className="text-muted-foreground mb-6">
                {selectedCategory
                  ? `No products found in the ${selectedCategory} category.`
                  : "No categories are available yet. Categories can be added from the admin panel."}
              </p>
              <div className="space-x-4">
                <Link href="/">
                  <Button variant="outline">Back to Home</Button>
                </Link>
                {selectedCategory && (
                  <Link href="/categories">
                    <Button>View All Categories</Button>
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-16">
              {categories.map((category, index) => (
                <div
                  key={category.id}
                  className={`${index % 2 === 1 ? "bg-muted/20 -mx-4 px-4 py-12 rounded-lg" : ""}`}
                >
                  <div className="flex flex-col lg:flex-row items-center gap-8 mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <h2 className="text-3xl font-bold text-foreground">{category.name}</h2>
                        <Badge variant="secondary" className="text-sm">
                          {category.products.length} watches
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-lg mb-6">{category.description}</p>
                      {!selectedCategory && (
                        <Link href={`/categories?category=${encodeURIComponent(category.name)}`}>
                          <Button className="bg-primary hover:bg-primary/90">View All {category.name} Watches</Button>
                        </Link>
                      )}
                    </div>
                    <div className="w-full lg:w-96 h-64 relative rounded-lg overflow-hidden">
                      <div
                        className="w-full h-full bg-cover bg-center"
                        style={{
                          backgroundImage: `url('/luxury-watches-collection.png')`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Products from Category */}
                  {category.products.length > 0 ? (
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-6">
                        {selectedCategory ? `All ${category.name} Watches` : `Featured ${category.name} Watches`}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {(selectedCategory ? category.products : category.products.slice(0, 4)).map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-muted/50 rounded-lg">
                      <p className="text-muted-foreground">No products available in this category yet.</p>
                      <p className="text-sm text-muted-foreground mt-2">Products can be added from the admin panel.</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
