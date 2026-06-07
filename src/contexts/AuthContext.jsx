import { useCallback, useEffect, useMemo, useState } from 'react'
import api, {
  clearSession,
  getApiErrorMessage,
  getStoredToken,
  getStoredUser,
  setStoredToken,
  setStoredUser,
} from '../services/api'
import { AuthContext } from './authContext'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getStoredToken)
  const [user, setUser] = useState(getStoredUser)
  const [isBooting, setIsBooting] = useState(Boolean(getStoredToken()))
  const [authError, setAuthError] = useState('')

  const applySession = useCallback((nextToken, nextUser) => {
    setStoredToken(nextToken)
    setStoredUser(nextUser)
    setToken(nextToken)
    setUser(nextUser)
  }, [])

  const resetSession = useCallback(() => {
    clearSession()
    setToken(null)
    setUser(null)
  }, [])

  const refreshUser = useCallback(async () => {
    if (!getStoredToken()) {
      setIsBooting(false)
      return null
    }

    try {
      const { data } = await api.get('/auth/me')
      setStoredUser(data.user)
      setUser(data.user)
      return data.user
    } catch (error) {
      setAuthError(getApiErrorMessage(error))
      resetSession()
      return null
    } finally {
      setIsBooting(false)
    }
  }, [resetSession])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      refreshUser()
    }, 0)

    const handleUnauthorized = () => {
      resetSession()
      setAuthError('Votre session a expire. Reconnectez-vous.')
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)

    return () => {
      window.clearTimeout(timeoutId)
      window.removeEventListener('auth:unauthorized', handleUnauthorized)
    }
  }, [refreshUser, resetSession])

  const login = useCallback(
    async (credentials) => {
      const { data } = await api.post('/auth/login', credentials)
      applySession(data.token, data.user)
      setAuthError('')
      return data.user
    },
    [applySession],
  )

  const register = useCallback(
    async (payload) => {
      const { data } = await api.post('/auth/register', payload)
      applySession(data.token, data.user)
      setAuthError('')
      return data.user
    },
    [applySession],
  )

  const logout = useCallback(async () => {
    try {
      if (getStoredToken()) {
        await api.post('/auth/logout')
      }
    } finally {
      resetSession()
    }
  }, [resetSession])

  const updateProfile = useCallback(async (payload) => {
    const isMultipart = payload instanceof FormData
    const { data } = await api.put('/auth/profile', payload, {
      headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : undefined,
    })
    const nextUser = data.user ?? data
    setStoredUser(nextUser)
    setUser(nextUser)
    return nextUser
  }, [])

  const value = useMemo(
    () => ({
      authError,
      isAuthenticated: Boolean(token),
      isBooting,
      login,
      logout,
      refreshUser,
      register,
      resetSession,
      token,
      updateProfile,
      user,
    }),
    [
      authError,
      isBooting,
      login,
      logout,
      refreshUser,
      register,
      resetSession,
      token,
      updateProfile,
      user,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
