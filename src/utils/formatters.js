export const formatPrice = (value) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    maximumFractionDigits: 0,
  }).format(
    Number(value ?? 0),
  )

export const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(new Date(value))
    : '-'

export const statusLabels = {
  active: 'Actif',
  cancelled: 'Annulee',
  confirmed: 'Confirmee',
  delivered: 'Livree',
  draft: 'Brouillon',
  inactive: 'Inactive',
  pending: 'En attente',
  published: 'Publie',
  shipped: 'Expediee',
  sold: 'Vendu',
}
