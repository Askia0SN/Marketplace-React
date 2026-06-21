import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Pagination from '../components/Pagination'
import ProductCard from '../components/ProductCard'
import StatusMessage from '../components/StatusMessage'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import api, { getApiErrorMessage } from '../services/api'

function ProductsPage() {
  const { isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  const [searchParams, setSearchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [pagination, setPagination] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [message, setMessage] = useState('')

  const filters = useMemo(() => ({
    category_id: searchParams.get('category_id') ?? '',
    max_price: searchParams.get('max_price') ?? '',
    min_price: searchParams.get('min_price') ?? '',
    page: searchParams.get('page') ?? '1',
    q: searchParams.get('q') ?? '',
    seller_id: searchParams.get('seller_id') ?? '',
    sort: searchParams.get('sort') ?? 'newest',
  }), [searchParams])

  useEffect(() => {
    const load = async () => {
      setIsLoading(true)
      setMessage('')
      try {
        const query = new URLSearchParams({ ...filters, per_page: '12' })
        Object.entries(filters).forEach(([key, value]) => !value && query.delete(key))
        const [productsResponse, categoriesResponse] = await Promise.all([
          api.get(`/products?${query}`),
          api.get('/categories'),
        ])
        setProducts(productsResponse.data.data ?? [])
        setPagination(productsResponse.data.pagination ?? null)
        setCategories(categoriesResponse.data ?? [])
      } catch (error) {
        setMessage(getApiErrorMessage(error))
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [filters])

  const updateFilter = ({ target }) => {
    const next = new URLSearchParams(searchParams)
    target.value ? next.set(target.name, target.value) : next.delete(target.name)
    next.delete('page')
    setSearchParams(next)
  }

  const runAction = async (action, success) => {
    try { await action(); setMessage(success) } catch (error) { setMessage(getApiErrorMessage(error)) }
  }

  return (
    <section className="products-page content-page">
      <div className="section-heading"><p className="eyebrow">Catalogue</p><h1>Trouver le bon produit</h1><p>Filtrez les annonces par categorie, prix ou popularite.</p></div>
      <div className="filter-bar filter-wrap">
        <input name="q" onChange={updateFilter} placeholder="Rechercher un produit" type="search" value={filters.q} />
        <select name="category_id" onChange={updateFilter} value={filters.category_id}><option value="">Toutes les categories</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select>
        <input min="0" name="min_price" onChange={updateFilter} placeholder="Prix min. FCFA" type="number" value={filters.min_price} />
        <input min="0" name="max_price" onChange={updateFilter} placeholder="Prix max. FCFA" type="number" value={filters.max_price} />
        <select name="sort" onChange={updateFilter} value={filters.sort}><option value="newest">Plus recents</option><option value="popular">Populaires</option><option value="cheapest">Moins chers</option><option value="most_rated">Mieux notes</option></select>
      </div>
      <StatusMessage message={message} type={message.includes('ajoute') ? 'success' : 'error'} />
      {isLoading ? <p className="panel">Chargement du catalogue...</p> : products.length === 0 ? <p className="panel empty-state">Aucun produit ne correspond a votre recherche.</p> : <div className="product-grid">{products.map((product) => <ProductCard key={product.id} onAdd={(id) => runAction(() => addToCart(id), 'Produit ajoute au panier.')} onFavorite={isAuthenticated ? (id) => runAction(() => api.post('/favorites/add', { product_id: id }), 'Produit ajoute aux favoris.') : null} product={product} />)}</div>}
      <Pagination pagination={pagination} onPageChange={(page) => { const next = new URLSearchParams(searchParams); next.set('page', page); setSearchParams(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />
    </section>
  )
}

export default ProductsPage
