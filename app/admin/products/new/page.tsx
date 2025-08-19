"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Plus, X } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createProduct } from "@/lib/api"

export default function NewProductPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    price: "",
    description: "",
    category_name: "",
    primary_image: "",
    stock_quantity: 0,
    case_material: "",
    movement_type: "",
    water_resistance: "",
    warranty_years: 2,
  })

  const [productImages, setProductImages] = useState<
    Array<{
      image: string
      alt_text: string
      is_primary: boolean
    }>
  >([])

  const addImage = () => {
    setProductImages([
      ...productImages,
      {
        image: "",
        alt_text: "",
        is_primary: productImages.length === 0,
      },
    ])
  }

  const removeImage = (index: number) => {
    const newImages = productImages.filter((_, i) => i !== index)
    // If we removed the primary image, make the first one primary
    if (newImages.length > 0 && productImages[index].is_primary) {
      newImages[0].is_primary = true
    }
    setProductImages(newImages)
  }

  const updateImage = (index: number, field: string, value: string | boolean) => {
    const newImages = [...productImages]
    if (field === "is_primary" && value) {
      // Only one image can be primary
      newImages.forEach((img, i) => {
        img.is_primary = i === index
      })
    } else {
      newImages[index] = { ...newImages[index], [field]: value }
    }
    setProductImages(newImages)
  }

  const handleSave = async () => {
    // Validate required fields
    if (!product.name || !product.brand || !product.price || !product.category_name) {
      alert("Please fill in all required fields (Name, Brand, Price, Category)")
      return
    }

    if (Number.parseFloat(product.price) <= 0) {
      alert("Price must be greater than 0")
      return
    }

    if (product.stock_quantity < 0) {
      alert("Stock quantity cannot be negative")
      return
    }

    try {
      setSaving(true)
      console.log("[v0] Creating new product:", product)

      const productData = {
        ...product,
        images: productImages.filter((img) => img.image.trim() !== ""),
      }

      // Call the actual API function
      const result = await createProduct(productData)

      if (result.success) {
        alert("Product created successfully!")
        router.push("/admin/products")
      } else {
        throw new Error(result.error || "Failed to create product")
      }
    } catch (error) {
      console.error("Error creating product:", error)
      alert(`Error creating product: ${error instanceof Error ? error.message : "Please try again."}`)
    } finally {
      setSaving(false)
    }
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
              <h1 className="text-3xl font-bold text-foreground">Add New Product</h1>
              <p className="text-muted-foreground">Create a new watch product</p>
            </div>
          </div>
          <Button onClick={handleSave} disabled={saving}>
            <Save className="w-4 h-4 mr-2" />
            {saving ? "Creating..." : "Create Product"}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Product Name *</Label>
                <Input
                  id="name"
                  value={product.name}
                  onChange={(e) => setProduct({ ...product, name: e.target.value })}
                  className="bg-background border-border"
                  placeholder="e.g., Submariner Date"
                />
              </div>

              <div>
                <Label htmlFor="brand">Brand *</Label>
                <Input
                  id="brand"
                  value={product.brand}
                  onChange={(e) => setProduct({ ...product, brand: e.target.value })}
                  className="bg-background border-border"
                  placeholder="e.g., Rolex"
                />
              </div>

              <div>
                <Label htmlFor="price">Price ($) *</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={product.price}
                  onChange={(e) => setProduct({ ...product, price: e.target.value })}
                  className="bg-background border-border"
                  placeholder="0.00"
                />
              </div>

              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={product.category_name}
                  onValueChange={(value) => setProduct({ ...product, category_name: value })}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue placeholder="Select category" />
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
                  placeholder="Describe the watch features and specifications..."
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
                <Label htmlFor="stock">Stock Quantity *</Label>
                <Input
                  id="stock"
                  type="number"
                  value={product.stock_quantity}
                  onChange={(e) => setProduct({ ...product, stock_quantity: Number.parseInt(e.target.value) || 0 })}
                  className="bg-background border-border"
                  placeholder="0"
                />
              </div>

              <div>
                <Label htmlFor="case_material">Case Material</Label>
                <Input
                  id="case_material"
                  value={product.case_material}
                  onChange={(e) => setProduct({ ...product, case_material: e.target.value })}
                  className="bg-background border-border"
                  placeholder="e.g., Stainless Steel"
                />
              </div>

              <div>
                <Label htmlFor="movement">Movement Type</Label>
                <Select
                  value={product.movement_type}
                  onValueChange={(value) => setProduct({ ...product, movement_type: value })}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue placeholder="Select movement" />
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
                  placeholder="e.g., 300m"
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
                  placeholder="2"
                />
              </div>

              <div>
                <Label htmlFor="image">Primary Image URL</Label>
                <Input
                  id="image"
                  value={product.primary_image}
                  onChange={(e) => setProduct({ ...product, primary_image: e.target.value })}
                  className="bg-background border-border"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card border-border mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-card-foreground">Product Images</CardTitle>
              <Button onClick={addImage} variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Image
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {productImages.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No additional images added. Click "Add Image" to add product gallery images.
              </p>
            ) : (
              productImages.map((image, index) => (
                <div key={index} className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Image {index + 1}</Label>
                    <Button
                      onClick={() => removeImage(index)}
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor={`image-url-${index}`} className="text-xs">
                        Image URL
                      </Label>
                      <Input
                        id={`image-url-${index}`}
                        value={image.image}
                        onChange={(e) => updateImage(index, "image", e.target.value)}
                        className="bg-background border-border"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>

                    <div>
                      <Label htmlFor={`image-alt-${index}`} className="text-xs">
                        Alt Text
                      </Label>
                      <Input
                        id={`image-alt-${index}`}
                        value={image.alt_text}
                        onChange={(e) => updateImage(index, "alt_text", e.target.value)}
                        className="bg-background border-border"
                        placeholder="e.g., Front view, Side view"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`primary-${index}`}
                      checked={image.is_primary}
                      onChange={(e) => updateImage(index, "is_primary", e.target.checked)}
                      className="rounded border-border"
                    />
                    <Label htmlFor={`primary-${index}`} className="text-xs">
                      Set as primary image
                    </Label>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
