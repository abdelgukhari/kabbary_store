"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"

interface Customer {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  address?: string
  registrationDate: number
}

interface CustomerAuthState {
  customer: Customer | null
  isAuthenticated: boolean
  isLoading: boolean
}

type CustomerAuthAction =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS"; payload: Customer }
  | { type: "LOGIN_FAILURE" }
  | { type: "SIGNUP_START" }
  | { type: "SIGNUP_SUCCESS"; payload: Customer }
  | { type: "SIGNUP_FAILURE" }
  | { type: "LOGOUT" }
  | { type: "LOAD_CUSTOMER"; payload: Customer | null }
  | { type: "UPDATE_PROFILE"; payload: Customer }

const customerAuthReducer = (state: CustomerAuthState, action: CustomerAuthAction): CustomerAuthState => {
  switch (action.type) {
    case "LOGIN_START":
    case "SIGNUP_START":
      return { ...state, isLoading: true }

    case "LOGIN_SUCCESS":
    case "SIGNUP_SUCCESS":
      return {
        customer: action.payload,
        isAuthenticated: true,
        isLoading: false,
      }

    case "LOGIN_FAILURE":
    case "SIGNUP_FAILURE":
      return {
        customer: null,
        isAuthenticated: false,
        isLoading: false,
      }

    case "LOGOUT":
      return {
        customer: null,
        isAuthenticated: false,
        isLoading: false,
      }

    case "LOAD_CUSTOMER":
      return {
        customer: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
      }

    case "UPDATE_PROFILE":
      return {
        ...state,
        customer: action.payload,
      }

    default:
      return state
  }
}

interface CustomerAuthContextType extends CustomerAuthState {
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, password: string, firstName: string, lastName: string) => Promise<boolean>
  logout: () => void
  updateProfile: (updates: Partial<Customer>) => Promise<boolean>
}

const CustomerAuthContext = createContext<CustomerAuthContextType | undefined>(undefined)

const CUSTOMER_STORAGE_KEY = "ticktile-customer"

// Mock customer database - in production this would be handled by your backend
const mockCustomers: Record<string, { customer: Customer; password: string }> = {}

export const CustomerAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(customerAuthReducer, {
    customer: null,
    isAuthenticated: false,
    isLoading: true,
  })

  useEffect(() => {
    const savedCustomer = localStorage.getItem(CUSTOMER_STORAGE_KEY)
    if (savedCustomer) {
      try {
        const customer = JSON.parse(savedCustomer)
        dispatch({ type: "LOAD_CUSTOMER", payload: customer })
      } catch (error) {
        console.error("Error loading customer from localStorage:", error)
        localStorage.removeItem(CUSTOMER_STORAGE_KEY)
        dispatch({ type: "LOAD_CUSTOMER", payload: null })
      }
    } else {
      dispatch({ type: "LOAD_CUSTOMER", payload: null })
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: "LOGIN_START" })

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check mock database
    const customerData = mockCustomers[email]
    if (customerData && customerData.password === password) {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customerData.customer))
      dispatch({ type: "LOGIN_SUCCESS", payload: customerData.customer })
      return true
    } else {
      dispatch({ type: "LOGIN_FAILURE" })
      return false
    }
  }

  const signup = async (email: string, password: string, firstName: string, lastName: string): Promise<boolean> => {
    dispatch({ type: "SIGNUP_START" })

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check if customer already exists
    if (mockCustomers[email]) {
      dispatch({ type: "SIGNUP_FAILURE" })
      return false
    }

    // Create new customer
    const newCustomer: Customer = {
      id: `customer_${Date.now()}`,
      email,
      firstName,
      lastName,
      registrationDate: Date.now(),
    }

    // Store in mock database
    mockCustomers[email] = {
      customer: newCustomer,
      password,
    }

    localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(newCustomer))
    dispatch({ type: "SIGNUP_SUCCESS", payload: newCustomer })
    return true
  }

  const logout = () => {
    localStorage.removeItem(CUSTOMER_STORAGE_KEY)
    dispatch({ type: "LOGOUT" })
  }

  const updateProfile = async (updates: Partial<Customer>): Promise<boolean> => {
    if (!state.customer) return false

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const updatedCustomer = { ...state.customer, ...updates }

    // Update mock database
    const customerData = mockCustomers[state.customer.email]
    if (customerData) {
      mockCustomers[state.customer.email].customer = updatedCustomer
    }

    localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(updatedCustomer))
    dispatch({ type: "UPDATE_PROFILE", payload: updatedCustomer })
    return true
  }

  return (
    <CustomerAuthContext.Provider
      value={{
        ...state,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  )
}

export const useCustomerAuth = () => {
  const context = useContext(CustomerAuthContext)
  if (context === undefined) {
    throw new Error("useCustomerAuth must be used within a CustomerAuthProvider")
  }
  return context
}
