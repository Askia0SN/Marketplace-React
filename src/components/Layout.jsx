import {
  LayoutDashboard,
  LogIn,
  LogOut,
  ShoppingCart,
  Store,
  UserPlus,
} from 'lucide-react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'

function Layout() {
  const navigate = useNavigate()
  const { authError, isAuthenticated, isBooting, logout, user } = useAuth()
  const { items } = useCart()
  const cartCount = items.reduce((total, item) => total + (item.quantity ?? 1), 0)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink className="brand" to="/" aria-label="EPF Market - Accueil">
            <img className="brand-logo" src="/logo.png" alt="EPF Market" />
          </NavLink>

          <nav className="main-nav" aria-label="Navigation principale">
            <NavLink to="/products">Produits</NavLink>
            <Link to="/products">Categories</Link>
            <NavLink to="/seller">Vendre</NavLink>
            {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
          </nav>

          <div className="topbar-actions">
            <Link className="cart-button" to="/products" aria-label={`Panier, ${cartCount} article(s)`}>
              <ShoppingCart size={19} aria-hidden="true" />
              <span>Panier</span>
              <strong>{cartCount}</strong>
            </Link>
            {isBooting ? (
              <span className="muted">Session...</span>
            ) : isAuthenticated ? (
              <>
                <NavLink className="user-button" to="/profile">
                  {user?.role === 'admin' ? (
                    <LayoutDashboard size={18} aria-hidden="true" />
                  ) : (
                    <Store size={18} aria-hidden="true" />
                  )}
                  <span>{user?.name}</span>
                </NavLink>
                <button type="button" className="icon-button" onClick={handleLogout} title="Deconnexion">
                  <LogOut size={19} aria-hidden="true" />
                  <span className="sr-only">Deconnexion</span>
                </button>
              </>
            ) : (
              <>
                <NavLink className="login-button" to="/login">
                  <LogIn size={18} aria-hidden="true" />
                  Connexion
                </NavLink>
                <NavLink className="signup-button" to="/register">
                  <UserPlus size={18} aria-hidden="true" />
                  Inscription
                </NavLink>
              </>
            )}
          </div>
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
