import { useState } from 'react'
import { videoCourse } from '../data/courses.js'

export default function VideoCourse() {
  const [email, setEmail] = useState('')
  const [notified, setNotified] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setNotified(true)
  }

  return (
    <section className="section soon-section">
      <div className="container soon-inner">
        <div className="soon-visual" aria-hidden="true">
          <div className="soon-screen">
            <span className="soon-play">▶</span>
          </div>
          <span className="badge-soon badge-soon-lg">Coming soon</span>
        </div>

        <span className="eyebrow">{videoCourse.title}</span>
        <h1>Video lessons are on the way.</h1>
        <p className="lead">
          We are recording full walkthroughs of The 12 Tenses — same rules, same
          examples, now explained on screen lesson by lesson.{' '}
          <strong>Coming soon.</strong>
        </p>

        <form className="notify-form" onSubmit={onSubmit} noValidate>
          <label className="sr-only" htmlFor="notify-email">
            Email address
          </label>
          <input
            id="notify-email"
            className={`input${error ? ' invalid' : ''}`}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
              setNotified(false)
            }}
          />
          <button type="submit" className="btn btn-primary btn-lg">
            Notify me
          </button>
        </form>

        {error && (
          <p className="field-error soon-error" role="alert">
            {error}
          </p>
        )}
        {notified && !error && (
          <p className="soon-success" role="status">
            ✓ Thanks — we will email you the moment the video course launches.
          </p>
        )}

        <p className="soon-links">
          Want to start now? <a href="#/course/twelve-tenses">Open The 12 Tenses</a> or{' '}
          <a href="#/register">create a free account</a>.
        </p>
      </div>
    </section>
  )
}
