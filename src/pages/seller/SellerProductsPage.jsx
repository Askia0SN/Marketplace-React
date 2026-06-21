import { Edit3, Plus, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Pagination from '../../components/Pagination'
import StatusMessage from '../../components/StatusMessage'
import WorkspaceNav from '../../components/WorkspaceNav'
import api, { getApiErrorMessage, resolveMediaUrl } from '../../services/api'
import { formatPrice, statusLabels } from '../../utils/formatters'
import { sellerLinks } from './sellerLinks'

function SellerProductsPage() {
  const [params, setParams] = useSearchParams(); const status = params.get('status') ?? ''; const page = params.get('page') ?? '1'
  const [products, setProducts] = useState([]); const [pagination, setPagination] = useState(null); const [message, setMessage] = useState('')
  const load = useCallback(() => api.get(`/products/my-products?status=${status}&page=${page}`).then(({ data }) => { setProducts(data.data); setPagination(data.pagination) }).catch((error) => setMessage(getApiErrorMessage(error))), [page, status])
  useEffect(() => { load() }, [load])
  const remove = async (id) => { if (!window.confirm('Supprimer ce produit ?')) return; try { await api.delete(`/products/${id}`); setMessage('Produit supprime.'); load() } catch (error) { setMessage(getApiErrorMessage(error)) } }
  const changeStatus = async (id, nextStatus) => { try { await api.put(`/products/${id}`, { status: nextStatus }); setMessage('Statut mis a jour.'); load() } catch (error) { setMessage(getApiErrorMessage(error)) } }
  return <section className="content-page workspace"><WorkspaceNav links={sellerLinks} /><div className="workspace-content"><div className="panel-heading page-heading"><div><p className="eyebrow">Catalogue vendeur</p><h1>Mes produits</h1></div><Link className="primary-button" to="/seller/products/new"><Plus size={18} /> Nouveau produit</Link></div><div className="filter-bar"><select onChange={(event) => { const next = new URLSearchParams(); if (event.target.value) next.set('status', event.target.value); setParams(next) }} value={status}><option value="">Tous les statuts</option>{['draft','published','sold'].map((value) => <option key={value} value={value}>{statusLabels[value]}</option>)}</select></div><StatusMessage message={message} type={message.includes('supprime') || message.includes('jour') ? 'success' : 'error'} />{products.length ? <div className="table-wrap"><table><thead><tr><th>Produit</th><th>Prix</th><th>Stock</th><th>Vues</th><th>Visibilite</th><th>Actions</th></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><div className="table-product"><span>{product.image && <img alt="" src={resolveMediaUrl(product.image)} />}</span><strong>{product.title}</strong></div></td><td>{formatPrice(product.price)}</td><td>{product.quantity}</td><td>{product.views}</td><td><select aria-label={`Visibilite de ${product.title}`} onChange={(event) => changeStatus(product.id, event.target.value)} value={product.status}><option value="draft">Brouillon</option><option value="published">Publie dans le catalogue</option>{product.status === 'sold' && <option value="sold">Vendu</option>}</select></td><td><div className="table-actions"><Link className="small-icon-button" title="Modifier" to={`/seller/products/${product.id}/edit`}><Edit3 size={17} /></Link><button className="small-icon-button danger" onClick={() => remove(product.id)} title="Supprimer"><Trash2 size={17} /></button></div></td></tr>)}</tbody></table></div> : <p className="panel empty-state">Aucun produit dans cette selection.</p>}<Pagination pagination={pagination} onPageChange={(value) => { const next = new URLSearchParams(params); next.set('page', value); setParams(next) }} /></div></section>
}
export default SellerProductsPage
