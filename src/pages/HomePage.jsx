import {
  ArrowRight,
  Heart,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Tags,
  TrendingUp,
  UserRound,
  Users,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import api, { resolveMediaUrl } from '../services/api'
import { formatPrice } from '../utils/formatters'

const categoryItems = (payload) => payload.data ?? payload.value ?? payload ?? []

const fallbackProducts = [
  { id: 'demo-1', title: 'MacBook Air M1', effective_price: '750.00', image: null },
  { id: 'demo-2', title: 'Casque Sony WH-1000XM4', effective_price: '120.00', image: null },
  { id: 'demo-3', title: 'Livre Algorithmes CLRS', effective_price: '45.00', image: null },
  { id: 'demo-4', title: 'Lampe de bureau LED', effective_price: '25.00', image: null },
]

function HomePage() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [categoryTotal, setCategoryTotal] = useState(35)
  const [productTotal, setProductTotal] = useState(120)
  const [recentProducts, setRecentProducts] = useState(fallbackProducts)

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          api.get('/products?per_page=4&sort=newest'),
          api.get('/categories'),
        ])

        setRecentProducts(productsResponse.data.data ?? [])
        setProductTotal(productsResponse.data.pagination?.total ?? 0)
        setCategoryTotal(categoryItems(categoriesResponse.data).length)
      } catch {
        setRecentProducts(fallbackProducts)
      }
    }

    loadHomeData()
  }, [])

  const previewProducts = recentProducts.slice(0, 3)

  const addFavorite = async (productId) => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    if (String(productId).startsWith('demo-')) return
    await api.post('/favorites/add', { product_id: productId })
  }

  return (
    <div className="home-page">
      <section className="market-hero">
        <div className="hero-copy">
          <p className="hero-kicker">EPF Marketplace</p>
          <h1>
            La marketplace etudiante
            <br />
            simple, moderne et <span>securisee.</span>
          </h1>
          <p className="hero-description">
            Une application React connectee a une API Laravel securisee.
            <br />
            Parcours acheteur, vendeur et administrateur pour une experience
            complete, fluide et fiable.
          </p>
          <div className="hero-actions">
            <Link className="hero-primary-button" to="/products">
              <ShoppingBag size={20} aria-hidden="true" />
              Voir les produits
            </Link>
            <Link className="hero-secondary-button" to={isAuthenticated ? '/profile' : '/login'}>
              <UserRound size={20} aria-hidden="true" />
              {isAuthenticated ? 'Mon profil' : 'Se connecter'}
            </Link>
          </div>
        </div>

        <div className="hero-visual" aria-label="Apercu de la marketplace">
          <div className="market-browser">
            <div className="browser-toolbar">
              <span className="window-dot red" />
              <span className="window-dot orange" />
              <span className="window-dot purple" />
            </div>
            <div className="browser-search">
              <span />
              <Search size={16} aria-hidden="true" />
            </div>
            <div className="browser-products">
              {previewProducts.length > 0
                ? previewProducts.map((product) => (
                    <div className="browser-product" key={product.id}>
                      {product.image ? (
                        <img src={resolveMediaUrl(product.image)} alt="" />
                      ) : (
                        <ShoppingBag size={32} aria-hidden="true" />
                      )}
                      <span />
                      <small />
                    </div>
                  ))
                : [1, 2, 3].map((item) => (
                    <div className="browser-product" key={item}>
                      <ShoppingBag size={32} aria-hidden="true" />
                      <span />
                      <small />
                    </div>
                  ))}
            </div>
            <div className="browser-footer-line" />
          </div>

          <div className="floating-cart" aria-hidden="true">
            <ShoppingCart size={31} />
          </div>
          <div className="floating-brand">
            <img src="/logo.png" alt="EPF Market" />
          </div>
          <div className="floating-insight">
            <TrendingUp size={28} aria-hidden="true" />
            <div>
              <strong>+24%</strong>
              <span>Cette semaine</span>
            </div>
          </div>
        </div>
      </section>

      <div className="home-bottom-grid">
        <section className="stats-strip" aria-label="Chiffres cles">
          <article className="stat-item">
            <span className="stat-icon"><ShoppingBag size={27} /></span>
            <strong>{productTotal || 0}+</strong>
            <p>Produits disponibles</p>
          </article>
          <article className="stat-item">
            <span className="stat-icon"><Users size={28} /></span>
            <strong>250+</strong>
            <p>Etudiants inscrits</p>
          </article>
          <article className="stat-item">
            <span className="stat-icon"><Tags size={28} /></span>
            <strong>{categoryTotal || 0}+</strong>
            <p>Categories</p>
          </article>
          <article className="stat-item">
            <span className="stat-icon"><ShieldCheck size={29} /></span>
            <strong>100%</strong>
            <p>Transactions securisees</p>
          </article>
        </section>

        <section className="recent-products">
          <div className="recent-products-heading">
            <h2>Produits recents</h2>
            <Link to="/products">
              Voir tout <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="recent-products-grid">
            {recentProducts.map((product) => (
              <article className="recent-product" key={product.id}>
                <div className="recent-product-image">
                  {product.image ? (
                    <img src={resolveMediaUrl(product.image)} alt={product.title} />
                  ) : (
                    <ShoppingBag size={34} aria-hidden="true" />
                  )}
                  <button type="button" onClick={() => addFavorite(product.id)} aria-label={`Ajouter ${product.title} aux favoris`}>
                    <Heart size={17} aria-hidden="true" />
                  </button>
                </div>
                <h3>{product.title}</h3>
                <strong>{formatPrice(product.effective_price ?? product.price)}</strong>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default HomePage
