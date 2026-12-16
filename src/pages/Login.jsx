import { useState } from 'react'
import { loginUser } from '../lib/auth.js'
import { navigate } from '../router.js'

export default function Login({ onAuth }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setError('')
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.')
      return
    }
    const result = loginUser(form)
    if (!result.ok) {
      setError(result.error)
      return
    }
    onAuth(result.user)
    navigate('/profile')
  }

  return (
    <section className="section auth-section">
      <div className="container auth-grid">
        <div className="auth-aside">
          <span className="eyebrow">Welcome back</span>
          <h1>Continue your grammar study.</h1>
          <p>
            Log in to pick up where you left off — your enrolled course and progress are
            remembered in this browser.
          </p>
          <ul className="check-list">
            <li>Open all 13 lessons of The 12 Tenses</li>
            <li>See your enrolled lessons at a glance</li>
            <li>Free — always</li>
          </ul>
          <p className="auth-alt">
            New here? <a href="#/register">Create a free account</a>
          </p>
        </div>

        <form className="card auth-card" onSubmit={onSubmit} noValidate>
          <h2>Login</h2>

          {error && (
            <div className="alert alert-error" role="alert">
              {error}
            </div>
          )}

          <label className="field">
            <span className="field-label">Email address</span>
            <input
              className="input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={update('email')}
            />
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <input
              className="input"
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="current-password"
              placeholder="Your password"
              value={form.password}
              onChange={update('password')}
            />
          </label>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
            />
            Show password
          </label>

          <button type="submit" className="btn btn-primary btn-lg btn-block">
            Login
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
