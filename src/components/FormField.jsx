function FormField({ error, label, name, register, rules = {}, type = 'text', ...props }) {
  return (
    <label className="field" htmlFor={name}>
      <span>{label}</span>
      <input id={name} type={type} {...register(name, rules)} {...props} />
      {error && <small className="field-error">{error.message ?? error}</small>}
    </label>
  )
}

export default FormField
