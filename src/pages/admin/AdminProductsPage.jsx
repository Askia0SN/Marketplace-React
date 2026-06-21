import { Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import StatusMessage from '../../components/StatusMessage'
import WorkspaceNav from '../../components/WorkspaceNav'
import api, { getApiErrorMessage, resolveMediaUrl } from '../../services/api'
import { formatPrice, statusLabels } from '../../utils/formatters'
import { adminLinks } from './adminLinks'

function AdminProductsPage() {
  const [products, setProducts] = useState([]); const [message, setMessage] = useState('')
  const load = useCallback(() => api.get('/products?per_page=100').then(({ data }) => setProducts(data.data ?? [])).catch((error) => setMessage(getApiErrorMessage(error))), [])
  useEffect(() => { load() }, [load])
  const changeStatus = async (id, status) => { try { await api.patch(`/admin/products/${id}/status`, { status }); setMessage('Statut du produit mis a jour.'); load() } catch (error) { setMessage(getApiErrorMessage(error)) } }
  const remove = async (id) => { if (!window.confirm('Supprimer definitivement ce produit ?')) return; try { await api.delete(`/admin/products/${id}/force`); setMessage('Produit supprime definitivement.'); load() } catch (error) { setMessage(getApiErrorMessage(error)) } }
  return <section className="content-page workspace"><WorkspaceNav links={adminLinks} /><div className="workspace-content"><div className="section-heading"><p className="eyebrow">Moderation</p><h1>Produits publies</h1><p>Retirez ou desactivez une annonce non conforme.</p></div><StatusMessage message={message} type={message.includes('produit') || message.includes('Produit') ? 'success' : 'error'} /><div className="table-wrap"><table><thead><tr><th>Produit</th><th>Vendeur</th><th>Prix</th><th>Moderation</th><th>Suppression</th></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><div className="table-product"><span>{product.image && <img alt="" src={resolveMediaUrl(product.image)} />}</span><strong>{product.title}</strong></div></td><td>{product.seller?.name}</td><td>{formatPrice(product.price)}</td><td><select aria-label="Statut" onChange={(event) => changeStatus(product.id, event.target.value)} value="published">{['published','draft','inactive','sold'].map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}</select></td><td><button className="small-icon-button danger" onClick={() => remove(product.id)} title="Supprimer definitivement"><Trash2 size={18} /></button></td></tr>)}</tbody></table></div></div></section>
}
export default AdminProductsPage
