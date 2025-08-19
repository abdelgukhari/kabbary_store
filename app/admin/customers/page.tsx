"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Users, Mail, Phone, MapPin, Calendar, RefreshCw } from "lucide-react"
import { getCustomers } from "@/lib/api"

interface Customer {
  id: number
  name: string
  email: string
  phone: string
  address: string
  city: string
  created_at: string
  total_orders?: number
  total_spent?: number
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    try {
      setLoading(true)
      const data = await getCustomers()
      const customersList = Array.isArray(data) ? data : data.results || []
      setCustomers(customersList)
    } catch (error) {
      console.error("Error fetching customers:", error)
      // Fallback mock data
      setCustomers([
        {
          id: 1,
          name: "John Smith",
          email: "john.smith@email.com",
          phone: "+1 (555) 123-4567",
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
          phone: "+1 (555) 234-5678",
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
          phone: "+1 (555) 345-6789",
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
          phone: "+1 (555) 456-7890",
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
          phone: "+1 (555) 567-8901",
          address: "654 Maple Drive",
          city: "Phoenix",
          created_at: "2024-02-15T11:30:00Z",
          total_orders: 4,
          total_spent: 15600,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.city.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <RefreshCw className="w-6 h-6 animate-spin text-primary" />
          <span className="text-foreground">Loading customers...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Customer Management</h1>
            <p className="text-muted-foreground">View and manage your customers</p>
          </div>
          <Button onClick={fetchCustomers} variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Total Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{customers.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Total Orders</CardTitle>
              <Badge className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">
                {customers.reduce((sum, customer) => sum + (customer.total_orders || 0), 0)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-card-foreground">Total Revenue</CardTitle>
              <Badge className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">
                ${customers.reduce((sum, customer) => sum + (customer.total_spent || 0), 0).toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="bg-card border-border mb-6">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search customers by name, email, phone, or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customers List */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Customers ({filteredCustomers.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {filteredCustomers.map((customer) => (
                <div key={customer.id} className="p-6 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-primary-foreground font-semibold text-sm">
                            {customer.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-card-foreground">{customer.name}</h3>
                          <p className="text-sm text-muted-foreground">Customer ID: #{customer.id}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          <span className="text-card-foreground">{customer.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          <span className="text-card-foreground">{customer.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="text-card-foreground">{customer.city}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-card-foreground">Joined {formatDate(customer.created_at)}</span>
                        </div>
                      </div>

                      <div className="text-sm text-muted-foreground">
                        <strong>Address:</strong> {customer.address}, {customer.city}
                      </div>
                    </div>

                    <div className="text-right space-y-2 ml-4">
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground">Orders</div>
                        <div className="font-semibold text-card-foreground">{customer.total_orders || 0}</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground">Total Spent</div>
                        <div className="font-semibold text-card-foreground">
                          ${(customer.total_spent || 0).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredCustomers.length === 0 && (
                <div className="p-8 text-center text-muted-foreground">
                  {searchTerm ? "No customers found matching your search." : "No customers found."}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
