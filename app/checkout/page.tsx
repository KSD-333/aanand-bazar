"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { MapPin, CreditCard, Banknote, Smartphone, Check, ChevronRight, Plus, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useStore } from "@/lib/store-context"
import { toast } from "sonner"

const paymentMethods = [
  { id: "cod", name: "Cash on Delivery", icon: Banknote, description: "Pay when you receive your order" },
  { id: "card", name: "Credit/Debit Card", icon: CreditCard, description: "Visa, Mastercard, RuPay" },
  { id: "upi", name: "UPI", icon: Smartphone, description: "Google Pay, PhonePe, Paytm" },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { user, cart, getCartTotal, placeOrder } = useStore()
  const [selectedAddress, setSelectedAddress] = useState(
    user?.addresses.find(a => a.isDefault)?.id || user?.addresses[0]?.id || ""
  )
  const [paymentMethod, setPaymentMethod] = useState("cod")
  const [isProcessing, setIsProcessing] = useState(false)

  const { subtotal, deliveryFee, discount, total } = getCartTotal()

  // Redirect if not logged in or cart is empty
  if (!user || cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            {!user ? "Please login to continue" : "Your cart is empty"}
          </h1>
          <Link href={!user ? "/login" : "/products"}>
            <Button size="lg">
              {!user ? "Login" : "Shop Now"}
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error("Please select a delivery address")
      return
    }

    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500))

    const paymentMethodName = paymentMethods.find(p => p.id === paymentMethod)?.name || "Cash on Delivery"
    const order = placeOrder(paymentMethodName, selectedAddress)

    if (order) {
      router.push(`/order-success?orderId=${order.id}`)
    } else {
      toast.error("Failed to place order. Please try again.")
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link href="/cart" className="hover:text-primary">Cart</Link>
          <span>/</span>
          <span className="text-foreground">Checkout</span>
        </nav>

        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Checkout</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Address & Payment */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Delivery Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress} className="space-y-3">
                  {user.addresses.map((address) => (
                    <div key={address.id} className="flex items-start gap-3">
                      <RadioGroupItem value={address.id} id={address.id} className="mt-1" />
                      <Label htmlFor={address.id} className="flex-1 cursor-pointer">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground">{address.label}</span>
                          {address.isDefault && (
                            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">Default</span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {address.street}, {address.city}, {address.state} - {address.pincode}
                        </p>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                <Button variant="outline" className="mt-4 w-full bg-transparent" disabled>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Address
                </Button>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-colors cursor-pointer ${
                        paymentMethod === method.id ? "border-primary bg-primary/5" : "border-border"
                      }`}
                      onClick={() => setPaymentMethod(method.id)}
                    >
                      <RadioGroupItem value={method.id} id={method.id} />
                      <div className="flex-shrink-0 h-10 w-10 bg-secondary rounded-lg flex items-center justify-center">
                        <method.icon className="h-5 w-5 text-primary" />
                      </div>
                      <Label htmlFor={method.id} className="flex-1 cursor-pointer">
                        <span className="font-medium text-foreground block">{method.name}</span>
                        <span className="text-sm text-muted-foreground">{method.description}</span>
                      </Label>
                      {paymentMethod === method.id && (
                        <Check className="h-5 w-5 text-primary" />
                      )}
                    </div>
                  ))}
                </RadioGroup>

                {/* Card Details (shown only when card is selected) */}
                {paymentMethod === "card" && (
                  <div className="mt-6 space-y-4 p-4 bg-secondary rounded-lg">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" className="mt-1" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input id="expiry" placeholder="MM/YY" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" type="password" className="mt-1" />
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      This is a demo. Card details are not processed.
                    </p>
                  </div>
                )}

                {/* UPI ID (shown only when UPI is selected) */}
                {paymentMethod === "upi" && (
                  <div className="mt-6 p-4 bg-secondary rounded-lg">
                    <Label htmlFor="upiId">UPI ID</Label>
                    <Input id="upiId" placeholder="yourname@paytm" className="mt-1" />
                    <p className="text-xs text-muted-foreground mt-2">
                      This is a demo. UPI details are not processed.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items Preview */}
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3">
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
                        <p className="text-xs text-muted-foreground">
                          {item.quantity} x ₹{item.price}
                        </p>
                      </div>
                      <span className="text-sm font-medium">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span className="font-medium">{deliveryFee > 0 ? `₹${deliveryFee}` : "FREE"}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600">Discount</span>
                      <span className="font-medium text-green-600">-₹{discount}</span>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between">
                  <span className="font-semibold">Total Amount</span>
                  <span className="font-bold text-xl">₹{total}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handlePlaceOrder}
                  disabled={isProcessing || !selectedAddress}
                >
                  {isProcessing ? (
                    "Processing..."
                  ) : (
                    <>
                      Place Order
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
