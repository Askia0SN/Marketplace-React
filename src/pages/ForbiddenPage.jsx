import { Link } from 'react-router-dom'

function ForbiddenPage() {
  return (
    <section className="center-page">
      <p className="eyebrow">403</p>
      <h1>Acces refuse</h1>
      <p>Vous n'avez pas les droits pour consulter cette section.</p>
      <Link className="primary-button" to="/">
        Retour accueil
      </Link>
    </section>
  )
}

export default ForbiddenPage
