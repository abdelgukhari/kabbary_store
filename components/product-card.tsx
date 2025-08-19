import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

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

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 bg-card border-border overflow-hidden">
        <div className="aspect-square relative overflow-hidden">
          <Image
            src={product.primary_image || `/placeholder.svg?height=300&width=300&query=luxury ${product.brand} watch`}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {!product.is_in_stock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Badge variant="secondary" className="bg-destructive text-destructive-foreground">
                Out of Stock
              </Badge>
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="space-y-2">
            <Badge variant="outline" className="text-xs">
              {product.category_name}
            </Badge>
            <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
              {product.brand}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{product.name}</p>
            <p className="text-lg font-bold text-primary">${product.price}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
