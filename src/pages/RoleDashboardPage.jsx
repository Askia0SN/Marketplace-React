function RoleDashboardPage({ role }) {
  const title = role === 'admin' ? 'Espace administrateur' : 'Espace vendeur'

  return (
    <section className="dashboard-page">
      <div className="section-heading">
        <p className="eyebrow">Route protegee</p>
        <h1>{title}</h1>
        <p>
          La protection par role est en place. Les widgets metier seront ajoutes
          dans les prochaines etapes.
        </p>
      </div>
    </section>
  )
}

export default RoleDashboardPage
