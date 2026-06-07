import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import StatusMessage from '../components/StatusMessage'
import { useAuth } from '../hooks/useAuth'
import { getApiErrorMessage, getValidationErrors } from '../services/api'

function RegisterPage() {
  const navigate = useNavigate()
  const { register: createAccount } = useAuth()
  const [message, setMessage] = useState('')
  const {
    formState: { errors, isSubmitting },
    getValues,
    handleSubmit,
    register,
    setError,
  } = useForm({
    defaultValues: {
      role: 'buyer',
    },
  })

  const onSubmit = async (values) => {
    setMessage('')

    try {
      await createAccount(values)
      navigate('/products', { replace: true })
    } catch (error) {
      Object.entries(getValidationErrors(error)).forEach(([field, messages]) => {
        setError(field, { message: messages[0] })
      })
      setMessage(getApiErrorMessage(error))
    }
  }

  return (
    <section className="auth-page">
      <div className="section-heading">
        <p className="eyebrow">Nouveau compte</p>
        <h1>Inscription</h1>
        <p>Choisis un role acheteur ou vendeur pour acceder aux bonnes sections.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
        <StatusMessage message={message} type="error" />
        <FormField
          error={errors.name}
          label="Nom"
          name="name"
          register={register}
          rules={{ required: 'Nom requis' }}
          required
        />
        <FormField
          error={errors.email}
          label="Email"
          name="email"
          register={register}
          rules={{ required: 'Email requis' }}
          type="email"
          required
        />
        <label className="field" htmlFor="role">
          <span>Role</span>
          <select id="role" {...register('role', { required: 'Role requis' })}>
            <option value="buyer">Acheteur</option>
            <option value="seller">Vendeur</option>
          </select>
          {errors.role && <small className="field-error">{errors.role.message}</small>}
        </label>
        <div className="form-grid">
          <FormField label="Ville" name="city" register={register} />
          <FormField label="Telephone" name="phone" register={register} />
        </div>
        <FormField
          error={errors.password}
          label="Mot de passe"
          name="password"
          register={register}
          rules={{
            minLength: { value: 8, message: '8 caracteres minimum' },
            required: 'Mot de passe requis',
          }}
          type="password"
          required
        />
        <FormField
          error={errors.password_confirmation}
          label="Confirmation"
          name="password_confirmation"
          register={register}
          rules={{
            required: 'Confirmation requise',
            validate: (value) =>
              value === getValues('password') || 'Les mots de passe ne correspondent pas',
          }}
          type="password"
          required
        />
        <button className="primary-button full-width" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Creation...' : 'Creer le compte'}
        </button>
        <p className="muted">
          Deja inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </form>
    </section>
  )
}

export default RegisterPage
