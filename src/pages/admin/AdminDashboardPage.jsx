import { BarChart3, PackageSearch, Tags, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import StatusMessage from '../../components/StatusMessage'
import WorkspaceNav from '../../components/WorkspaceNav'
import api, { getApiErrorMessage } from '../../services/api'
import { formatPrice } from '../../utils/formatters'
import { adminLinks } from './adminLinks'

function AdminDashboardPage() {
  const [stats, setStats] = useState(null); const [message, setMessage] = useState('')
  useEffect(() => { api.get('/admin/stats').then(({ data }) => setStats(data)).catch((error) => setMessage(getApiErrorMessage(error))) }, [])
  return <section className="content-page workspace"><WorkspaceNav links={adminLinks} /><div className="workspace-content"><div className="section-heading"><p className="eyebrow">Administration</p><h1>Vue d'ensemble</h1><p>Indicateurs globaux de la marketplace.</p></div><StatusMessage message={message} type="error" />{stats && <div className="metric-grid"><article><Users /><span>Utilisateurs</span><strong>{stats.users_count}</strong></article><article><PackageSearch /><span>Produits</span><strong>{stats.products_count}</strong></article><article><BarChart3 /><span>Commandes</span><strong>{stats.orders_count}</strong></article><article><Tags /><span>Revenu total</span><strong>{formatPrice(stats.total_revenue)}</strong></article></div>}</div></section>
}
export default AdminDashboardPage
