import { createContext, useContext, useEffect, useState } from 'react'
import { authAPI } from '../api/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const cachedUser = localStorage.getItem('user')

    if (!token) {
      setLoading(false)
      return
    }

    // Cache'lenmiş kullanıcıyı hemen göster, arka planda doğrula
    if (cachedUser) {
      try {
        setUser(JSON.parse(cachedUser))
      } catch {
        /* bozuk cache, görmezden gel */
      }
    }

    authAPI
      .me()
      .then((res) => {
        const freshUser = res.data.user ?? res.data
        setUser(freshUser)
        localStorage.setItem('user', JSON.stringify(freshUser))
      })
      .catch(() => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const res = await authAPI.login(email, password)
    const { token, user: loggedInUser } = res.data
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(loggedInUser))
    setUser(loggedInUser)
    return loggedInUser
  }

  const register = async (username, email, password) => {
    await authAPI.register(username, email, password)
    // Kayıt sonrası otomatik giriş yap
    return login(email, password)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth, AuthProvider içinde kullanılmalı')
  return ctx
}
