function AuthForm({
  title,
  fields,
  formData,
  onChange,
  onSubmit,
  submitLabel,
  error,
  footer
}) {
  return (
    <div className="auth-card">
      <div className="auth-copy">
        <span className="pill">Campus Helpdesk</span>
        <h1>{title}</h1>
        <p>Report lost and found items securely with your campus account.</p>
      </div>

      <form className="auth-form" onSubmit={onSubmit}>
        {fields.map((field) => (
          <label key={field.name}>
            <span>{field.label}</span>
            <input
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={onChange}
              required
            />
          </label>
        ))}

        {error ? <p className="error-text">{error}</p> : null}

        <button className="primary-btn" type="submit">
          {submitLabel}
        </button>
      </form>

      <div className="auth-footer">{footer}</div>
    </div>
  );
}

export default AuthForm;

