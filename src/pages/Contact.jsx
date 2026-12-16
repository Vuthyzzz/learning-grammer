import { useState } from 'react'

function Field({ label, error, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {error ? <span className="field-error">{error}</span> : null}
    </label>
  )
}

const contactInfo = [
  { icon: '📧', title: 'Email', value: 'hello@grammarhub.study', href: 'mailto:hello@grammarhub.study' },
  { icon: '📞', title: 'Phone', value: '+1 (000) 000-0000', href: 'tel:+10000000000' },
  { icon: '🕒', title: 'Hours', value: 'Mon – Sat, 9:00 – 18:00', href: null },
  { icon: '🌍', title: 'Location', value: 'Online — learners worldwide', href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.'
    if (!form.subject.trim()) next.subject = 'Please add a subject.'
    if (form.message.trim().length < 10)
      next.message = 'Please write at least 10 characters.'

    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>
            Get in <span className="grad">touch</span>
          </h1>
          <p className="lead">
            Questions about a course, a lesson or your account? Send us a message — we
            usually reply within one working day.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Contact information</h2>
            <div className="info-list">
              {contactInfo.map((item) => (
                <div className="info-item" key={item.title}>
                  <span className="info-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    {item.href ? (
                      <a href={item.href}>{item.value}</a>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="info-note">
              <h3>Before you write…</h3>
              <p>
                Course overviews live on the home page under <strong>Courses</strong>, and
                account questions are usually answered on the login and register screens.
              </p>
            </div>
          </div>

          <form className="card contact-form" onSubmit={onSubmit} noValidate>
            <h2>Send us a message</h2>

            {sent && (
              <div className="alert alert-success" role="status">
                Thank you — your message has been sent. We will get back to you soon.
              </div>
            )}

            <div className="field-row">
              <Field label="Your name" error={errors.name}>
                <input
                  className={`input${errors.name ? ' invalid' : ''}`}
                  type="text"
                  name="name"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={update('name')}
                />
              </Field>
              <Field label="Email address" error={errors.email}>
                <input
                  className={`input${errors.email ? ' invalid' : ''}`}
                  type="email"
                  name="email"
                  placeholder="jane@example.com"
                  value={form.email}
                  onChange={update('email')}
                />
              </Field>
            </div>

            <Field label="Subject" error={errors.subject}>
              <input
                className={`input${errors.subject ? ' invalid' : ''}`}
                type="text"
                name="subject"
                placeholder="Question about The 12 Tenses"
                value={form.subject}
                onChange={update('subject')}
              />
            </Field>

            <Field label="Message" error={errors.message}>
              <textarea
                className={`input${errors.message ? ' invalid' : ''}`}
                name="message"
                rows="6"
                placeholder="How can we help?"
                value={form.message}
                onChange={update('message')}
              />
            </Field>

            <button type="submit" className="btn btn-primary btn-lg">
              Send message
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
