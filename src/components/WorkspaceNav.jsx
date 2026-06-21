import { NavLink } from 'react-router-dom'

function WorkspaceNav({ links }) {
  return (
    <nav className="workspace-nav" aria-label="Navigation de l'espace">
      {links.map(({ icon: Icon, label, to }) => (
        <NavLink end={to.split('/').length <= 2} key={to} to={to}>
          <Icon size={18} /> {label}
        </NavLink>
      ))}
    </nav>
  )
}

export default WorkspaceNav
