"use client"

import { useState } from "react"
import Image from "next/image"
import { Search, Eye, Clock, Box, Truck, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { useStore, type Order } from "@/lib/store-context"
import { toast } from "sonner"

const statusConfig = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700", icon: Clock },
  packed: { label: "Packed", color: "bg-blue-100 text-blue-700", icon: Box },
  shipped: { label: "Shipped", color: "bg-purple-100 text-purple-700", icon: Truck },
  delivered: { label: "Delivered", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
}

const statusOptions = ["pending", "packed", "shipped", "delivered"] as const

export default function OrdersManagement() {
  const { allOrders, updateOrderStatus, allUsers } = useStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const filteredOrders = allOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleStatusUpdate = (orderId: string, newStatus: Order["status"]) => {
    updateOrderStatus(orderId, newStatus)
    toast.success(`Order status updated to ${newStatus}`)
  }

  const getCustomerName = (userId: string) => {
    const user = allUsers.find(u => u.id === userId)
    return user?.name || "Unknown"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground">Manage and track customer orders</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by Order ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {statusConfig[status].label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statusOptions.map((status) => {
          const config = statusConfig[status]
          const count = allOrders.filter(o => o.status === status).length
          return (
            <Card key={status}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${config.color}`}>
                    <config.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{count}</p>
                    <p className="text-sm text-muted-foreground">{config.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const status = statusConfig[order.status]
                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">#{order.id}</TableCell>
                    <TableCell>{getCustomerName(order.userId)}</TableCell>
                    <TableCell>{order.items.length} items</TableCell>
                    <TableCell className="font-semibold">₹{order.totalAmount}</TableCell>
                    <TableCell>
                      <Select
                        value={order.status}
                        onValueChange={(value) => handleStatusUpdate(order.id, value as Order["status"])}
                      >
                        <SelectTrigger className="w-32">
                          <Badge className={status.color}>{status.label}</Badge>
                        </SelectTrigger>
                        <SelectContent>
                          {statusOptions.map((s) => (
                            <SelectItem key={s} value={s}>
                              <Badge className={statusConfig[s].color}>
                                {statusConfig[s].label}
                              </Badge>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{order.createdAt}</TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(order)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Order #{order.id}</DialogTitle>
                          </DialogHeader>
                          
                          <div className="space-y-6 mt-4">
                            {/* Status */}
                            <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                              <div className="flex items-center gap-3">
                                <status.icon className="h-6 w-6 text-primary" />
                                <div>
                                  <p className="font-medium text-foreground">{status.label}</p>
                                  <p className="text-sm text-muted-foreground">
                                    Expected by {order.estimatedDelivery}
                                  </p>
                                </div>
                              </div>
                              <Badge className={status.color}>{status.label}</Badge>
                            </div>

                            {/* Customer Info */}
                            <div>
                              <h4 className="font-medium text-foreground mb-2">Customer</h4>
                              <p className="text-sm text-muted-foreground">
                                {getCustomerName(order.userId)}
                              </p>
                            </div>

                            {/* Delivery Address */}
                            <div>
                              <h4 className="font-medium text-foreground mb-2">Delivery Address</h4>
                              <p className="text-sm text-muted-foreground">
                                {order.deliveryAddress.label}: {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                              </p>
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
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No orders found</p>
        </div>
      )}
    </div>
  )
}
