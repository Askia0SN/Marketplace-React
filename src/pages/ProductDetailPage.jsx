import { Heart, MessageCircle, ShoppingCart, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import StatusMessage from '../components/StatusMessage'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import api, { getApiErrorMessage, resolveMediaUrl } from '../services/api'
import { formatDate, formatPrice } from '../utils/formatters'

function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')

  const loadProduct = async () => {
    try { const { data } = await api.get(`/products/${id}`); setProduct(data) } catch (error) { setMessage(getApiErrorMessage(error)) }
  }
  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data)).catch((error) => setMessage(getApiErrorMessage(error)))
  }, [id])

  const action = async (handler, success) => {
    try { await handler(); setMessage(success) } catch (error) { setMessage(getApiErrorMessage(error)) }
  }

  if (!product) return <section className="content-page"><StatusMessage message={message || 'Chargement du produit...'} type={message ? 'error' : 'info'} /></section>

  return (
    <section className="content-page detail-page">
      <div className="product-detail">
        <div className="detail-gallery"><img alt={product.title} src={resolveMediaUrl(product.image)} />{product.images?.length > 0 && <div className="thumbnail-row">{[product.image, ...product.images].map((image) => <img alt="" key={image} src={resolveMediaUrl(image)} />)}</div>}</div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category?.name}</p><h1>{product.title}</h1>
          <p className="rating-line"><Star size={18} /> {product.rating} ({product.total_reviews} avis)</p>
          <p className="detail-price">{product.is_on_sale && <span className="old-price">{formatPrice(product.price)}</span>} <strong>{formatPrice(product.effective_price)}</strong></p>
          <p className="detail-description">{product.description}</p>
          <p className="stock-line">{product.quantity > 0 ? `${product.quantity} article(s) disponible(s)` : 'Rupture de stock'}</p>
          <div className="purchase-row"><input aria-label="Quantite" max={product.quantity} min="1" onChange={(event) => setQuantity(Number(event.target.value))} type="number" value={quantity} /><button className="primary-button" disabled={!product.quantity} onClick={() => action(() => addToCart(product.id, quantity), 'Produit ajoute au panier.')}><ShoppingCart size={19} /> Ajouter</button><button className="icon-button" onClick={() => isAuthenticated ? action(() => api.post('/favorites/add', { product_id: product.id }), 'Ajoute aux favoris.') : navigate('/login')} title="Ajouter aux favoris"><Heart size={20} /></button></div>
          <StatusMessage message={message} type={message.includes('Ajoute') || message.includes('ajoute') ? 'success' : 'error'} />
          {product.seller && <div className="seller-summary"><div><span className="eyebrow">Vendeur</span><Link to={`/sellers/${product.seller.id}`}><strong>{product.seller.name}</strong></Link><small>{product.seller.city || 'Ville non renseignee'}</small></div><button className="ghost-button" onClick={() => isAuthenticated ? navigate(`/messages/${product.seller.id}?product_id=${product.id}`) : navigate('/login')}><MessageCircle size={18} /> Contacter</button></div>}
        </div>
      </div>
      <div className="reviews-section"><div className="section-heading"><h2>Avis des acheteurs</h2></div>{isAuthenticated && <form className="review-form" onSubmit={(event) => { event.preventDefault(); action(() => api.post(`/products/${id}/reviews`, { rating, comment }).then(loadProduct), 'Avis enregistre.'); setComment('') }}><select aria-label="Note" onChange={(event) => setRating(Number(event.target.value))} value={rating}>{[5,4,3,2,1].map((value) => <option key={value} value={value}>{value} / 5</option>)}</select><input onChange={(event) => setComment(event.target.value)} placeholder="Votre avis" value={comment} /><button className="primary-button" type="submit">Publier</button></form>}{product.reviews?.length ? <div className="review-list">{product.reviews.map((review) => <article className="review-item" key={review.id}><strong>{review.buyer?.name}</strong><span>{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</span><p>{review.comment || 'Aucun commentaire.'}</p><small>{formatDate(review.created_at)}</small></article>)}</div> : <p className="panel empty-state">Ce produit n'a pas encore d'avis.</p>}</div>
    </section>
  )
}

export default ProductDetailPage
