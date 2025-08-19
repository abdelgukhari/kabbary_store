"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Trash2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Product {
  id: number
  name: string
  brand: string
  price: string
  description: string
  category_name: string
  primary_image: string | null
  is_in_stock: boolean
  stock_quantity: number
  case_material: string
  movement_type: string
  water_resistance: string
  warranty_years: number
}

export default function EditProductPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchProduct()
  }, [])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const mockProduct = {
        id: Number.parseInt(params.id),
        name: "Submariner Date",
        brand: "Rolex",
        price: "12500.00",
        description: "The Rolex Submariner Date is a luxury diving watch with exceptional craftsmanship.",
        category_name: "Luxury",
        primary_image: "/luxury-rolex-submariner.png",
        is_in_stock: true,
        stock_quantity: 3,
        case_material: "Stainless Steel",
        movement_type: "Automatic",
        water_resistance: "300m",
        warranty_years: 5,
      }
      setProduct(mockProduct)
    } catch (error) {
      console.error("Error fetching product:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!product) return

    try {
      setSaving(true)
      console.log("[v0] Saving product:", product)

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      alert("Product updated successfully!")
      router.push("/admin/products")
    } catch (error) {
      console.error("Error saving product:", error)
      alert("Error saving product. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!product) return

    if (confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      try {
        console.log("[v0] Deleting product:", product.id)
        alert("Product deleted successfully!")
        router.push("/admin/products")
      } catch (error) {
        console.error("Error deleting product:", error)
        alert("Error deleting product. Please try again.")
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Loading product...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Product not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/admin/products">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Products
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Edit Product</h1>
              <p className="text-muted-foreground">Update product information</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button onClick={handleDelete} variant="destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Product Name</Label>
                <Input
                  id="name"
                  value={product.name}
                  onChange={(e) => setProduct({ ...product, name: e.target.value })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="brand">Brand</Label>
                <Input
                  id="brand"
                  value={product.brand}
                  onChange={(e) => setProduct({ ...product, brand: e.target.value })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={product.price}
                  onChange={(e) => setProduct({ ...product, price: e.target.value })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={product.category_name}
                  onValueChange={(value) => setProduct({ ...product, category_name: value })}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Luxury">Luxury</SelectItem>
                    <SelectItem value="Sport">Sport</SelectItem>
                    <SelectItem value="Dress">Dress</SelectItem>
                    <SelectItem value="Casual">Casual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={product.description}
                  onChange={(e) => setProduct({ ...product, description: e.target.value })}
                  className="bg-background border-border"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Specifications & Inventory</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input
                  id="stock"
                  type="number"
                  value={product.stock_quantity}
                  onChange={(e) => setProduct({ ...product, stock_quantity: Number.parseInt(e.target.value) || 0 })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="case_material">Case Material</Label>
                <Input
                  id="case_material"
                  value={product.case_material}
                  onChange={(e) => setProduct({ ...product, case_material: e.target.value })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="movement">Movement Type</Label>
                <Select
                  value={product.movement_type}
                  onValueChange={(value) => setProduct({ ...product, movement_type: value })}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Automatic">Automatic</SelectItem>
                    <SelectItem value="Manual">Manual</SelectItem>
                    <SelectItem value="Quartz">Quartz</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="water_resistance">Water Resistance</Label>
                <Input
                  id="water_resistance"
                  value={product.water_resistance}
                  onChange={(e) => setProduct({ ...product, water_resistance: e.target.value })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="warranty">Warranty (Years)</Label>
                <Input
                  id="warranty"
                  type="number"
                  value={product.warranty_years}
                  onChange={(e) => setProduct({ ...product, warranty_years: Number.parseInt(e.target.value) || 0 })}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="image">Primary Image URL</Label>
                <Input
                  id="image"
                  value={product.primary_image || ""}
                  onChange={(e) => setProduct({ ...product, primary_image: e.target.value })}
                  className="bg-background border-border"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
