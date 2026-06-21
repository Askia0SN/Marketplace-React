import { ArrowLeft, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import StatusMessage from '../components/StatusMessage'
import api, { getApiErrorMessage, resolveMediaUrl } from '../services/api'
import { formatDate, formatPrice, statusLabels } from '../utils/formatters'

function OrderDetailPage() {
  const { id } = useParams(); const location = useLocation(); const [order, setOrder] = useState(null); const [message, setMessage] = useState(location.state?.created ? 'Commande enregistree avec succes.' : '')
  const load = () => api.get(`/orders/${id}`).then(({ data }) => setOrder(data)).catch((error) => setMessage(getApiErrorMessage(error)))
  useEffect(load, [id])
  const cancel = async () => { if (!window.confirm('Annuler cette commande ?')) return; try { await api.post(`/orders/${id}/cancel`); setMessage('Commande annulee.'); load() } catch (error) { setMessage(getApiErrorMessage(error)) } }
  if (!order) return <StatusMessage message={message || 'Chargement de la commande...'} type={message ? 'error' : 'info'} />
  return <section className="content-page"><Link className="back-link" to="/orders"><ArrowLeft size={18} /> Mes commandes</Link><div className="order-detail-heading"><div><p className="eyebrow">Commande</p><h1>{order.order_number}</h1><p>Effectuee le {formatDate(order.created_at)}</p></div><span className={`status-badge large ${order.status}`}>{statusLabels[order.status]}</span></div><StatusMessage message={message} type={message.includes('succes') || message.includes('annulee') ? 'success' : 'error'} /><div className="order-detail-grid"><div className="cart-list">{order.items.map((item) => <article className="cart-item" key={item.id}><div className="cart-image">{item.product?.image && <img alt="" src={resolveMediaUrl(item.product.image)} />}</div><div className="cart-item-copy"><Link to={`/products/${item.product?.id}`}><strong>{item.product?.title}</strong></Link><span>{item.seller?.name}</span><small>{item.quantity} x {formatPrice(item.unit_price)}</small></div><strong>{formatPrice(item.subtotal)}</strong></article>)}</div><aside className="order-summary"><h2><MapPin size={20} /> Livraison</h2><p>{order.shipping_address}<br />{order.shipping_postal_code} {order.shipping_city}</p><hr /><p><span>Remise</span><strong>- {formatPrice(order.discount_amount)}</strong></p><div className="summary-total"><span>Total</span><strong>{formatPrice(order.total_amount)}</strong></div>{order.status === 'pending' && <button className="danger-button full-width" onClick={cancel}>Annuler la commande</button>}</aside></div></section>
}
export default OrderDetailPage
