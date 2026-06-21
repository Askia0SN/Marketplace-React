import { useEffect, useMemo, useState } from 'react'
import StatusMessage from '../components/StatusMessage'
import { useCart } from '../hooks/useCart'
import api, { getApiErrorMessage, resolveMediaUrl } from '../services/api'

function ProductsPage() {
  const { addToCart } = useCart()
  const [categories, setCategories] = useState([])
  const [filters, setFilters] = useState({
    category_id: '',
    q: '',
    sort: 'newest',
  })
  const [isLoading, setIsLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [pagination, setPagination] = useState(null)
  const [products, setProducts] = useState([])

  const query = useMemo(() => {
    const params = new URLSearchParams({ per_page: '12' })

    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      }
    })

    return params.toString()
  }, [filters])

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true)
      setMessage('')

      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          api.get(`/products?${query}`),
          api.get('/categories'),
        ])

        setProducts(productsResponse.data.data ?? [])
        setPagination(productsResponse.data.pagination ?? null)
        setCategories(
          categoriesResponse.data.data ??
            categoriesResponse.data.value ??
            categoriesResponse.data ??
            [],
        )
      } catch (error) {
        setMessage(getApiErrorMessage(error))
      } finally {
        setIsLoading(false)
      }
    }

    loadInitialData()
  }, [query])

  const updateFilter = (event) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [event.target.name]: event.target.value,
    }))
  }

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId, 1)
      setMessage('Produit ajoute au panier.')
    } catch (error) {
      setMessage(getApiErrorMessage(error))
    }
  }

  return (
    <section className="products-page">
      <div className="section-heading">
        <p className="eyebrow">Catalogue</p>
        <h1>Produits</h1>
        <p>Liste publique avec recherche, categorie et tri.</p>
      </div>

      <div className="filter-bar">
        <input
          name="q"
          onChange={updateFilter}
          placeholder="Rechercher un produit"
          type="search"
          value={filters.q}
        />
        <select name="category_id" onChange={updateFilter} value={filters.category_id}>
          <option value="">Toutes les categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <select name="sort" onChange={updateFilter} value={filters.sort}>
          <option value="newest">Plus recents</option>
          <option value="popular">Populaires</option>
          <option value="cheapest">Moins chers</option>
          <option value="most_rated">Mieux notes</option>
        </select>
      </div>

      <StatusMessage message={message} type={message.includes('ajoute') ? 'success' : 'error'} />

      {isLoading ? (
        <p className="panel">Chargement du catalogue...</p>
      ) : products.length === 0 ? (
        <p className="panel">Aucun produit ne correspond a la recherche.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                {product.image ? (
                  <img alt={product.title} src={resolveMediaUrl(product.image)} />
                ) : (
                  <span>{product.title?.slice(0, 2).toUpperCase()}</span>
                )}
              </div>
              <div className="product-body">
                <h2>{product.title}</h2>
                <p className="muted">Vendeur : {product.seller?.name ?? 'N/A'}</p>
                <p className="price-line">
                  {product.is_on_sale && <span className="old-price">{product.price} EUR</span>}
                  <strong>{product.effective_price ?? product.price} EUR</strong>
                </p>
                <p className="muted">Note : {product.rating ?? '0.00'} / 5</p>
                <button
                  className="ghost-button full-width"
                  onClick={() => handleAddToCart(product.id)}
                  type="button"
                >
                  Ajouter au panier
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {pagination && (
        <p className="muted pagination-note">
          Page {pagination.current_page} / {pagination.last_page} - {pagination.total} produits
        </p>
      )}
    </section>
  )
}

export default ProductsPage
