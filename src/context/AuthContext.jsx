import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('isAdmin') === 'true'
  })
  const [user, setUser] = useState(() => {
    return sessionStorage.getItem('adminUser') || null
  })

  const login = useCallback((username, password) => {
    if (username === 'admin' && password === 'admin123') {
      setIsAdmin(true)
      setUser(username)
      sessionStorage.setItem('isAdmin', 'true')
      sessionStorage.setItem('adminUser', username)
      return { success: true }
    }
    return { success: false, error: 'Invalid username or password' }
  }, [])

  const logout = useCallback(() => {
    setIsAdmin(false)
    setUser(null)
    sessionStorage.removeItem('isAdmin')
    sessionStorage.removeItem('adminUser')
  }, [])

  return (
    <AuthContext.Provider value={{ isAdmin, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
