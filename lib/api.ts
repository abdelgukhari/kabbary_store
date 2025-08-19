const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

export interface Product {
  id: number
  name: string
  brand: string
  price: string
  category_name: string
  primary_image: string | null
  is_in_stock: boolean
  slug: string
  description?: string
  specifications?: any
  stock_quantity?: number
}

export interface Order {
  id: number
  order_number: string
  customer_name: string
  customer_phone: string
  customer_email: string
  customer_address: string
  status: string
  total_amount: string
  items: OrderItem[]
  created_at: string
}

export interface OrderItem {
  id: number
  product: Product
  quantity: number
  price: string
}

export interface Category {
  id: number
  name: string
  description: string
  product_count: number
  created_at: string
}

export interface Brand {
  id: number
  name: string
  description: string
  country: string
  founded_year?: number
  product_count: number
  created_at: string
}

export interface Customer {
  id: number
  name: string
  email: string
  phone: string
  address: string
  city: string
  created_at: string
  total_orders: number
  total_spent: number
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Rolex Submariner",
    brand: "Rolex",
    price: "8500.00",
    category_name: "Luxury",
    primary_image: "/luxury-rolex-submariner.png",
    is_in_stock: true,
    slug: "rolex-submariner",
    description:
      "The Rolex Submariner is a legendary diving watch with exceptional water resistance and timeless design.",
    specifications: {
      "Case Material": "Stainless Steel",
      Movement: "Automatic",
      "Water Resistance": "300m",
      "Case Size": "40mm",
    },
    stock_quantity: 5,
  },
  {
    id: 2,
    name: "Omega Speedmaster",
    brand: "Omega",
    price: "6200.00",
    category_name: "Sport",
    primary_image: "/placeholder-qncjb.png",
    is_in_stock: true,
    slug: "omega-speedmaster",
    description: "The legendary Omega Speedmaster, worn on the moon and trusted by astronauts.",
    specifications: {
      "Case Material": "Stainless Steel",
      Movement: "Manual",
      "Water Resistance": "50m",
      "Case Size": "42mm",
    },
    stock_quantity: 3,
  },
  {
    id: 3,
    name: "TAG Heuer Carrera",
    brand: "TAG Heuer",
    price: "3800.00",
    category_name: "Sport",
    primary_image: "/tag-heuer-carrera-chronograph.png",
    is_in_stock: true,
    slug: "tag-heuer-carrera",
    description: "Racing-inspired chronograph with precision timing and sporty elegance.",
    specifications: {
      "Case Material": "Steel",
      Movement: "Automatic",
      "Water Resistance": "100m",
      "Case Size": "41mm",
    },
    stock_quantity: 7,
  },
]

const mockCategories: Category[] = [
  {
    id: 1,
    name: "Luxury",
    description: "Premium luxury timepieces",
    product_count: 5,
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    name: "Sport",
    description: "Athletic and racing watches",
    product_count: 8,
    created_at: "2024-01-02T00:00:00Z",
  },
  { id: 3, name: "Dress", description: "Elegant formal watches", product_count: 3, created_at: "2024-01-03T00:00:00Z" },
  {
    id: 4,
    name: "Diving",
    description: "Professional diving watches",
    product_count: 2,
    created_at: "2024-01-04T00:00:00Z",
  },
]

const mockBrands: Brand[] = [
  {
    id: 1,
    name: "Rolex",
    description: "Swiss luxury watch manufacturer",
    country: "Switzerland",
    founded_year: 1905,
    product_count: 12,
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    name: "Omega",
    description: "Swiss luxury watchmaker",
    country: "Switzerland",
    founded_year: 1848,
    product_count: 8,
    created_at: "2024-01-02T00:00:00Z",
  },
  {
    id: 3,
    name: "TAG Heuer",
    description: "Swiss luxury watchmaker",
    country: "Switzerland",
    founded_year: 1860,
    product_count: 6,
    created_at: "2024-01-03T00:00:00Z",
  },
  {
    id: 4,
    name: "Seiko",
    description: "Japanese watch manufacturer",
    country: "Japan",
    founded_year: 1881,
    product_count: 15,
    created_at: "2024-01-04T00:00:00Z",
  },
]

