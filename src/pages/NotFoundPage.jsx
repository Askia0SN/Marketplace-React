import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="center-page">
      <p className="eyebrow">404</p>
      <h1>Page introuvable</h1>
      <p>La route demandee n'existe pas encore dans le frontend.</p>
      <Link className="primary-button" to="/">
        Retour accueil
      </Link>
    </section>
  )
}

export default NotFoundPage
