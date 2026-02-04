"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

// Types
export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  unit: string
  description: string
  inStock: boolean
  nutritionalInfo?: {
    calories?: string
    protein?: string
    carbs?: string
    fat?: string
  }
}

export interface CartItem extends Product {
  quantity: number
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: "user" | "admin"
  addresses: Address[]
}

export interface Address {
  id: string
  label: string
  street: string
  city: string
  state: string
  pincode: string
  isDefault: boolean
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  totalAmount: number
  deliveryFee: number
  discount: number
  status: "pending" | "packed" | "shipped" | "delivered"
  paymentMethod: string
  deliveryAddress: Address
  createdAt: string
  estimatedDelivery: string
}

interface StoreContextType {
  // Auth
  user: User | null
  login: (email: string, password: string) => boolean
  logout: () => void
  register: (userData: Omit<User, "id" | "role" | "addresses">) => boolean
  
  // Cart
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => { subtotal: number; deliveryFee: number; discount: number; total: number }
  
  // Orders
  orders: Order[]
  placeOrder: (paymentMethod: string, addressId: string) => Order | null
  
  // Products (for admin)
  products: Product[]
  addProduct: (product: Omit<Product, "id">) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  
  // Categories
  categories: Category[]
  addCategory: (category: Omit<Category, "id">) => void
  updateCategory: (id: string, category: Partial<Category>) => void
  deleteCategory: (id: string) => void
  
  // Admin
  allUsers: User[]
  allOrders: Order[]
  updateOrderStatus: (orderId: string, status: Order["status"]) => void
  toggleUserBlock: (userId: string) => void
  blockedUsers: string[]
  
  // Banners
  banners: Banner[]
  addBanner: (banner: Omit<Banner, "id">) => void
  updateBanner: (id: string, banner: Partial<Banner>) => void
  deleteBanner: (id: string) => void
}

export interface Category {
  id: string
  name: string
  icon: string
  image: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  image: string
  discount: number
  active: boolean
}

// Dummy Data
const dummyCategories: Category[] = [
  { id: "1", name: "Fruits", icon: "🍎", image: "/placeholder.svg?height=100&width=100" },
  { id: "2", name: "Vegetables", icon: "🥬", image: "/placeholder.svg?height=100&width=100" },
  { id: "3", name: "Dairy", icon: "🥛", image: "/placeholder.svg?height=100&width=100" },
  { id: "4", name: "Snacks", icon: "🍿", image: "/placeholder.svg?height=100&width=100" },
  { id: "5", name: "Grains", icon: "🌾", image: "/placeholder.svg?height=100&width=100" },
  { id: "6", name: "Beverages", icon: "🥤", image: "/placeholder.svg?height=100&width=100" },
]

