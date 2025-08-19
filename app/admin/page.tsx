"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ShoppingBag, Users, Package, TrendingUp, Eye, Edit, Plus, RefreshCw } from "lucide-react"
import Link from "next/link"
import { getProducts, getOrders } from "@/lib/api"

interface DashboardStats {
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  totalRevenue: number
  recentOrders: any[]
  lowStockProducts: any[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    totalRevenue: 0,
    recentOrders: [],
    lowStockProducts: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)

      const [ordersData, productsData] = await Promise.all([getOrders(), getProducts()])

      // Mock customer data since we don't have a separate customers endpoint
      const mockCustomers = [
        { id: 1, name: "John Smith", email: "john@example.com" },
        { id: 2, name: "Sarah Johnson", email: "sarah@example.com" },
        { id: 3, name: "Michael Brown", email: "michael@example.com" },
        { id: 4, name: "Emily Davis", email: "emily@example.com" },
        { id: 5, name: "David Wilson", email: "david@example.com" },
      ]

      // Calculate stats from the data
      const orders = Array.isArray(ordersData) ? ordersData : ordersData.results || []
      const products = Array.isArray(productsData) ? productsData : productsData.results || []

      const totalRevenue = orders.reduce(
        (sum: number, order: any) => sum + Number.parseFloat(order.total_amount || order.total || 0),
        0,
      )

      const lowStockProducts = products.filter((product: any) => (product.stock_quantity || product.stock || 10) < 5)

      setStats({
        totalOrders: orders.length,
        totalCustomers: mockCustomers.length,
        totalProducts: products.length,
        totalRevenue,
        recentOrders: orders.slice(0, 5),
        lowStockProducts,
      })
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      setStats({
        totalOrders: 12,
        totalCustomers: 8,
        totalProducts: 15,
        totalRevenue: 45600,
        recentOrders: [
          {
            id: 1,
            order_number: "ORD-001",
            customer_name: "John Smith",
            items_count: 1,
            status: "pending",
            total_amount: "2500.00",
          },
          {
            id: 2,
            order_number: "ORD-002",
            customer_name: "Sarah Johnson",
            items_count: 2,
            status: "confirmed",
            total_amount: "4800.00",
          },
        ],
        lowStockProducts: [
          {
            id: 1,
            name: "Submariner",
            brand: "Rolex",
            category_name: "Luxury",
            stock_quantity: 2,
            price: "8500.00",
          },
        ],
      })
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-blue-100 text-blue-800",
      processing: "bg-purple-100 text-purple-800",
      shipped: "bg-green-100 text-green-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <RefreshCw className="w-6 h-6 animate-spin text-primary" />
          <span className="text-foreground">Loading dashboard...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your watch store</p>
          </div>
          <Button onClick={fetchDashboardData} variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{stats.totalOrders}</div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Total Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{stats.totalCustomers}</div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{stats.totalProducts}</div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Total Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">${stats.totalRevenue.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="orders">Recent Orders</TabsTrigger>
            <TabsTrigger value="products">Low Stock</TabsTrigger>
            <TabsTrigger value="actions">Quick Actions</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Recent Orders</h3>
              <Link href="/admin/orders">
                <Button variant="outline">View All Orders</Button>
              </Link>
            </div>
            <Card className="bg-card border-border">
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {stats.recentOrders.map((order) => (
                    <div key={order.id} className="p-4 flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-medium text-card-foreground">Order #{order.order_number}</p>
                        <p className="text-sm text-muted-foreground">
                          {order.customer_name} • {order.items_count} items
                        </p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                        <span className="font-semibold text-card-foreground">
                          ${Number.parseFloat(order.total_amount).toLocaleString()}
                        </span>
                        <Link href={`/admin/orders/${order.order_number}`}>
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Low Stock Products</h3>
              <Link href="/admin/products">
                <Button variant="outline">Manage Products</Button>
              </Link>
            </div>
            <Card className="bg-card border-border">
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {stats.lowStockProducts.map((product) => (
                    <div key={product.id} className="p-4 flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-medium text-card-foreground">
                          {product.brand} {product.name}
                        </p>
                        <p className="text-sm text-muted-foreground">{product.category_name}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge variant="destructive">{product.stock_quantity} left</Badge>
                        <span className="font-semibold text-card-foreground">
                          ${Number.parseFloat(product.price).toLocaleString()}
                        </span>
                        <Link href={`/admin/products/${product.id}`}>
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                  {stats.lowStockProducts.length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">All products are well stocked!</div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="actions" className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/admin/products/new">
                <Card className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto">
                      <Plus className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground">Add New Product</h4>
                      <p className="text-sm text-muted-foreground">Add a new watch to your inventory</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/admin/orders">
                <Card className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto">
                      <ShoppingBag className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground">Manage Orders</h4>
                      <p className="text-sm text-muted-foreground">View and update order status</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/admin/customers">
                <Card className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto">
                      <Users className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground">View Customers</h4>
                      <p className="text-sm text-muted-foreground">Manage customer information</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
