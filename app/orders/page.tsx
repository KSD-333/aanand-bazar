"use client"

import Link from "next/link"
import Image from "next/image"
import { Package, ChevronRight, RotateCcw, Eye, Truck, CheckCircle2, Clock, Box } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useStore } from "@/lib/store-context"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"

const statusConfig = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700", icon: Clock },
  packed: { label: "Packed", color: "bg-blue-100 text-blue-700", icon: Box },
  shipped: { label: "Shipped", color: "bg-purple-100 text-purple-700", icon: Truck },
  delivered: { label: "Delivered", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
}

export default function OrdersPage() {
  const { user, orders, addToCart } = useStore()

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Please login to view your orders</h1>
          <Link href="/login">
            <Button size="lg">Login</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-secondary rounded-full mb-6">
            <Package className="h-12 w-12 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">No Orders Yet</h1>
          <p className="text-muted-foreground mb-8">
            You have not placed any orders yet. Start shopping to see your orders here.
          </p>
          <Link href="/products">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const handleReorder = (order: typeof orders[0]) => {
    order.items.forEach(item => {
      addToCart(item)
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <span className="text-foreground">My Orders</span>
        </nav>

        <h1 className="text-2xl font-bold text-foreground mb-8">My Orders</h1>

        <div className="space-y-4">
          {orders.map((order) => {
            const status = statusConfig[order.status]
            const StatusIcon = status.icon

            return (
              <Card key={order.id}>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <CardTitle className="text-base">Order #{order.id}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Placed on {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "long",
                          day: "numeric"
                        })}
                      </p>
                    </div>
                    <Badge className={status.color}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {status.label}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Items Preview */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-3">
                    {order.items.slice(0, 4).map((item, index) => (
                      <div key={index} className="relative w-16 h-16 rounded-lg overflow-hidden bg-secondary/50 flex-shrink-0">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                        {item.quantity > 1 && (
                          <span className="absolute bottom-0 right-0 bg-foreground text-background text-xs px-1.5 rounded-tl">
                            x{item.quantity}
                          </span>
                        )}
                      </div>
                    ))}
                    {order.items.length > 4 && (
                      <div className="w-16 h-16 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                        <span className="text-sm text-muted-foreground">+{order.items.length - 4}</span>
                      </div>
                    )}
                  </div>

                  <Separator className="my-3" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {order.items.length} items | {order.paymentMethod}
                      </p>
                      <p className="font-semibold text-foreground">Total: ₹{order.totalAmount}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Order Details Modal */}
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Order #{order.id}</DialogTitle>
                          </DialogHeader>
                          
                          <div className="space-y-6 mt-4">
                            {/* Status */}
                            <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                              <StatusIcon className="h-8 w-8 text-primary" />
                              <div>
                                <p className="font-medium text-foreground">{status.label}</p>
                                <p className="text-sm text-muted-foreground">
                                  {order.status === "delivered" 
                                    ? "Delivered on " + order.estimatedDelivery
                                    : "Expected by " + order.estimatedDelivery
                                  }
                                </p>
                              </div>
                            </div>

                            {/* Items */}
                            <div>
                              <h4 className="font-medium text-foreground mb-3">Items</h4>
                              <div className="space-y-3">
                                {order.items.map((item, index) => (
                                  <div key={index} className="flex gap-3">
                                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-secondary/50 flex-shrink-0">
                                      <Image
                                        src={item.image || "/placeholder.svg"}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-medium text-foreground line-clamp-1">{item.name}</p>
                                      <p className="text-xs text-muted-foreground">{item.quantity} x ₹{item.price}</p>
                                    </div>
                                    <span className="text-sm font-medium">₹{item.price * item.quantity}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Delivery Address */}
                            <div>
                              <h4 className="font-medium text-foreground mb-2">Delivery Address</h4>
                              <p className="text-sm text-muted-foreground">
                                {order.deliveryAddress.label}: {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                              </p>
                            </div>

                            {/* Payment Summary */}
                            <div>
                              <h4 className="font-medium text-foreground mb-3">Payment Summary</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Subtotal</span>
                                  <span>₹{order.totalAmount - order.deliveryFee + order.discount}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Delivery Fee</span>
                                  <span>{order.deliveryFee > 0 ? `₹${order.deliveryFee}` : "FREE"}</span>
                                </div>
                                {order.discount > 0 && (
                                  <div className="flex justify-between text-green-600">
                                    <span>Discount</span>
                                    <span>-₹{order.discount}</span>
                                  </div>
                                )}
                                <Separator />
                                <div className="flex justify-between font-semibold">
                                  <span>Total</span>
                                  <span>₹{order.totalAmount}</span>
                                </div>
                              </div>
                            </div>

                            <p className="text-xs text-muted-foreground">
                              Payment Method: {order.paymentMethod}
                            </p>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button size="sm" onClick={() => handleReorder(order)}>
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Reorder
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>

      <Footer />
    </div>
  )
}