const dummyProducts: Product[] = [
  {
    id: "1",
    name: "Fresh Red Apples",
    price: 149,
    originalPrice: 199,
    image: "/placeholder.svg?height=200&width=200",
    category: "Fruits",
    rating: 4.5,
    reviews: 128,
    unit: "1 kg",
    description: "Fresh and juicy red apples sourced from Himachal Pradesh. Perfect for snacking or baking.",
    inStock: true,
    nutritionalInfo: { calories: "52 kcal", protein: "0.3g", carbs: "14g", fat: "0.2g" }
  },
  {
    id: "2",
    name: "Organic Bananas",
    price: 49,
    originalPrice: 59,
    image: "/placeholder.svg?height=200&width=200",
    category: "Fruits",
    rating: 4.7,
    reviews: 256,
    unit: "1 dozen",
    description: "Naturally ripened organic bananas. Rich in potassium and perfect for smoothies.",
    inStock: true,
    nutritionalInfo: { calories: "89 kcal", protein: "1.1g", carbs: "23g", fat: "0.3g" }
  },
  {
    id: "3",
    name: "Fresh Spinach",
    price: 35,
    originalPrice: 45,
    image: "/placeholder.svg?height=200&width=200",
    category: "Vegetables",
    rating: 4.3,
    reviews: 89,
    unit: "250g",
    description: "Fresh and tender spinach leaves. High in iron and vitamins.",
    inStock: true,
    nutritionalInfo: { calories: "23 kcal", protein: "2.9g", carbs: "3.6g", fat: "0.4g" }
  },
  {
    id: "4",
    name: "Farm Fresh Tomatoes",
    price: 40,
    originalPrice: 50,
    image: "/placeholder.svg?height=200&width=200",
    category: "Vegetables",
    rating: 4.4,
    reviews: 167,
    unit: "500g",
    description: "Ripe and juicy tomatoes straight from the farm. Perfect for cooking.",
    inStock: true,
    nutritionalInfo: { calories: "18 kcal", protein: "0.9g", carbs: "3.9g", fat: "0.2g" }
  },
  {
    id: "5",
    name: "Amul Full Cream Milk",
    price: 68,
    originalPrice: 72,
    image: "/placeholder.svg?height=200&width=200",
    category: "Dairy",
    rating: 4.8,
    reviews: 432,
    unit: "1 L",
    description: "Pure and fresh full cream milk from Amul. Rich in calcium and protein.",
    inStock: true,
    nutritionalInfo: { calories: "62 kcal", protein: "3.4g", carbs: "5g", fat: "3.3g" }
  },
  {
    id: "6",
    name: "Fresh Paneer",
    price: 120,
    originalPrice: 140,
    image: "/placeholder.svg?height=200&width=200",
    category: "Dairy",
    rating: 4.6,
    reviews: 198,
    unit: "200g",
    description: "Soft and fresh cottage cheese. Perfect for curries and snacks.",
    inStock: true,
    nutritionalInfo: { calories: "265 kcal", protein: "18g", carbs: "1.2g", fat: "21g" }
  },
  {
    id: "7",
    name: "Lays Classic Salted",
    price: 20,
    originalPrice: 25,
    image: "/placeholder.svg?height=200&width=200",
    category: "Snacks",
    rating: 4.5,
    reviews: 567,
    unit: "52g",
    description: "Classic salted potato chips. Crispy and delicious.",
    inStock: true,
    nutritionalInfo: { calories: "152 kcal", protein: "2g", carbs: "15g", fat: "10g" }
  },
  {
    id: "8",
    name: "Basmati Rice Premium",
    price: 299,
    originalPrice: 350,
    image: "/placeholder.svg?height=200&width=200",
    category: "Grains",
    rating: 4.7,
    reviews: 321,
    unit: "5 kg",
    description: "Long grain premium basmati rice. Aromatic and fluffy.",
    inStock: true,
    nutritionalInfo: { calories: "130 kcal", protein: "2.7g", carbs: "28g", fat: "0.3g" }
  },
  {
    id: "9",
    name: "Coca Cola",
    price: 45,
    originalPrice: 50,
    image: "/placeholder.svg?height=200&width=200",
    category: "Beverages",
    rating: 4.4,
    reviews: 789,
    unit: "750ml",
    description: "Refreshing cola drink. Serve chilled for best taste.",
    inStock: true,
    nutritionalInfo: { calories: "140 kcal", protein: "0g", carbs: "39g", fat: "0g" }
  },
  {
    id: "10",
    name: "Fresh Oranges",
    price: 89,
    originalPrice: 110,
    image: "/placeholder.svg?height=200&width=200",
    category: "Fruits",
    rating: 4.6,
    reviews: 234,
    unit: "1 kg",
    description: "Sweet and juicy Nagpur oranges. Rich in Vitamin C.",
    inStock: true,
    nutritionalInfo: { calories: "47 kcal", protein: "0.9g", carbs: "12g", fat: "0.1g" }
  },
  {
    id: "11",
    name: "Onions",
    price: 35,
    originalPrice: 40,
    image: "/placeholder.svg?height=200&width=200",
    category: "Vegetables",
    rating: 4.2,
    reviews: 156,
    unit: "1 kg",
    description: "Fresh onions essential for every kitchen.",
    inStock: true,
    nutritionalInfo: { calories: "40 kcal", protein: "1.1g", carbs: "9g", fat: "0.1g" }
  },
  {
    id: "12",
    name: "Amul Butter",
    price: 56,
    originalPrice: 60,
    image: "/placeholder.svg?height=200&width=200",
    category: "Dairy",
    rating: 4.9,
    reviews: 876,
    unit: "100g",
    description: "Utterly butterly delicious Amul butter. Perfect for toast.",
    inStock: true,
    nutritionalInfo: { calories: "717 kcal", protein: "0.9g", carbs: "0.1g", fat: "81g" }
  },
]

