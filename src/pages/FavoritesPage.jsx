import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import StatusMessage from '../components/StatusMessage'
import { useCart } from '../hooks/useCart'
import api, { getApiErrorMessage } from '../services/api'

function FavoritesPage() {
  const { addToCart } = useCart(); const [products, setProducts] = useState([]); const [message, setMessage] = useState('')
  const load = () => api.get('/favorites').then(({ data }) => setProducts(data.data ?? [])).catch((error) => setMessage(getApiErrorMessage(error)))
  useEffect(load, [])
  const remove = async (id) => { try { await api.delete(`/favorites/${id}`); setMessage('Produit retire des favoris.'); load() } catch (error) { setMessage(getApiErrorMessage(error)) } }
  return <section className="content-page"><div className="section-heading"><p className="eyebrow">Votre selection</p><h1>Favoris</h1></div><StatusMessage message={message} type={message.includes('retire') ? 'success' : 'error'} />{products.length ? <div className="product-grid">{products.map((product) => <ProductCard key={product.id} onAdd={(id) => addToCart(id)} onFavorite={remove} product={product} />)}</div> : <p className="panel empty-state">Vous n'avez pas encore de favori.</p>}</section>
}
export default FavoritesPage
