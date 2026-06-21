import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import api, { getApiErrorMessage } from '../services/api'

function SearchPage() {
  const [params] = useSearchParams(); const query = params.get('q') ?? ''
  const [results, setResults] = useState({ products: [], sellers: [], categories: [] }); const [message, setMessage] = useState('')
  useEffect(() => { if (!query) return; api.get(`/search?q=${encodeURIComponent(query)}&type=all`).then(({ data }) => setResults(data)).catch((error) => setMessage(getApiErrorMessage(error))) }, [query])
  return <section className="content-page"><div className="section-heading"><p className="eyebrow">Recherche globale</p><h1>Resultats pour « {query} »</h1></div>{message && <p className="status-message error">{message}</p>}<h2>Produits</h2><div className="product-grid compact-grid">{results.products.map((product) => <ProductCard key={product.id} product={product} showFavorite={false} />)}</div><h2 className="spaced-heading">Vendeurs</h2><div className="simple-grid">{results.sellers.map((seller) => <Link className="panel result-link" key={seller.id} to={`/sellers/${seller.id}`}><strong>{seller.name}</strong><span>Note {seller.rating} / 5</span></Link>)}</div><h2 className="spaced-heading">Categories</h2><div className="simple-grid">{results.categories.map((category) => <Link className="panel result-link" key={category.id} to={`/products?category_id=${category.id}`}><strong>{category.name}</strong></Link>)}</div></section>
}
export default SearchPage
