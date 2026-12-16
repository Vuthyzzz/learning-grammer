import { useState } from 'react'
import { registerUser } from '../lib/auth.js'
import { navigate } from '../router.js'

const empty = { name: '', email: '', password: '', confirm: '' }

export default function Register({ onAuth }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const next = {}

    if (form.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.'
    if (form.password.length < 6)
      next.password = 'Password must be at least 6 characters.'
    if (form.confirm !== form.password) next.confirm = 'Passwords do not match.'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    const result = registerUser(form)
    if (!result.ok) {
      setErrors({ email: result.error })
      return
    }
    onAuth(result.user)
    navigate('/profile')
  }

  return (
    <section className="section auth-section">
      <div className="container auth-grid">
        <div className="auth-aside">
          <span className="eyebrow">Get started</span>
          <h1>Create your free account.</h1>
          <p>
            Registration takes less than a minute and unlocks every lesson on the site —
            start with The 12 Tenses and work step by step.
          </p>
          <ul className="check-list">
            <li>The 12 Tenses: 13 lessons, step by step</li>
            <li>Enroll and track your progress lesson by lesson</li>
            <li>No credit card, no subscription</li>
          </ul>
          <p className="auth-alt">
            Already registered? <a href="#/login">Login instead</a>
          </p>
        </div>

        <form className="card auth-card" onSubmit={onSubmit} noValidate>
          <h2>Register</h2>

          <label className="field">
            <span className="field-label">Full name</span>
            <input
              className={`input${errors.name ? ' invalid' : ''}`}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Jane Doe"
              value={form.name}
              onChange={update('name')}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>

          <label className="field">
            <span className="field-label">Email address</span>
            <input
              className={`input${errors.email ? ' invalid' : ''}`}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={update('email')}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>

          <div className="field-row">
            <label className="field">
              <span className="field-label">Password</span>
              <input
                className={`input${errors.password ? ' invalid' : ''}`}
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={update('password')}
              />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </label>

            <label className="field">
              <span className="field-label">Confirm password</span>
              <input
                className={`input${errors.confirm ? ' invalid' : ''}`}
                type="password"
                name="confirm"
                autoComplete="new-password"
                placeholder="Repeat password"
                value={form.confirm}
                onChange={update('confirm')}
              />
              {errors.confirm && <span className="field-error">{errors.confirm}</span>}
            </label>
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-block">
            Create account
          </button>

          <p className="auth-note">
            Demo site — accounts are stored only in your browser (localStorage) and are
            never sent anywhere.
          </p>
        </form>
      </div>
    </section>
  )
}
