import { Eye } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Pagination from '../components/Pagination'
import StatusMessage from '../components/StatusMessage'
import api, { getApiErrorMessage } from '../services/api'
import { formatDate, formatPrice, statusLabels } from '../utils/formatters'

function OrdersPage() {
  const [params, setParams] = useSearchParams(); const status = params.get('status') ?? ''; const page = params.get('page') ?? '1'
  const [orders, setOrders] = useState([]); const [pagination, setPagination] = useState(null); const [message, setMessage] = useState('')
  useEffect(() => { api.get(`/orders/my-orders?status=${status}&page=${page}`).then(({ data }) => { setOrders(data.data); setPagination(data.pagination) }).catch((error) => setMessage(getApiErrorMessage(error))) }, [page, status])
  const setParam = (name, value) => { const next = new URLSearchParams(params); value ? next.set(name, value) : next.delete(name); if (name !== 'page') next.delete('page'); setParams(next) }
  return <section className="content-page"><div className="section-heading"><p className="eyebrow">Suivi</p><h1>Mes commandes</h1></div><div className="filter-bar"><select onChange={(event) => setParam('status', event.target.value)} value={status}><option value="">Tous les statuts</option>{['pending','confirmed','shipped','delivered','cancelled'].map((value) => <option key={value} value={value}>{statusLabels[value]}</option>)}</select></div><StatusMessage message={message} type="error" />{orders.length ? <div className="table-wrap"><table><thead><tr><th>Commande</th><th>Date</th><th>Articles</th><th>Total</th><th>Statut</th><th><span className="sr-only">Detail</span></th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td><strong>{order.order_number}</strong></td><td>{formatDate(order.created_at)}</td><td>{order.item_count}</td><td>{formatPrice(order.total_amount)}</td><td><span className={`status-badge ${order.status}`}>{statusLabels[order.status]}</span></td><td><Link className="small-icon-button" to={`/orders/${order.id}`} title="Voir la commande"><Eye size={18} /></Link></td></tr>)}</tbody></table></div> : <p className="panel empty-state">Aucune commande a afficher.</p>}<Pagination pagination={pagination} onPageChange={(value) => setParam('page', value)} /></section>
}
export default OrdersPage
