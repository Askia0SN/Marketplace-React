import { Heart, ShoppingCart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { resolveMediaUrl } from '../services/api'
import { formatPrice } from '../utils/formatters'

function ProductCard({ onAdd, onFavorite, product, showFavorite = true }) {
  return (
    <article className="product-card">
      <Link className="product-image" to={`/products/${product.id}`}>
        {product.image ? (
          <img alt={product.title} src={resolveMediaUrl(product.image)} />
        ) : (
          <span>{product.title?.slice(0, 2).toUpperCase()}</span>
        )}
      </Link>
      <div className="product-body">
        <div className="card-title-row">
          <Link to={`/products/${product.id}`}><h2>{product.title}</h2></Link>
          {showFavorite && onFavorite && (
            <button className="small-icon-button" onClick={() => onFavorite(product.id)} title="Ajouter aux favoris" type="button">
              <Heart size={18} />
            </button>
          )}
        </div>
        {product.seller && (
          <Link className="seller-link" to={`/sellers/${product.seller.id}`}>
            {product.seller.name}
          </Link>
        )}
        <p className="price-line">
          {product.is_on_sale && <span className="old-price">{formatPrice(product.price)}</span>}
          <strong>{formatPrice(product.effective_price ?? product.price)}</strong>
        </p>
        <p className="rating-line"><Star size={16} /> {product.rating ?? '0.00'} / 5</p>
        {onAdd && (
          <button className="ghost-button full-width" onClick={() => onAdd(product.id)} type="button">
            <ShoppingCart size={18} /> Ajouter au panier
          </button>
        )}
      </div>
    </article>
  )
}

export default ProductCard
