"use client"

import { useState } from "react"
import { useStore } from "@/lib/store-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Search,
  MoreHorizontal,
  Users,
  ShieldCheck,
  UserX,
  Mail,
  Phone,
} from "lucide-react"
import { toast } from "sonner"

// Mock users data for admin panel
const mockUsers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "+91 9876543210",
    role: "customer" as const,
    status: "active" as const,
    ordersCount: 12,
    totalSpent: 4580,
    joinedAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+91 9876543211",
    role: "customer" as const,
    status: "active" as const,
    ordersCount: 8,
    totalSpent: 2340,
    joinedAt: "2024-02-20",
  },
  {
    id: "3",
    name: "Admin User",
    email: "admin@anadbazar.com",
    phone: "+91 9876543212",
    role: "admin" as const,
    status: "active" as const,
    ordersCount: 0,
    totalSpent: 0,
    joinedAt: "2024-01-01",
  },
  {
    id: "4",
    name: "Bob Wilson",
    email: "bob@example.com",
    phone: "+91 9876543213",
    role: "customer" as const,
    status: "blocked" as const,
    ordersCount: 3,
    totalSpent: 890,
    joinedAt: "2024-03-10",
  },
  {
    id: "5",
    name: "Alice Brown",
    email: "alice@example.com",
    phone: "+91 9876543214",
    role: "customer" as const,
    status: "active" as const,
    ordersCount: 25,
    totalSpent: 12500,
    joinedAt: "2023-12-05",
  },
]

type User = (typeof mockUsers)[0]

export default function AdminUsersPage() {
  const { user: currentUser } = useStore()
  const [users, setUsers] = useState(mockUsers)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [dialogAction, setDialogAction] = useState<"block" | "unblock" | "delete" | null>(null)

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery)
  )

  const handleToggleBlock = (user: User) => {
    setUsers(
      users.map((u) =>
        u.id === user.id
          ? { ...u, status: u.status === "active" ? ("blocked" as const) : ("active" as const) }
          : u
      )
    )
    toast.success(
      user.status === "active"
        ? `${user.name} has been blocked`
        : `${user.name} has been unblocked`
    )
    setSelectedUser(null)
    setDialogAction(null)
  }

  const handleDeleteUser = (user: User) => {
    setUsers(users.filter((u) => u.id !== user.id))
    toast.success(`${user.name} has been deleted`)
    setSelectedUser(null)
    setDialogAction(null)
  }

  const getStatusBadge = (status: User["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-primary/10 text-primary border-0">Active</Badge>
      case "blocked":
        return <Badge variant="destructive">Blocked</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getRoleBadge = (role: User["role"]) => {
    switch (role) {
      case "admin":
        return (
          <Badge className="bg-accent text-accent-foreground">
            <ShieldCheck className="mr-1 h-3 w-3" />
            Admin
          </Badge>
        )
      case "customer":
        return <Badge variant="outline">Customer</Badge>
      default:
        return <Badge variant="secondary">{role}</Badge>
    }
  }

  const activeUsers = users.filter((u) => u.status === "active").length
  const totalCustomers = users.filter((u) => u.role === "customer").length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Users</h1>
        <p className="text-muted-foreground">Manage customer accounts and access</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{users.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Active Users</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{activeUsers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalCustomers}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>View and manage user accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Orders</TableHead>
                <TableHead>Total Spent</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Joined {new Date(user.joinedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm text-foreground">
                        <Mail className="h-3 w-3 text-muted-foreground" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        {user.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getRoleBadge(user.role)}</TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell className="text-foreground">{user.ordersCount}</TableCell>
                  <TableCell className="text-foreground">Rs. {user.totalSpent.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedUser(user)
                            setDialogAction(user.status === "active" ? "block" : "unblock")
                          }}
                          disabled={user.role === "admin"}
                        >
                          <UserX className="mr-2 h-4 w-4" />
                          {user.status === "active" ? "Block User" : "Unblock User"}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedUser(user)
                            setDialogAction("delete")
                          }}
                          className="text-destructive"
                          disabled={user.role === "admin" || user.id === currentUser?.id}
                        >
                          <UserX className="mr-2 h-4 w-4" />
                          Delete User
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">No users found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search to find what you&apos;re looking for.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog
        open={selectedUser !== null && dialogAction !== null}
        onOpenChange={() => {
          setSelectedUser(null)
          setDialogAction(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {dialogAction === "block" && "Block User"}
              {dialogAction === "unblock" && "Unblock User"}
              {dialogAction === "delete" && "Delete User"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {dialogAction === "block" &&
                `Are you sure you want to block ${selectedUser?.name}? They will not be able to access their account.`}
              {dialogAction === "unblock" &&
                `Are you sure you want to unblock ${selectedUser?.name}? They will regain access to their account.`}
              {dialogAction === "delete" &&
                `Are you sure you want to delete ${selectedUser?.name}? This action cannot be undone.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (selectedUser) {
                  if (dialogAction === "delete") {
                    handleDeleteUser(selectedUser)
                  } else {
                    handleToggleBlock(selectedUser)
                  }
                }
              }}
              className={
                dialogAction === "delete" || dialogAction === "block"
                  ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  : ""
              }
            >
              {dialogAction === "block" && "Block"}
              {dialogAction === "unblock" && "Unblock"}
              {dialogAction === "delete" && "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