const mockCustomers = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+201029699335",
    address: "123 Main Street",
    city: "New York",
    created_at: "2024-01-15T10:30:00Z",
    total_orders: 3,
    total_spent: 12500,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+201029699336",
    address: "456 Oak Avenue",
    city: "Los Angeles",
    created_at: "2024-01-20T14:15:00Z",
    total_orders: 1,
    total_spent: 4800,
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael.brown@email.com",
    phone: "+201029699337",
    address: "789 Pine Road",
    city: "Chicago",
    created_at: "2024-02-01T09:45:00Z",
    total_orders: 2,
    total_spent: 8900,
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.davis@email.com",
    phone: "+201029699338",
    address: "321 Elm Street",
    city: "Houston",
    created_at: "2024-02-10T16:20:00Z",
    total_orders: 1,
    total_spent: 3200,
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david.wilson@email.com",
    phone: "+201029699339",
    address: "654 Maple Drive",
    city: "Phoenix",
    created_at: "2024-02-15T11:30:00Z",
    total_orders: 4,
    total_spent: 15600,
  },
]

const STORAGE_KEYS = {
  PRODUCTS: "kabbary_products",
  CATEGORIES: "kabbary_categories",
  BRANDS: "kabbary_brands",
  INITIALIZED: "kabbary_initialized",
}

const initializeData = () => {
  if (typeof window === "undefined") return

  try {
    const isInitialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED)
    if (!isInitialized) {
      // Initialize with starter data only once
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(mockProducts))
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(mockCategories))
      localStorage.setItem(STORAGE_KEYS.BRANDS, JSON.stringify(mockBrands))
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true")
    }
  } catch (error) {
    console.error("Failed to initialize data:", error)
  }
}

const getStoredProducts = (): Product[] => {
  if (typeof window === "undefined") return []
  initializeData()
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const getStoredCategories = (): Category[] => {
  if (typeof window === "undefined") return []
  initializeData()
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.CATEGORIES)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const getStoredBrands = (): Brand[] => {
  if (typeof window === "undefined") return []
  initializeData()
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.BRANDS)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const storeProducts = (products: Product[]) => {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products))
  } catch (error) {
    console.error("Failed to store products:", error)
  }
}

const storeCategories = (categories: Category[]) => {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories))
  } catch (error) {
    console.error("Failed to store categories:", error)
  }
}

const storeBrands = (brands: Brand[]) => {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_KEYS.BRANDS, JSON.stringify(brands))
  } catch (error) {
    console.error("Failed to store brands:", error)
  }
}

