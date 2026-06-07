import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function HomePage() {
  const { isAuthenticated, user } = useAuth()

  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">EPF Marketplace</p>
        <h1>Une marketplace React branchee sur l'API Laravel.</h1>
        <p className="lead">
          Parcours acheteur, vendeur et administrateur avec token Bearer,
          routes protegees et appels API centralises.
        </p>
        <div className="actions-row">
          <Link className="primary-button" to="/products">
            Voir les produits
          </Link>
          {isAuthenticated ? (
            <Link className="ghost-button" to="/profile">
              Mon profil
            </Link>
          ) : (
            <Link className="ghost-button" to="/login">
              Se connecter
            </Link>
          )}
        </div>
      </div>

      <aside className="summary-panel">
        <h2>Etat du projet</h2>
        <ul className="check-list">
          <li>API Laravel configuree</li>
          <li>React Router installe</li>
          <li>AuthContext et CartContext en place</li>
          <li>Routes protegees preparees</li>
        </ul>
        {user && (
          <p className="muted">
            Session active : {user.name} ({user.role})
          </p>
        )}
      </aside>
    </section>
  )
}

export default HomePage
