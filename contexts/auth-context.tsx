"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect, useCallback } from "react"

interface User {
  email: string
  role: "admin"
  loginTime: number
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

type AuthAction =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS"; payload: User }
  | { type: "LOGIN_FAILURE" }
  | { type: "LOGOUT" }
  | { type: "LOAD_USER"; payload: User | null }
  | { type: "SESSION_EXPIRED" }

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "LOGIN_START":
      return { ...state, isLoading: true }

    case "LOGIN_SUCCESS":
      return {
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
      }

    case "LOGIN_FAILURE":
      return {
        user: null,
        isAuthenticated: false,
        isLoading: false,
      }

    case "LOGOUT":
    case "SESSION_EXPIRED":
      return {
        user: null,
        isAuthenticated: false,
        isLoading: false,
      }

    case "LOAD_USER":
      return {
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
      }

    default:
      return state
  }
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  refreshSession: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const ADMIN_CREDENTIALS = {
  email: "abdelkab22@gmail.com",
  password: "VLDV5agnmk",
}

const SESSION_TIMEOUT = 24 * 60 * 60 * 1000 // 24 hours in milliseconds
const ACTIVITY_TIMEOUT = 2 * 60 * 60 * 1000 // 2 hours of inactivity
const STORAGE_KEY = "ticktile-auth-user"
const LAST_ACTIVITY_KEY = "ticktile-last-activity"

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    isLoading: true,
  })

  const isSessionValid = useCallback((user: User): boolean => {
    const now = Date.now()
    const lastActivity = localStorage.getItem(LAST_ACTIVITY_KEY)

    // Check if session has expired (24 hours since login)
    if (now - user.loginTime > SESSION_TIMEOUT) {
      return false
    }

    // Check if user has been inactive for too long (2 hours)
    if (lastActivity && now - Number.parseInt(lastActivity) > ACTIVITY_TIMEOUT) {
      return false
    }

    return true
  }, [])

  const updateLastActivity = useCallback(() => {
    localStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString())
  }, [])

  const refreshSession = useCallback(() => {
    if (state.user && isSessionValid(state.user)) {
      updateLastActivity()
    } else if (state.user) {
      // Session expired, logout user
      dispatch({ type: "SESSION_EXPIRED" })
      localStorage.removeItem(STORAGE_KEY)
      localStorage.removeItem(LAST_ACTIVITY_KEY)
    }
  }, [state.user, isSessionValid, updateLastActivity])

  useEffect(() => {
    const savedUser = localStorage.getItem(STORAGE_KEY)
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser)

        // Validate session before loading user
        if (isSessionValid(user)) {
          updateLastActivity()
          dispatch({ type: "LOAD_USER", payload: user })
        } else {
          // Session expired, clean up
          localStorage.removeItem(STORAGE_KEY)
          localStorage.removeItem(LAST_ACTIVITY_KEY)
          dispatch({ type: "LOAD_USER", payload: null })
        }
      } catch (error) {
        console.error("Error loading user from localStorage:", error)
        localStorage.removeItem(STORAGE_KEY)
        localStorage.removeItem(LAST_ACTIVITY_KEY)
        dispatch({ type: "LOAD_USER", payload: null })
      }
    } else {
      dispatch({ type: "LOAD_USER", payload: null })
    }
  }, [isSessionValid, updateLastActivity])

  useEffect(() => {
    if (!state.isAuthenticated) return

    const handleActivity = () => {
      refreshSession()
    }

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        refreshSession()
      }
    }

    // Track user activity
    const events = ["mousedown", "mousemove", "keypress", "scroll", "touchstart", "click"]
    events.forEach((event) => {
      document.addEventListener(event, handleActivity, true)
    })

    // Check session when tab becomes visible
    document.addEventListener("visibilitychange", handleVisibilityChange)

    // Periodic session check every 5 minutes
    const sessionCheckInterval = setInterval(refreshSession, 5 * 60 * 1000)

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity, true)
      })
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      clearInterval(sessionCheckInterval)
    }
  }, [state.isAuthenticated, refreshSession])

  const login = async (email: string, password: string): Promise<boolean> => {
    console.log("[v0] Admin login attempt:", { email, passwordLength: password.length })
    dispatch({ type: "LOGIN_START" })

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("[v0] Checking credentials against:", ADMIN_CREDENTIALS.email)

    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const user: User = {
        email: ADMIN_CREDENTIALS.email,
        role: "admin",
        loginTime: Date.now(), // Added login timestamp
      }

      console.log("[v0] Admin login successful, saving user:", user)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      updateLastActivity() // Set initial activity timestamp
      dispatch({ type: "LOGIN_SUCCESS", payload: user })
      return true
    } else {
      console.log("[v0] Admin login failed - invalid credentials")
      dispatch({ type: "LOGIN_FAILURE" })
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(LAST_ACTIVITY_KEY) // Clean up activity tracking
    dispatch({ type: "LOGOUT" })
  }

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
