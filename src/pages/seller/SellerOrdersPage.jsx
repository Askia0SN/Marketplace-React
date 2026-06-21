import { useCallback, useEffect, useState } from 'react'
import StatusMessage from '../../components/StatusMessage'
import WorkspaceNav from '../../components/WorkspaceNav'
import api, { getApiErrorMessage } from '../../services/api'
import { formatDate, formatPrice, statusLabels } from '../../utils/formatters'
import { sellerLinks } from './sellerLinks'

function SellerOrdersPage() {
  const [orders, setOrders] = useState([]); const [status, setStatus] = useState(''); const [message, setMessage] = useState('')
  const load = useCallback(() => api.get(`/seller/orders?status=${status}`).then(({ data }) => setOrders(data.data ?? [])).catch((error) => setMessage(getApiErrorMessage(error))), [status])
  useEffect(() => { load() }, [load])
  const updateStatus = async (id, nextStatus) => { try { await api.put(`/orders/${id}/status`, { status: nextStatus }); setMessage('Statut mis a jour.'); load() } catch (error) { setMessage(getApiErrorMessage(error)) } }
  return <section className="content-page workspace"><WorkspaceNav links={sellerLinks} /><div className="workspace-content"><div className="section-heading"><p className="eyebrow">Ventes</p><h1>Commandes recues</h1></div><div className="filter-bar"><select onChange={(event) => setStatus(event.target.value)} value={status}><option value="">Toutes</option>{['pending','confirmed','shipped','delivered'].map((value) => <option key={value} value={value}>{statusLabels[value]}</option>)}</select></div><StatusMessage message={message} type={message.includes('jour') ? 'success' : 'error'} />{orders.length ? <div className="seller-order-list">{orders.map((order) => <article className="panel seller-order" key={order.id}><header><div><strong>{order.order_number}</strong><small>{formatDate(order.created_at)} · {order.buyer?.name}</small></div><span className={`status-badge ${order.status}`}>{statusLabels[order.status]}</span></header>{order.items.map((item, index) => <p key={`${order.id}-${index}`}>{item.quantity} x {item.product?.title}</p>)}<footer><strong>{formatPrice(order.total_amount)}</strong><select aria-label="Changer le statut" onChange={(event) => event.target.value && updateStatus(order.id, event.target.value)} value=""><option value="">Mettre a jour</option>{order.status === 'pending' && <option value="confirmed">Confirmer</option>}{['pending','confirmed'].includes(order.status) && <option value="shipped">Expedier</option>}{order.status === 'shipped' && <option value="delivered">Marquer livree</option>}</select></footer></article>)}</div> : <p className="panel empty-state">Aucune commande recue.</p>}</div></section>
}
export default SellerOrdersPage
