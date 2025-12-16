import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [authView, setAuthView] = useState('login') // 'login', 'register', 'logout'

  // Check for existing auth session on mount
  useEffect(() => {
    const checkAuthStatus = () => {
      try {
        const token = localStorage.getItem('authToken')
        const userData = localStorage.getItem('userData')
        
        if (token && userData) {
          const parsedUserData = JSON.parse(userData)
          setUser(parsedUserData)
          setIsAuthenticated(true)
        }
      } catch (error) {
        console.error('Error checking auth status:', error)
        // Clear any corrupted data
        localStorage.removeItem('authToken')
        localStorage.removeItem('userData')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuthStatus()
  }, [])

  // Login function
  const login = (userData) => {
    try {
      // In a real app, you'd get a token from your API
      const token = `mock-token-${Date.now()}`
      
      // Store auth data
      localStorage.setItem('authToken', token)
      localStorage.setItem('userData', JSON.stringify(userData))
      
      // Update state
      setUser(userData)
      setIsAuthenticated(true)
      setAuthView('login')
      
      return { success: true }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: 'Login failed' }
    }
  }

  // Register function
  const register = (userData) => {
    try {
      // In a real app, you'd send userData to your API and get a token
      const token = `mock-token-${Date.now()}`
      
      // Store auth data
      localStorage.setItem('authToken', token)
      localStorage.setItem('userData', JSON.stringify(userData))
      
      // Update state
      setUser(userData)
      setIsAuthenticated(true)
      setAuthView('register')
      
      return { success: true }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, error: 'Registration failed' }
    }
  }

  // Logout function
  const logout = () => {
    try {
      // Clear auth data
      localStorage.removeItem('authToken')
      localStorage.removeItem('userData')
      
      // Update state
      setUser(null)
      setIsAuthenticated(false)
      setAuthView('logout')
      
      return { success: true }
    } catch (error) {
      console.error('Logout error:', error)
      return { success: false, error: 'Logout failed' }
    }
  }

  // Show login modal
  const showLogin = () => {
    setAuthView('login')
  }

  // Show register modal
  const showRegister = () => {
    setAuthView('register')
  }

  // Show logout modal
  const showLogout = () => {
    setAuthView('logout')
  }

  // Hide auth modals
  const hideAuth = () => {
    if (!isAuthenticated) {
      setAuthView('login')
    } else {
      setAuthView(null)
    }
  }

  // Update user data
  const updateUser = (newUserData) => {
    try {
      const updatedUser = { ...user, ...newUserData }
      localStorage.setItem('userData', JSON.stringify(updatedUser))
      setUser(updatedUser)
      return { success: true }
    } catch (error) {
      console.error('Update user error:', error)
      return { success: false, error: 'Failed to update user' }
    }
  }

  // Check if user has specific role/permission
  const hasPermission = (permission) => {
    if (!user) return false
    
    // Simple role-based permissions
    const permissions = {
      admin: ['read', 'write', 'delete', 'manage_users'],
      user: ['read', 'write'],
      guest: ['read']
    }
    
    const userRole = user.role || 'guest'
    return permissions[userRole]?.includes(permission) || false
  }

  // Refresh auth token (in a real app, you'd call your API)
  const refreshToken = async () => {
    try {
      // Simulate token refresh
      const newToken = `refreshed-token-${Date.now()}`
      localStorage.setItem('authToken', newToken)
      return { success: true }
    } catch (error) {
      console.error('Token refresh error:', error)
      // If refresh fails, logout user
      logout()
      return { success: false, error: 'Token refresh failed' }
    }
  }

  const value = {
    // State
    user,
    isAuthenticated,
    isLoading,
    authView,
    
    // Actions
    login,
    register,
    logout,
    showLogin,
    showRegister,
    showLogout,
    hideAuth,
    updateUser,
    
    // Utilities
    hasPermission,
    refreshToken,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
