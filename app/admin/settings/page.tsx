"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Store, Truck, CreditCard, Bell, Shield, Save } from "lucide-react"
import { toast } from "sonner"

export default function AdminSettingsPage() {
  const [storeSettings, setStoreSettings] = useState({
    storeName: "Anad Bazar",
    storeEmail: "contact@anadbazar.com",
    storePhone: "+91 9876543210",
    storeAddress: "123 Market Street, City Center, Mumbai - 400001",
    currency: "INR",
    taxRate: "5",
  })

  const [deliverySettings, setDeliverySettings] = useState({
    freeDeliveryThreshold: "500",
    deliveryCharge: "40",
    minOrderAmount: "100",
    maxDeliveryRadius: "10",
    deliveryTimeSlots: true,
    sameDay: true,
    nextDay: true,
  })

  const [paymentSettings, setPaymentSettings] = useState({
    cod: true,
    upi: true,
    cards: true,
    netBanking: true,
    wallet: false,
  })

  const [notificationSettings, setNotificationSettings] = useState({
    orderConfirmation: true,
    orderShipped: true,
    orderDelivered: true,
    promotionalEmails: false,
    smsNotifications: true,
    lowStockAlert: true,
    lowStockThreshold: "10",
  })

  const handleSaveStore = () => {
    toast.success("Store settings saved successfully")
  }

  const handleSaveDelivery = () => {
    toast.success("Delivery settings saved successfully")
  }

  const handleSavePayment = () => {
    toast.success("Payment settings saved successfully")
  }

  const handleSaveNotifications = () => {
    toast.success("Notification settings saved successfully")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your store configuration</p>
      </div>

      <Tabs defaultValue="store" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="store" className="gap-2">
            <Store className="h-4 w-4" />
            <span className="hidden sm:inline">Store</span>
          </TabsTrigger>
          <TabsTrigger value="delivery" className="gap-2">
            <Truck className="h-4 w-4" />
            <span className="hidden sm:inline">Delivery</span>
          </TabsTrigger>
          <TabsTrigger value="payment" className="gap-2">
            <CreditCard className="h-4 w-4" />
            <span className="hidden sm:inline">Payment</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="store">
          <Card>
            <CardHeader>
              <CardTitle>Store Information</CardTitle>
              <CardDescription>
                Basic information about your store that appears to customers.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input
                    id="storeName"
                    value={storeSettings.storeName}
                    onChange={(e) =>
                      setStoreSettings({ ...storeSettings, storeName: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storeEmail">Store Email</Label>
                  <Input
                    id="storeEmail"
                    type="email"
                    value={storeSettings.storeEmail}
                    onChange={(e) =>
                      setStoreSettings({ ...storeSettings, storeEmail: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storePhone">Phone Number</Label>
                  <Input
                    id="storePhone"
                    value={storeSettings.storePhone}
                    onChange={(e) =>
                      setStoreSettings({ ...storeSettings, storePhone: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select
                    value={storeSettings.currency}
                    onValueChange={(value) =>
                      setStoreSettings({ ...storeSettings, currency: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="INR">Indian Rupee (INR)</SelectItem>
                      <SelectItem value="USD">US Dollar (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="storeAddress">Store Address</Label>
                <Textarea
                  id="storeAddress"
                  value={storeSettings.storeAddress}
                  onChange={(e) =>
                    setStoreSettings({ ...storeSettings, storeAddress: e.target.value })
                  }
                  rows={3}
                />
              </div>
              <div className="space-y-2 max-w-xs">
                <Label htmlFor="taxRate">Tax Rate (%)</Label>
                <Input
                  id="taxRate"
                  type="number"
                  value={storeSettings.taxRate}
                  onChange={(e) =>
                    setStoreSettings({ ...storeSettings, taxRate: e.target.value })
                  }
                />
              </div>
              <Separator />
              <div className="flex justify-end">
                <Button onClick={handleSaveStore}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="delivery">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Settings</CardTitle>
              <CardDescription>
                Configure delivery options and charges for your store.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="freeDelivery">Free Delivery Threshold (Rs.)</Label>
                  <Input
                    id="freeDelivery"
                    type="number"
                    value={deliverySettings.freeDeliveryThreshold}
                    onChange={(e) =>
                      setDeliverySettings({
                        ...deliverySettings,
                        freeDeliveryThreshold: e.target.value,
                      })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Orders above this amount get free delivery
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deliveryCharge">Delivery Charge (Rs.)</Label>
                  <Input
                    id="deliveryCharge"
                    type="number"
                    value={deliverySettings.deliveryCharge}
                    onChange={(e) =>
                      setDeliverySettings({
                        ...deliverySettings,
                        deliveryCharge: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="minOrder">Minimum Order Amount (Rs.)</Label>
                  <Input
                    id="minOrder"
                    type="number"
                    value={deliverySettings.minOrderAmount}
                    onChange={(e) =>
                      setDeliverySettings({
                        ...deliverySettings,
                        minOrderAmount: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxRadius">Max Delivery Radius (km)</Label>
                  <Input
                    id="maxRadius"
                    type="number"
                    value={deliverySettings.maxDeliveryRadius}
                    onChange={(e) =>
                      setDeliverySettings({
                        ...deliverySettings,
                        maxDeliveryRadius: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Delivery Options</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Delivery Time Slots</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow customers to choose delivery time slots
                    </p>
                  </div>
                  <Switch
                    checked={deliverySettings.deliveryTimeSlots}
                    onCheckedChange={(checked) =>
                      setDeliverySettings({ ...deliverySettings, deliveryTimeSlots: checked })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Same Day Delivery</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable same day delivery option
                    </p>
                  </div>
                  <Switch
                    checked={deliverySettings.sameDay}
                    onCheckedChange={(checked) =>
                      setDeliverySettings({ ...deliverySettings, sameDay: checked })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Next Day Delivery</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable next day delivery option
                    </p>
                  </div>
                  <Switch
                    checked={deliverySettings.nextDay}
                    onCheckedChange={(checked) =>
                      setDeliverySettings({ ...deliverySettings, nextDay: checked })
                    }
                  />
                </div>
              </div>

              <Separator />
              <div className="flex justify-end">
                <Button onClick={handleSaveDelivery}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>
                Enable or disable payment options for your customers.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <Label>Cash on Delivery (COD)</Label>
                      <p className="text-sm text-muted-foreground">
                        Accept cash payments on delivery
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={paymentSettings.cod}
                    onCheckedChange={(checked) =>
                      setPaymentSettings({ ...paymentSettings, cod: checked })
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <Label>UPI Payments</Label>
                      <p className="text-sm text-muted-foreground">
                        Accept UPI payments (GPay, PhonePe, etc.)
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={paymentSettings.upi}
                    onCheckedChange={(checked) =>
                      setPaymentSettings({ ...paymentSettings, upi: checked })
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <Label>Debit/Credit Cards</Label>
                      <p className="text-sm text-muted-foreground">
                        Accept card payments (Visa, Mastercard, etc.)
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={paymentSettings.cards}
                    onCheckedChange={(checked) =>
                      setPaymentSettings({ ...paymentSettings, cards: checked })
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <Label>Net Banking</Label>
                      <p className="text-sm text-muted-foreground">
                        Accept payments via net banking
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={paymentSettings.netBanking}
                    onCheckedChange={(checked) =>
                      setPaymentSettings({ ...paymentSettings, netBanking: checked })
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <Label>Digital Wallets</Label>
                      <p className="text-sm text-muted-foreground">
                        Accept wallet payments (Paytm, etc.)
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={paymentSettings.wallet}
                    onCheckedChange={(checked) =>
                      setPaymentSettings({ ...paymentSettings, wallet: checked })
                    }
                  />
                </div>
              </div>

              <Separator />
              <div className="flex justify-end">
                <Button onClick={handleSavePayment}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>
                Configure email, SMS, and alert notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Customer Notifications</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Order Confirmation</Label>
                    <p className="text-sm text-muted-foreground">
                      Send email when order is placed
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.orderConfirmation}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        orderConfirmation: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Order Shipped</Label>
                    <p className="text-sm text-muted-foreground">
                      Send email when order is shipped
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.orderShipped}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        orderShipped: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Order Delivered</Label>
                    <p className="text-sm text-muted-foreground">
                      Send email when order is delivered
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.orderDelivered}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        orderDelivered: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Promotional Emails</Label>
                    <p className="text-sm text-muted-foreground">
                      Send marketing and promotional emails
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.promotionalEmails}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        promotionalEmails: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Send SMS for order updates
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.smsNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        smsNotifications: checked,
                      })
                    }
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Admin Notifications</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Low Stock Alert</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when products are running low
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.lowStockAlert}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        lowStockAlert: checked,
                      })
                    }
                  />
                </div>
                {notificationSettings.lowStockAlert && (
                  <div className="space-y-2 max-w-xs">
                    <Label htmlFor="lowStockThreshold">Low Stock Threshold</Label>
                    <Input
                      id="lowStockThreshold"
                      type="number"
                      value={notificationSettings.lowStockThreshold}
                      onChange={(e) =>
                        setNotificationSettings({
                          ...notificationSettings,
                          lowStockThreshold: e.target.value,
                        })
                      }
                    />
                    <p className="text-xs text-muted-foreground">
                      Alert when stock falls below this number
                    </p>
                  </div>
                )}
              </div>

              <Separator />
              <div className="flex justify-end">
                <Button onClick={handleSaveNotifications}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
