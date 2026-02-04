"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft, ChevronRight, ArrowRight, Zap, Truck, Shield, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { useStore } from "@/lib/store-context"

const categories = [
  { name: "Fruits", icon: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=100&h=100&fit=crop", href: "/products?category=Fruits" },
  { name: "Vegetables", icon: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=100&h=100&fit=crop", href: "/products?category=Vegetables" },
  { name: "Dairy", icon: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=100&h=100&fit=crop", href: "/products?category=Dairy" },
  { name: "Snacks", icon: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=100&h=100&fit=crop", href: "/products?category=Snacks" },
  { name: "Grains", icon: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=100&h=100&fit=crop", href: "/products?category=Grains" },
  { name: "Beverages", icon: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=100&h=100&fit=crop", href: "/products?category=Beverages" },
]

const features = [
  { icon: Truck, title: "Free Delivery", description: "On orders above ₹500" },
  { icon: Clock, title: "Quick Delivery", description: "Within 2-3 hours" },
  { icon: Shield, title: "Fresh Quality", description: "100% fresh products" },
  { icon: Zap, title: "Best Prices", description: "Guaranteed lowest prices" },
]

export default function HomePage() {
  const { products, banners } = useStore()
  const [currentBanner, setCurrentBanner] = useState(0)

  const activeBanners = banners.filter(b => b.active)
  const featuredProducts = products.slice(0, 4)
  const bestSellers = products.filter(p => p.rating >= 4.5).slice(0, 4)
  const dailyDeals = products.filter(p => p.originalPrice && p.originalPrice > p.price).slice(0, 4)

  // Auto-rotate banner
  useEffect(() => {
    if (activeBanners.length <= 1) return
    const interval = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % activeBanners.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [activeBanners.length])

  const nextBanner = () => setCurrentBanner(prev => (prev + 1) % activeBanners.length)
  const prevBanner = () => setCurrentBanner(prev => (prev - 1 + activeBanners.length) % activeBanners.length)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Banner Carousel */}
        <section className="relative overflow-hidden bg-primary/5">
          <div className="max-w-7xl mx-auto">
            <div className="relative h-[200px] sm:h-[300px] md:h-[400px]">
              {activeBanners.map((banner, index) => (
                <div
                  key={banner.id}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    index === currentBanner ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="relative h-full flex items-center">
                    <Image
                      src={`https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=400&fit=crop`}
                      alt={banner.title}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-transparent" />
                    <div className="relative z-10 px-8 md:px-16 max-w-xl">
                      <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium mb-4">
                        {banner.discount}% OFF
                      </span>
                      <h2 className="text-2xl md:text-4xl font-bold text-background mb-2">
                        {banner.title}
                      </h2>
                      <p className="text-background/80 mb-6">{banner.subtitle}</p>
                      <Link href="/products">
                        <Button size="lg" className="bg-primary hover:bg-primary/90">
                          Shop Now
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Arrows */}
              {activeBanners.length > 1 && (
                <>
                  <button
                    onClick={prevBanner}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-background/80 hover:bg-background p-2 rounded-full shadow-lg transition-colors"
                    aria-label="Previous banner"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextBanner}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-background/80 hover:bg-background p-2 rounded-full shadow-lg transition-colors"
                    aria-label="Next banner"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              {/* Dots */}
              {activeBanners.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                  {activeBanners.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentBanner(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentBanner ? "bg-primary" : "bg-background/50"
                      }`}
                      aria-label={`Go to banner ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-8 border-b border-border bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-center gap-3 p-4">
                  <div className="flex-shrink-0 h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">{feature.title}</h3>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-foreground">Shop by Category</h2>
              <Link href="/products" className="text-primary hover:underline text-sm font-medium flex items-center gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link key={category.name} href={category.href}>
                  <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary">
                    <CardContent className="p-4 text-center">
                      <div className="relative w-16 h-16 mx-auto mb-3 rounded-full overflow-hidden">
                        <Image
                          src={category.icon || "/placeholder.svg"}
                          alt={category.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-12 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-foreground">Featured Products</h2>
              <Link href="/products" className="text-primary hover:underline text-sm font-medium flex items-center gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Best Sellers */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-foreground">Best Sellers</h2>
              <Link href="/products" className="text-primary hover:underline text-sm font-medium flex items-center gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Daily Deals */}
        <section className="py-12 bg-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Daily Deals</h2>
                <p className="text-muted-foreground text-sm">Save big on these limited-time offers</p>
              </div>
              <Link href="/products" className="text-primary hover:underline text-sm font-medium flex items-center gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {dailyDeals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Fresh Groceries Delivered to Your Doorstep
            </h2>
            <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
              Join thousands of happy customers who trust Anad Bazar for their daily grocery needs. 
              Quality products, competitive prices, and fast delivery - all in one place.
            </p>
            <Link href="/products">
              <Button size="lg" variant="secondary">
                Start Shopping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
