import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import api from '../services/api'
import { CartContext } from './cartContext'

const CART_KEY = 'epf_marketplace_cart'

const readLocalCart = () => {
  const rawCart = localStorage.getItem(CART_KEY)

  if (!rawCart) {
    return []
  }

  try {
    return JSON.parse(rawCart)
  } catch {
    localStorage.removeItem(CART_KEY)
    return []
  }
}

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [items, setItems] = useState(readLocalCart)
  const [isLoadingCart, setIsLoadingCart] = useState(false)
  const [total, setTotal] = useState('0.00')

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      return []
    }

    setIsLoadingCart(true)
    try {
      const { data } = await api.get('/cart')
      const nextItems = data.items ?? data.data ?? data.cart_items ?? data
      const normalizedItems = Array.isArray(nextItems) ? nextItems : []
      setItems(normalizedItems)
      setTotal(data.total ?? '0.00')
      return normalizedItems
    } finally {
      setIsLoadingCart(false)
    }
  }, [isAuthenticated])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      refreshCart()
    }, 0)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [refreshCart])

  const addToCart = useCallback(
    async (productId, quantity = 1) => {
      if (!isAuthenticated) {
        const existingItem = items.find((item) => item.product_id === productId)
        const nextItems = existingItem
          ? items.map((item) =>
              item.product_id === productId
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            )
          : [...items, { product_id: productId, quantity }]
        setItems(nextItems)
        return nextItems
      }

      await api.post('/cart/add', { product_id: productId, quantity })
      return refreshCart()
    },
    [isAuthenticated, items, refreshCart],
  )

  const updateCartItem = useCallback(
    async (cartItemId, quantity) => {
      if (!isAuthenticated) {
        setItems((currentItems) =>
          currentItems.map((item) =>
            item.id === cartItemId ? { ...item, quantity } : item,
          ),
        )
        return
      }

      await api.put(`/cart/items/${cartItemId}`, { quantity })
      await refreshCart()
    },
    [isAuthenticated, refreshCart],
  )

  const removeCartItem = useCallback(
    async (cartItemId) => {
      if (!isAuthenticated) {
        setItems((currentItems) => currentItems.filter((item) => item.id !== cartItemId))
        return
      }

      await api.delete(`/cart/items/${cartItemId}`)
      await refreshCart()
    },
    [isAuthenticated, refreshCart],
  )

  const clearCart = useCallback(async () => {
    if (isAuthenticated) {
      await api.delete('/cart/clear')
    }

    setItems([])
    setTotal('0.00')
  }, [isAuthenticated])

  const value = useMemo(
    () => ({
      addToCart,
      clearCart,
      isLoadingCart,
      items,
      refreshCart,
      removeCartItem,
      total,
      updateCartItem,
    }),
    [
      addToCart,
      clearCart,
      isLoadingCart,
      items,
      refreshCart,
      removeCartItem,
      total,
      updateCartItem,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
