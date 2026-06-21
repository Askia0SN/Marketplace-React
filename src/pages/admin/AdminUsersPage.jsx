import { Ban, CheckCircle2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import StatusMessage from '../../components/StatusMessage'
import WorkspaceNav from '../../components/WorkspaceNav'
import api, { getApiErrorMessage } from '../../services/api'
import { formatDate } from '../../utils/formatters'
import { adminLinks } from './adminLinks'

function AdminUsersPage() {
  const [users, setUsers] = useState([]); const [role, setRole] = useState(''); const [message, setMessage] = useState('')
  const load = useCallback(() => api.get(`/admin/users?role=${role}&per_page=50`).then(({ data }) => setUsers(data.data ?? [])).catch((error) => setMessage(getApiErrorMessage(error))), [role])
  useEffect(() => { load() }, [load])
  const toggle = async (user) => { try { await api.post(`/admin/users/${user.id}/${user.suspended_at ? 'activate' : 'suspend'}`); setMessage(user.suspended_at ? 'Compte reactive.' : 'Compte suspendu.'); load() } catch (error) { setMessage(getApiErrorMessage(error)) } }
  return <section className="content-page workspace"><WorkspaceNav links={adminLinks} /><div className="workspace-content"><div className="section-heading"><p className="eyebrow">Administration</p><h1>Utilisateurs</h1></div><div className="filter-bar"><select onChange={(event) => setRole(event.target.value)} value={role}><option value="">Tous les roles</option><option value="buyer">Acheteurs</option><option value="seller">Vendeurs</option><option value="admin">Administrateurs</option></select></div><StatusMessage message={message} type={message.includes('Compte') ? 'success' : 'error'} /><div className="table-wrap"><table><thead><tr><th>Utilisateur</th><th>Role</th><th>Inscription</th><th>Etat</th><th>Action</th></tr></thead><tbody>{users.map((item) => <tr key={item.id}><td><strong>{item.name}</strong><br /><small>{item.email}</small></td><td>{item.role}</td><td>{formatDate(item.created_at)}</td><td><span className={`status-badge ${item.suspended_at ? 'cancelled' : 'published'}`}>{item.suspended_at ? 'Suspendu' : 'Actif'}</span></td><td><button className={`ghost-button compact-button ${item.suspended_at ? '' : 'danger-outline'}`} onClick={() => toggle(item)}>{item.suspended_at ? <CheckCircle2 size={17} /> : <Ban size={17} />}{item.suspended_at ? 'Reactiver' : 'Suspendre'}</button></td></tr>)}</tbody></table></div></div></section>
}
export default AdminUsersPage
