import axios from 'axios'

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api'
export const TOKEN_KEY = 'epf_marketplace_token'
export const USER_KEY = 'epf_marketplace_user'

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY)

export const setStoredToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
    return
  }

  localStorage.removeItem(TOKEN_KEY)
}

export const getStoredUser = () => {
  const rawUser = localStorage.getItem(USER_KEY)

  if (!rawUser) {
    return null
  }

  try {
    return JSON.parse(rawUser)
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

export const setStoredUser = (user) => {
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    return
  }

  localStorage.removeItem(USER_KEY)
}

export const clearSession = () => {
  setStoredToken(null)
  setStoredUser(null)
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getStoredToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearSession()
      window.dispatchEvent(new Event('auth:unauthorized'))
    }

    return Promise.reject(error)
  },
)

export const getApiErrorMessage = (error) => {
  if (error.response?.status === 403) {
    return "Vous n'avez pas les droits pour effectuer cette action."
  }

  if (error.response?.data?.message) {
    return error.response.data.message
  }

  if (error.message === 'Network Error') {
    return "Impossible de joindre l'API. Verifiez que Laravel est lance."
  }

  return 'Une erreur est survenue.'
}

export const getValidationErrors = (error) => error.response?.data?.errors ?? {}

export const resolveMediaUrl = (url) => {
  if (!url) {
    return null
  }

  try {
    const mediaUrl = new URL(url)
    const apiOrigin = new URL(API_URL).origin

    if (['localhost', '127.0.0.1'].includes(mediaUrl.hostname) && !mediaUrl.port) {
      return `${apiOrigin}${mediaUrl.pathname}`
    }

    return mediaUrl.toString()
  } catch {
    return url
  }
}

export default api
