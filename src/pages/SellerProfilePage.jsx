import { MapPin, MessageCircle, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import StatusMessage from '../components/StatusMessage'
import { useAuth } from '../hooks/useAuth'
import api, { getApiErrorMessage, resolveMediaUrl } from '../services/api'

function SellerProfilePage() {
  const { id } = useParams(); const navigate = useNavigate(); const { isAuthenticated } = useAuth()
  const [seller, setSeller] = useState(null); const [reviews, setReviews] = useState([]); const [message, setMessage] = useState('')
  useEffect(() => { Promise.all([api.get(`/sellers/${id}`), api.get(`/sellers/${id}/reviews`)]).then(([sellerResponse, reviewsResponse]) => { setSeller(sellerResponse.data); setReviews(reviewsResponse.data.data ?? []) }).catch((error) => setMessage(getApiErrorMessage(error))) }, [id])
  if (!seller) return <StatusMessage message={message || 'Chargement du vendeur...'} type={message ? 'error' : 'info'} />
  return <section className="content-page"><div className="seller-hero"><div className="avatar large">{seller.profile_image ? <img alt="" src={resolveMediaUrl(seller.profile_image)} /> : seller.name?.[0]}</div><div><p className="eyebrow">Boutique etudiante</p><h1>{seller.name}</h1><p><Star size={16} /> {seller.rating} · {seller.total_reviews} avis · <MapPin size={16} /> {seller.city || 'Non renseignee'}</p><p>{seller.bio || 'Ce vendeur ne presente pas encore sa boutique.'}</p></div><button className="primary-button" onClick={() => isAuthenticated ? navigate(`/messages/${seller.id}`) : navigate('/login')}><MessageCircle size={18} /> Contacter</button></div><div className="section-heading"><h2>Produits recents</h2><p>{seller.products_count} produit(s) en ligne</p></div><div className="product-grid">{seller.recent_products?.map((product) => <ProductCard key={product.id} product={product} showFavorite={false} />)}</div><div className="section-heading spaced-heading"><h2>Avis sur le vendeur</h2></div>{reviews.length ? <div className="review-list">{reviews.map((review) => <article className="review-item" key={review.id}><strong>{review.buyer?.name}</strong><span>{'★'.repeat(review.rating)}</span><p>{review.comment}</p><small>Produit: {review.product?.title}</small></article>)}</div> : <p className="panel">Aucun avis pour le moment.</p>}<Link className="ghost-button inline-button" to={`/products?seller_id=${seller.id}`}>Voir toute la boutique</Link></section>
}
export default SellerProfilePage
