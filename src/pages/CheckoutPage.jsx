import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import StatusMessage from '../components/StatusMessage'
import { useCart } from '../hooks/useCart'
import api, { getApiErrorMessage, getValidationErrors } from '../services/api'
import { formatPrice } from '../utils/formatters'

function CheckoutPage() {
  const navigate = useNavigate(); const { items, refreshCart, total } = useCart(); const [message, setMessage] = useState('')
  const { formState: { errors, isSubmitting }, handleSubmit, register, setError } = useForm()
  const submit = async (values) => { setMessage(''); try { const { data } = await api.post('/orders', values); await refreshCart(); navigate(`/orders/${data.order.id}`, { state: { created: true } }) } catch (error) { Object.entries(getValidationErrors(error)).forEach(([name, messages]) => setError(name, { message: messages[0] })); setMessage(getApiErrorMessage(error)) } }
  return <section className="content-page"><div className="section-heading"><p className="eyebrow">Finalisation</p><h1>Adresse de livraison</h1></div>{!items.length ? <StatusMessage message="Votre panier est vide." type="error" /> : <div className="checkout-layout"><form className="form-card wide" onSubmit={handleSubmit(submit)}><div className="form-grid"><FormField error={errors.shipping_address?.message} label="Adresse"><input {...register('shipping_address', { required: 'Adresse requise' })} /></FormField><FormField error={errors.shipping_city?.message} label="Ville"><input {...register('shipping_city', { required: 'Ville requise' })} /></FormField><FormField error={errors.shipping_postal_code?.message} label="Code postal"><input {...register('shipping_postal_code', { required: 'Code postal requis' })} /></FormField><FormField error={errors.shipping_phone?.message} label="Telephone"><input {...register('shipping_phone', { required: 'Telephone requis' })} /></FormField></div><FormField error={errors.notes?.message} label="Instructions"><textarea rows="3" {...register('notes')} /></FormField><FormField error={errors.coupon_code?.message} label="Code promo"><input {...register('coupon_code')} /></FormField><StatusMessage message={message} type="error" /><button className="primary-button" disabled={isSubmitting} type="submit">{isSubmitting ? 'Validation...' : `Commander pour ${formatPrice(total)}`}</button></form><aside className="order-summary"><h2>{items.length} ligne(s)</h2>{items.map((item) => <p key={item.id}><span>{item.quantity} x {item.product?.title}</span><strong>{formatPrice(item.subtotal)}</strong></p>)}</aside></div>}</section>
}
export default CheckoutPage