const dummyBanners: Banner[] = [
  { id: "1", title: "Fresh Fruits Sale", subtitle: "Up to 30% off on all fruits", image: "/placeholder.svg?height=400&width=1200", discount: 30, active: true },
  { id: "2", title: "Dairy Delights", subtitle: "Buy 2 Get 1 Free on dairy products", image: "/placeholder.svg?height=400&width=1200", discount: 33, active: true },
  { id: "3", title: "Weekend Special", subtitle: "Flat 20% off on orders above ₹500", image: "/placeholder.svg?height=400&width=1200", discount: 20, active: true },
]

const dummyUsers: User[] = [
  {
    id: "user1",
    name: "John Doe",
    email: "user@anadbazar.com",
    phone: "9876543210",
    role: "user",
    addresses: [
      { id: "addr1", label: "Home", street: "123 Main Street", city: "Mumbai", state: "Maharashtra", pincode: "400001", isDefault: true },
      { id: "addr2", label: "Office", street: "456 Business Park", city: "Mumbai", state: "Maharashtra", pincode: "400051", isDefault: false },
    ]
  },
  {
    id: "admin1",
    name: "Admin User",
    email: "admin@anadbazar.com",
    phone: "9876543211",
    role: "admin",
    addresses: []
  },
  {
    id: "user2",
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "9876543212",
    role: "user",
    addresses: [
      { id: "addr3", label: "Home", street: "789 Park Road", city: "Delhi", state: "Delhi", pincode: "110001", isDefault: true },
    ]
  },
  {
    id: "user3",
    name: "Rahul Kumar",
    email: "rahul@example.com",
    phone: "9876543213",
    role: "user",
    addresses: [
      { id: "addr4", label: "Home", street: "321 Lake View", city: "Bangalore", state: "Karnataka", pincode: "560001", isDefault: true },
    ]
  },
]

