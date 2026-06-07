import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'

function Layout() {
  const navigate = useNavigate()
  const { authError, isAuthenticated, isBooting, logout, user } = useAuth()
  const { items } = useCart()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/">
          <span className="brand-mark">EPF</span>
          <span>Marketplace</span>
        </NavLink>

        <nav className="main-nav" aria-label="Navigation principale">
          <NavLink to="/products">Produits</NavLink>
          {isAuthenticated && <NavLink to="/profile">Profil</NavLink>}
          {user?.role === 'seller' && <NavLink to="/seller">Vendeur</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        </nav>

        <div className="topbar-actions">
          <span className="cart-pill">Panier {items.length}</span>
          {isBooting ? (
            <span className="muted">Session...</span>
          ) : isAuthenticated ? (
            <>
              <span className="user-chip">{user?.name}</span>
              <button type="button" className="ghost-button" onClick={handleLogout}>
                Deconnexion
              </button>
            </>
          ) : (
            <>
              <NavLink className="ghost-button" to="/login">
                Connexion
              </NavLink>
              <NavLink className="primary-button" to="/register">
                Inscription
              </NavLink>
            </>
          )}
        </div>
      </header>

      {authError && <p className="global-alert">{authError}</p>}

      <main className="page">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
