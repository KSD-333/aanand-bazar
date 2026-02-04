"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, Plus, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useStore, type Product } from "@/lib/store-context"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart, cart } = useStore()
  
  const cartItem = cart.find(item => item.id === product.id)
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className={cn(
      "group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300",
      className
    )}>
      <Link href={`/products/${product.id}`} className="block relative aspect-square overflow-hidden bg-secondary/50">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discountPercent > 0 && (
          <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground">
            {discountPercent}% OFF
          </Badge>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <span className="text-muted-foreground font-medium">Out of Stock</span>
          </div>
        )}
      </Link>

      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
          <h3 className="font-medium text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center gap-0.5 bg-primary/10 text-primary px-1.5 py-0.5 rounded text-xs font-medium">
            <Star className="h-3 w-3 fill-current" />
            <span>{product.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>

        <p className="text-xs text-muted-foreground mb-2">{product.unit}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
            )}
          </div>

          {product.inStock && (
            <Button
              size="sm"
              variant={cartItem ? "secondary" : "default"}
              className="h-8 w-8 p-0"
              onClick={() => addToCart(product)}
            >
              {cartItem ? (
                <ShoppingCart className="h-4 w-4" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              <span className="sr-only">Add to cart</span>
            </Button>
          )}
        </div>

        {cartItem && (
          <p className="text-xs text-primary mt-2">{cartItem.quantity} in cart</p>
        )}
      </div>
    </div>
  )
}
