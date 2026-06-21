import { BarChart3, Box, ShoppingBag } from 'lucide-react'

export const sellerLinks = [
  { to: '/seller', label: 'Vue d’ensemble', icon: BarChart3 },
  { to: '/seller/products', label: 'Mes produits', icon: Box },
  { to: '/seller/orders', label: 'Commandes', icon: ShoppingBag },
]
