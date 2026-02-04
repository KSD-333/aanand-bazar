"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, Package, Truck, Home, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId") || "ORD000"

  const estimatedDelivery = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="text-center">
          <CardContent className="pt-12 pb-8 px-8">
            {/* Success Icon */}
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
            </div>

            <h1 className="text-2xl font-bold text-foreground mb-2">Order Placed Successfully!</h1>
            <p className="text-muted-foreground mb-8">
              Thank you for shopping with Anad Bazar. Your order has been confirmed.
            </p>

            {/* Order Details */}
            <div className="bg-secondary rounded-xl p-6 mb-8">
              <div className="grid grid-cols-2 gap-4 text-left">
                <div>
                  <p className="text-sm text-muted-foreground">Order ID</p>
                  <p className="font-semibold text-foreground">{orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                  <p className="font-semibold text-foreground">{estimatedDelivery}</p>
                </div>
              </div>
            </div>

            {/* Order Timeline */}
            <div className="mb-8">
              <h3 className="font-semibold text-foreground mb-4">What happens next?</h3>
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center mb-2">
                    <CheckCircle2 className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <p className="text-xs text-foreground font-medium">Order Placed</p>
                </div>
                <div className="flex-1 h-1 bg-border mx-2" />
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-2">
                    <Package className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground">Packed</p>
                </div>
                <div className="flex-1 h-1 bg-border mx-2" />
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-2">
                    <Truck className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground">Shipped</p>
                </div>
                <div className="flex-1 h-1 bg-border mx-2" />
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-2">
                    <Home className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground">Delivered</p>
                </div>
              </div>
            </div>

            {/* Info */}
            <p className="text-sm text-muted-foreground mb-8">
              You will receive an email confirmation shortly with your order details.
              You can also track your order from the My Orders page.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/orders">
                <Button variant="outline" size="lg">
                  View My Orders
                </Button>
              </Link>
              <Link href="/">
                <Button size="lg">
                  Continue Shopping
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  )
}