const dummyOrders: Order[] = [
  {
    id: "ORD001",
    userId: "user1",
    items: [
      { ...dummyProducts[0], quantity: 2 },
      { ...dummyProducts[4], quantity: 1 },
    ],
    totalAmount: 366,
    deliveryFee: 40,
    discount: 30,
    status: "delivered",
    paymentMethod: "Cash on Delivery",
    deliveryAddress: dummyUsers[0].addresses[0],
    createdAt: "2024-01-15",
    estimatedDelivery: "2024-01-17"
  },
  {
    id: "ORD002",
    userId: "user1",
    items: [
      { ...dummyProducts[7], quantity: 1 },
      { ...dummyProducts[5], quantity: 2 },
    ],
    totalAmount: 539,
    deliveryFee: 0,
    discount: 50,
    status: "shipped",
    paymentMethod: "UPI",
    deliveryAddress: dummyUsers[0].addresses[0],
    createdAt: "2024-01-20",
    estimatedDelivery: "2024-01-22"
  },
  {
    id: "ORD003",
    userId: "user2",
    items: [
      { ...dummyProducts[2], quantity: 3 },
      { ...dummyProducts[3], quantity: 2 },
    ],
    totalAmount: 185,
    deliveryFee: 40,
    discount: 20,
    status: "pending",
    paymentMethod: "Card",
    deliveryAddress: dummyUsers[2].addresses[0],
    createdAt: "2024-01-22",
    estimatedDelivery: "2024-01-24"
  },
  {
    id: "ORD004",
    userId: "user3",
    items: [
      { ...dummyProducts[8], quantity: 4 },
      { ...dummyProducts[6], quantity: 5 },
    ],
    totalAmount: 280,
    deliveryFee: 0,
    discount: 25,
    status: "packed",
    paymentMethod: "Cash on Delivery",
    deliveryAddress: dummyUsers[3].addresses[0],
    createdAt: "2024-01-23",
    estimatedDelivery: "2024-01-25"
  },
]

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [products, setProducts] = useState<Product[]>(dummyProducts)
  const [categories, setCategories] = useState<Category[]>(dummyCategories)
  const [orders, setOrders] = useState<Order[]>(dummyOrders)
  const [banners, setBanners] = useState<Banner[]>(dummyBanners)
  const [allUsers] = useState<User[]>(dummyUsers)
  const [blockedUsers, setBlockedUsers] = useState<string[]>([])

  // Auth
  const login = useCallback((email: string, password: string) => {
    if (email === "user@anadbazar.com" && password === "user123") {
      setUser(dummyUsers[0])
      return true
    }
    if (email === "admin@anadbazar.com" && password === "admin123") {
      setUser(dummyUsers[1])
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setCart([])
  }, [])

  const register = useCallback((userData: Omit<User, "id" | "role" | "addresses">) => {
    // In a real app, this would create a new user
    console.log("Registering user:", userData)
    return true
  }, [])

  // Cart
  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ))
  }, [removeFromCart])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const getCartTotal = useCallback(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const deliveryFee = subtotal > 500 ? 0 : 40
    const discount = subtotal > 1000 ? Math.round(subtotal * 0.1) : 0
    return { subtotal, deliveryFee, discount, total: subtotal + deliveryFee - discount }
  }, [cart])

  // Orders
  const placeOrder = useCallback((paymentMethod: string, addressId: string) => {
    if (!user || cart.length === 0) return null
    
    const address = user.addresses.find(a => a.id === addressId) || user.addresses[0]
    const totals = getCartTotal()
    
    const newOrder: Order = {
      id: `ORD${String(orders.length + 1).padStart(3, "0")}`,
      userId: user.id,
      items: [...cart],
      totalAmount: totals.total,
      deliveryFee: totals.deliveryFee,
      discount: totals.discount,
      status: "pending",
      paymentMethod,
      deliveryAddress: address,
      createdAt: new Date().toISOString().split("T")[0],
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
    }
    
    setOrders(prev => [newOrder, ...prev])
    clearCart()
    return newOrder
  }, [user, cart, orders.length, getCartTotal, clearCart])

  // Products (Admin)
  const addProduct = useCallback((product: Omit<Product, "id">) => {
    const newProduct: Product = { ...product, id: `prod${Date.now()}` }
    setProducts(prev => [...prev, newProduct])
  }, [])

  const updateProduct = useCallback((id: string, product: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...product } : p))
  }, [])

  const deleteProduct = useCallback((id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }, [])

  // Categories (Admin)
  const addCategory = useCallback((category: Omit<Category, "id">) => {
    const newCategory: Category = { ...category, id: `cat${Date.now()}` }
    setCategories(prev => [...prev, newCategory])
  }, [])

  const updateCategory = useCallback((id: string, category: Partial<Category>) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...category } : c))
  }, [])

  const deleteCategory = useCallback((id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id))
  }, [])

  // Admin - Orders
  const updateOrderStatus = useCallback((orderId: string, status: Order["status"]) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o))
  }, [])

  // Admin - Users
  const toggleUserBlock = useCallback((userId: string) => {
    setBlockedUsers(prev => 
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    )
  }, [])

  // Banners (Admin)
  const addBanner = useCallback((banner: Omit<Banner, "id">) => {
    const newBanner: Banner = { ...banner, id: `banner${Date.now()}` }
    setBanners(prev => [...prev, newBanner])
  }, [])

  const updateBanner = useCallback((id: string, banner: Partial<Banner>) => {
    setBanners(prev => prev.map(b => b.id === id ? { ...b, ...banner } : b))
  }, [])

  const deleteBanner = useCallback((id: string) => {
    setBanners(prev => prev.filter(b => b.id !== id))
  }, [])

  return (
    <StoreContext.Provider value={{
      user,
      login,
      logout,
      register,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      orders: orders.filter(o => o.userId === user?.id),
      placeOrder,
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      categories,
      addCategory,
      updateCategory,
      deleteCategory,
      allUsers,
      allOrders: orders,
      updateOrderStatus,
      toggleUserBlock,
      blockedUsers,
      banners,
      addBanner,
      updateBanner,
      deleteBanner,
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider")
  }
  return context
}