export const api = {
  // Products
  getProducts: async (params?: { category?: string; brand?: string; featured?: boolean }) => {
    try {
      const searchParams = new URLSearchParams()
      if (params?.category) searchParams.append("category", params.category)
      if (params?.brand) searchParams.append("brand", params.brand)
      if (params?.featured) searchParams.append("featured", "true")

      const response = await fetch(`${API_BASE_URL}/products/?${searchParams}`)
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, using localStorage data")
      let allProducts = getStoredProducts()

      // Filter based on params
      if (params?.category) {
        allProducts = allProducts.filter((p) => p.category_name.toLowerCase() === params.category?.toLowerCase())
      }
      if (params?.brand) {
        allProducts = allProducts.filter((p) => p.brand.toLowerCase() === params.brand?.toLowerCase())
      }
      if (params?.featured) {
        allProducts = allProducts.slice(0, 3) // Return first 3 as featured
      }
      return { results: allProducts }
    }
  },

  getProduct: async (slug: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${slug}/`)
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, using localStorage data")
      const products = getStoredProducts()
      const product = products.find((p) => p.slug === slug)
      if (!product) throw new Error("Product not found")
      return product
    }
  },

  createProduct: async (productData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      })
      if (!response.ok) throw new Error("API not available")
      const result = await response.json()
      return { success: true, data: result }
    } catch (error) {
      console.log("[v0] API unavailable, creating product in localStorage")
      const products = getStoredProducts()
      const newProduct = {
        id: Math.max(...products.map((p) => p.id), 0) + 1,
        slug: productData.name.toLowerCase().replace(/\s+/g, "-"),
        is_in_stock: productData.stock_quantity > 0,
        ...productData,
        created_at: new Date().toISOString(),
      }
      const updatedProducts = [...products, newProduct]
      storeProducts(updatedProducts)
      return { success: true, data: newProduct }
    }
  },

  deleteProduct: async (productId: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${productId}/`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      })
      if (!response.ok) throw new Error("API not available")
      return true
    } catch (error) {
      console.log("[v0] API unavailable, deleting from localStorage")
      const products = getStoredProducts()
      const updatedProducts = products.filter((p) => p.id !== productId)
      storeProducts(updatedProducts)
      return true
    }
  },

  // Orders
  createOrder: async (orderData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      })
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, simulating order creation")
      // Simulate successful order creation
      return {
        id: Math.floor(Math.random() * 1000),
        order_number: `ORD-${Date.now()}`,
        ...orderData,
        status: "pending",
        created_at: new Date().toISOString(),
      }
    }
  },

  getOrders: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/`)
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, using mock data")
      return { results: [] }
    }
  },

  getOrder: async (orderNumber: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/${orderNumber}/`)
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, using mock data")
      return null
    }
  },

  updateOrderStatus: async (orderNumber: string, status: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/${orderNumber}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      })
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, simulating status update")
      return { order_number: orderNumber, status }
    }
  },

  // Categories
  getCategories: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/categories/`)
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, using localStorage data")
      return { results: getStoredCategories() }
    }
  },

  createCategory: async (categoryData: { name: string; description: string }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/categories/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(categoryData),
      })
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, creating category in localStorage")
      const categories = getStoredCategories()
      const newCategory = {
        id: Math.max(...categories.map((c) => c.id), 0) + 1,
        ...categoryData,
        product_count: 0,
        created_at: new Date().toISOString(),
      }
      const updatedCategories = [...categories, newCategory]
      storeCategories(updatedCategories)
      return newCategory
    }
  },

  updateCategory: async (categoryId: number, categoryData: { name: string; description: string }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/categories/${categoryId}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(categoryData),
      })
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, updating category in localStorage")
      const categories = getStoredCategories()
      const updatedCategories = categories.map((category) =>
        category.id === categoryId ? { ...category, ...categoryData } : category,
      )
      storeCategories(updatedCategories)
      return {
        id: categoryId,
        ...categoryData,
        product_count: categories.find((c) => c.id === categoryId)?.product_count || 0,
        created_at: categories.find((c) => c.id === categoryId)?.created_at || new Date().toISOString(),
      }
    }
  },

  deleteCategory: async (categoryId: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/categories/${categoryId}/`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      })
      if (!response.ok) throw new Error("API not available")
      return true
    } catch (error) {
      console.log("[v0] API unavailable, deleting from localStorage")
      const categories = getStoredCategories()
      const updatedCategories = categories.filter((c) => c.id !== categoryId)
      storeCategories(updatedCategories)
      return true
    }
  },

  // Brands
  getBrands: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/brands/`)
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, using localStorage data")
      return { results: getStoredBrands() }
    }
  },

  createBrand: async (brandData: { name: string; description: string; country: string; founded_year?: number }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/brands/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(brandData),
      })
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, creating brand in localStorage")
      const brands = getStoredBrands()
      const newBrand = {
        id: Math.max(...brands.map((b) => b.id), 0) + 1,
        ...brandData,
        product_count: 0,
        created_at: new Date().toISOString(),
      }
      const updatedBrands = [...brands, newBrand]
      storeBrands(updatedBrands)
      return newBrand
    }
  },

  updateBrand: async (
    brandId: number,
    brandData: { name: string; description: string; country: string; founded_year?: number },
  ) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/brands/${brandId}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(brandData),
      })
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, updating brand in localStorage")
      const brands = getStoredBrands()
      const updatedBrands = brands.map((brand) => (brand.id === brandId ? { ...brand, ...brandData } : brand))
      storeBrands(updatedBrands)
      return {
        id: brandId,
        ...brandData,
        product_count: brands.find((b) => b.id === brandId)?.product_count || 0,
        created_at: brands.find((b) => b.id === brandId)?.created_at || new Date().toISOString(),
      }
    }
  },

  deleteBrand: async (brandId: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/brands/${brandId}/`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      })
      if (!response.ok) throw new Error("API not available")
      return true
    } catch (error) {
      console.log("[v0] API unavailable, deleting from localStorage")
      const brands = getStoredBrands()
      const updatedBrands = brands.filter((b) => b.id !== brandId)
      storeBrands(updatedBrands)
      return true
    }
  },

  // Customers
  getCustomers: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/customers/`)
      if (!response.ok) throw new Error("API not available")
      return await response.json()
    } catch (error) {
      console.log("[v0] API unavailable, using mock data")
      return { results: mockCustomers }
    }
  },
}

export const getProducts = api.getProducts
export const getProduct = api.getProduct
export const createProduct = api.createProduct
export const createOrder = api.createOrder
export const getOrders = api.getOrders
export const getOrder = api.getOrder
export const updateOrderStatus = api.updateOrderStatus
export const getCategories = api.getCategories
export const deleteProduct = api.deleteProduct
export const createCategory = api.createCategory
export const updateCategory = api.updateCategory
export const deleteCategory = api.deleteCategory
export const getBrands = api.getBrands
export const createBrand = api.createBrand
export const updateBrand = api.updateBrand
export const deleteBrand = api.deleteBrand
export const getCustomers = api.getCustomers
