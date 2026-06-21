import { BarChart3, PackageSearch, Tags, Users } from 'lucide-react'

export const adminLinks = [
  { to: '/admin', label: 'Vue d’ensemble', icon: BarChart3 },
  { to: '/admin/users', label: 'Utilisateurs', icon: Users },
  { to: '/admin/products', label: 'Produits', icon: PackageSearch },
  { to: '/admin/coupons', label: 'Coupons', icon: Tags },
]
