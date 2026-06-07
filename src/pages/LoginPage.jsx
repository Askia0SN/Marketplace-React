import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import StatusMessage from '../components/StatusMessage'
import { useAuth } from '../hooks/useAuth'
import { getApiErrorMessage, getValidationErrors } from '../services/api'

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [message, setMessage] = useState('')
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    setError,
  } = useForm({
    defaultValues: {
      email: 'admin@example.com',
      password: 'secret12',
    },
  })

  const onSubmit = async (values) => {
    setMessage('')

    try {
      await login(values)
      const redirectTo = location.state?.from?.pathname ?? '/products'
      navigate(redirectTo, { replace: true })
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
        <p className="eyebrow">Authentification</p>
        <h1>Connexion</h1>
        <p>Connecte-toi avec un compte buyer, seller ou admin.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
        <StatusMessage message={message} type="error" />
        <FormField
          error={errors.email}
          label="Email"
          name="email"
          register={register}
          rules={{ required: 'Email requis' }}
          type="email"
          required
        />
        <FormField
          error={errors.password}
          label="Mot de passe"
          name="password"
          register={register}
          rules={{ required: 'Mot de passe requis' }}
          type="password"
          required
        />
        <button className="primary-button full-width" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Connexion...' : 'Se connecter'}
        </button>
        <p className="muted">
          Pas encore de compte ? <Link to="/register">Creer un compte</Link>
        </p>
      </form>
    </section>
  )
}

export default LoginPage
