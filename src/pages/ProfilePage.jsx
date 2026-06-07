import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import FormField from '../components/FormField'
import StatusMessage from '../components/StatusMessage'
import { useAuth } from '../hooks/useAuth'
import { getApiErrorMessage, getValidationErrors } from '../services/api'

function ProfilePage() {
  const { updateProfile, user } = useAuth()
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('info')
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
    setError,
  } = useForm()

  useEffect(() => {
    if (user) {
      reset({
        bio: user.bio ?? '',
        city: user.city ?? '',
        email: user.email ?? '',
        name: user.name ?? '',
        phone: user.phone ?? '',
      })
    }
  }, [reset, user])

  const onSubmit = async (values) => {
    setMessage('')

    const formData = new FormData()
    formData.append('name', values.name)
    formData.append('email', values.email)
    formData.append('city', values.city ?? '')
    formData.append('phone', values.phone ?? '')
    formData.append('bio', values.bio ?? '')

    const image = values.profile_image?.[0]
    if (image) {
      formData.append('profile_image', image)
    }

    try {
      await updateProfile(formData)
      setMessageType('success')
      setMessage('Profil mis a jour.')
    } catch (error) {
      Object.entries(getValidationErrors(error)).forEach(([field, messages]) => {
        setError(field, { message: messages[0] })
      })
      setMessageType('error')
      setMessage(getApiErrorMessage(error))
    }
  }

  return (
    <section className="profile-page">
      <div className="section-heading">
        <p className="eyebrow">Compte</p>
        <h1>Mon profil</h1>
        <p>
          Role actuel : <strong>{user?.role}</strong>
        </p>
      </div>

      <form className="form-card wide" onSubmit={handleSubmit(onSubmit)}>
        <StatusMessage message={message} type={messageType} />
        <div className="form-grid">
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
          <FormField label="Ville" name="city" register={register} />
          <FormField label="Telephone" name="phone" register={register} />
        </div>
        <label className="field" htmlFor="bio">
          <span>Bio</span>
          <textarea id="bio" rows="4" {...register('bio')} />
        </label>
        <label className="field" htmlFor="profile_image">
          <span>Avatar</span>
          <input id="profile_image" type="file" accept="image/*" {...register('profile_image')} />
        </label>
        <button className="primary-button" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Enregistrement...' : 'Mettre a jour'}
        </button>
      </form>
    </section>
  )
}

export default ProfilePage
