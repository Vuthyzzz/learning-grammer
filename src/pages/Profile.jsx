import { useEffect, useRef, useState } from 'react'
import { courses } from '../data/courses.js'
import {
  getCourseCompleted,
  getEnrolled,
  getProgress,
  percentOf,
  resetProgress,
  setAvatar,
  updateProfile,
} from '../lib/auth.js'
import { navigate } from '../router.js'

const MAX_FILE_BYTES = 5 * 1024 * 1024
const AVATAR_SIZE = 256

const STATUS_LABEL = {
  done: 'Completed',
  progress: 'In progress',
  enrolled: 'Enrolled',
  new: 'Not started',
}

function initialsOf(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function alertClass(type) {
  return type === 'error' ? 'alert alert-error' : 'alert alert-success'
}

function statusOf(percent, enrolled, examPassed) {
  // "Completed" requires a passed final exam — lesson ticks alone never count,
  // so nobody can tick their way to a completed course.
  if (examPassed) return 'done'
  if (percent > 0) return 'progress'
  return enrolled ? 'enrolled' : 'new'
}

/** Read a picked image and shrink it to a square JPEG data-URL (keeps localStorage small). */
function fileToAvatar(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file (JPG or PNG).'))
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      reject(new Error('Image must be smaller than 5 MB.'))
      return
    }
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read that file.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Could not load that image.'))
      img.onload = () => {
        const side = Math.min(img.width, img.height)
        const canvas = document.createElement('canvas')
        canvas.width = AVATAR_SIZE
        canvas.height = AVATAR_SIZE
        const ctx = canvas.getContext('2d')
        ctx.drawImage(
          img,
          (img.width - side) / 2,
          (img.height - side) / 2,
          side,
          side,
          0,
          0,
          AVATAR_SIZE,
          AVATAR_SIZE,
        )
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export default function Profile({ user, onUserUpdate, onLogout }) {
  const [tab, setTab] = useState('overview')
  const [progress, setProgress] = useState(() => getProgress())
  const [enrolledIds] = useState(() => getEnrolled())
  const [avatarMsg, setAvatarMsg] = useState(null)
  const fileRef = useRef(null)

  const [nameForm, setNameForm] = useState(user ? user.name : '')
  const [nameMsg, setNameMsg] = useState(null)
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' })
  const [pwErrors, setPwErrors] = useState({})
  const [pwMsg, setPwMsg] = useState(null)
  const [dangerMsg, setDangerMsg] = useState(null)

  // Not signed in → send to the login page.
  useEffect(() => {
    if (!user) navigate('/login')
  }, [user])

  if (!user) return null

  const joinedLabel = user.joined
    ? new Date(user.joined).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'today'

  // Per-course stats derived from stored lesson ticks.
  const rows = courses.map((course) => {
    const total = course.lessons.length
    const ticks = Array.isArray(progress[course.id]) ? progress[course.id] : []
    const done = ticks.filter((n) => n >= 1 && n <= total).length
    const percent = percentOf(done, total)
    const enrolled = enrolledIds.includes(course.id)
    const examPassed = getCourseCompleted(course.id)
    return {
      course,
      total,
      done,
      percent,
      enrolled,
      examPassed,
      status: statusOf(percent, enrolled, examPassed),
    }
  })
  const totalLessons = rows.reduce((sum, row) => sum + row.total, 0)
  const doneLessons = rows.reduce((sum, row) => sum + row.done, 0)
  const overall = percentOf(doneLessons, totalLessons)
  const enrolledCount = rows.filter((row) => row.enrolled).length
  const inProgressCount = rows.filter((row) => row.status === 'progress').length
  const completedCount = rows.filter((row) => row.status === 'done').length
  // ----- profile / avatar handlers -----
  const onPickAvatar = async (event) => {
    const file = event.target.files && event.target.files[0]
    event.target.value = ''
    if (!file) return
    setAvatarMsg(null)
    try {
      const dataUrl = await fileToAvatar(file)
      const result = setAvatar(dataUrl)
      if (!result.ok) {
        setAvatarMsg({ type: 'error', text: result.error })
        return
      }
      onUserUpdate(result.user)
      setAvatarMsg({ type: 'success', text: 'Profile photo updated.' })
    } catch (err) {
      setAvatarMsg({ type: 'error', text: err.message })
    }
  }

  const onRemoveAvatar = () => {
    const result = setAvatar('')
    if (result.ok) {
      onUserUpdate(result.user)
      setAvatarMsg({ type: 'success', text: 'Profile photo removed.' })
    } else {
      setAvatarMsg({ type: 'error', text: result.error })
    }
  }

  const onSaveName = (event) => {
    event.preventDefault()
    const result = updateProfile({ name: nameForm })
    if (!result.ok) {
      setNameMsg({ type: 'error', text: result.error })
      return
    }
    onUserUpdate(result.user)
    setNameMsg({ type: 'success', text: 'Display name saved.' })
  }

  const onSavePassword = (event) => {
    event.preventDefault()
    const errors = {}
    if (!pwForm.current) errors.current = 'Enter your current password.'
    if (pwForm.next.length < 6) errors.next = 'New password must be at least 6 characters.'
    if (pwForm.confirm !== pwForm.next) errors.confirm = 'Passwords do not match.'
    setPwErrors(errors)
    setPwMsg(null)
    if (Object.keys(errors).length > 0) return

    const result = updateProfile({ password: pwForm.next, currentPassword: pwForm.current })
    if (!result.ok) {
      setPwMsg({ type: 'error', text: result.error })
      return
    }
    setPwForm({ current: '', next: '', confirm: '' })
    setPwMsg({ type: 'success', text: 'Password changed successfully.' })
  }

  const onResetProgress = () => {
    const confirmed = window.confirm('Clear every lesson tick and your final-exam results?')
    if (!confirmed) return
    setProgress(resetProgress())
    setDangerMsg({ type: 'success', text: 'Course progress has been reset.' })
  }

  return (
    <>
      <section className="page-hero profile-hero">
        <div className="container">
          <span className="eyebrow">My account</span>
          <h1>Profile &amp; dashboard</h1>
          <p className="lead">
            Your photo, login details and course progress — all in one place.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container profile-layout">
          <aside className="profile-side">
            <div className="profile-card">
              <span className="avatar avatar-lg" aria-hidden={!user.avatar}>
                {user.avatar ? <img src={user.avatar} alt="" /> : initialsOf(user.name)}
              </span>
              <h2 className="profile-name">{user.name}</h2>
              <p className="profile-email">{user.email}</p>
              <div className="chip-row profile-badges">
                <span className="chip">Free plan</span>
                <span className="chip">Joined {joinedLabel}</span>
              </div>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="file-hidden"
                onChange={onPickAvatar}
              />
              <div className="profile-avatar-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => fileRef.current && fileRef.current.click()}
                >
                  Upload photo
                </button>
                {user.avatar && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={onRemoveAvatar}>
                    Remove
                  </button>
                )}
              </div>
              {avatarMsg && <div className={alertClass(avatarMsg.type)}>{avatarMsg.text}</div>}
              <p className="profile-hint">JPG or PNG · resized to 256×256 in your browser.</p>
            </div>

            <div className="profile-card">
              <h3>Account info</h3>
              <dl className="profile-meta">
                <div>
                  <dt>Email</dt>
                  <dd>{user.email}</dd>
                </div>
                <div>
                  <dt>Member since</dt>
                  <dd>{joinedLabel}</dd>
                </div>
                <div>
                  <dt>Enrolled</dt>
                  <dd>
                    {enrolledCount} of {courses.length}{' '}
                    {courses.length === 1 ? 'course' : 'courses'}
                  </dd>
                </div>
                <div>
                  <dt>Lessons done</dt>
                  <dd>
                    {doneLessons} of {totalLessons}
                  </dd>
                </div>
              </dl>
              <button type="button" className="btn btn-ghost btn-block" onClick={onLogout}>
                Log out
              </button>
            </div>
          </aside>
          <div className="profile-main">
            <div className="tabs" role="tablist" aria-label="Profile sections">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'overview'}
                className={`tab${tab === 'overview' ? ' active' : ''}`}
                onClick={() => setTab('overview')}
              >
                Dashboard
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'account'}
                className={`tab${tab === 'account' ? ' active' : ''}`}
                onClick={() => setTab('account')}
              >
                Account settings
              </button>
            </div>

            {tab === 'overview' ? (
              <div className="dash">
                <div className="dash-stats">
                  <div className="dash-stat">
                    <span className="dash-stat-value">{enrolledCount}</span>
                    <span className="dash-stat-label">
                      Enrolled {courses.length === 1 ? 'course' : 'courses'}
                    </span>
                  </div>
                  <div className="dash-stat">
                    <span className="dash-stat-value">{inProgressCount}</span>
                    <span className="dash-stat-label">In progress</span>
                  </div>
                  <div className="dash-stat">
                    <span className="dash-stat-value">{completedCount}</span>
                    <span className="dash-stat-label">Completed</span>
                  </div>
                  <div className="dash-stat">
                    <span className="dash-stat-value">{overall}%</span>
                    <span className="dash-stat-label">Overall progress</span>
                  </div>
                </div>

                <div className="dash-section-head">
                  <h2>Your {courses.length === 1 ? 'course' : 'courses'}</h2>
                  <span className="dash-lessons">
                    {doneLessons} of {totalLessons} lessons complete
                  </span>
                </div>

                <ul className="course-progress-list">
                  {rows.map(({ course, total, done, percent, enrolled, status, examPassed }) => (
                    <li className="course-progress-row" key={course.id}>
                      <div className="course-progress-main">
                        <div className="course-progress-title">
                          <span className="course-code">{course.code}</span>
                          <h3>{course.title}</h3>
                        </div>
                        <span className={`status-pill status-${status}`}>
                          {STATUS_LABEL[status]}
                        </span>
                      </div>
                      <div className="progress-line">
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${percent}%` }} />
                        </div>
                        <span className="progress-num">{percent}%</span>
                      </div>
                      <div className="course-progress-meta">
                        <span>
                          {done} of {total} lessons · {course.level}
                          {percent >= 100 && !examPassed
                            ? ' · all lessons done — pass the final exam'
                            : ''}
                        </span>
                        <a href={`#/course/${course.id}`} className="card-link">
                          {percent >= 100
                            ? 'Review course →'
                            : percent > 0
                              ? 'Continue →'
                              : enrolled
                                ? 'Start course →'
                                : 'View course →'}
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>

                {completedCount === courses.length && (
                  <div className="alert alert-success">
                    🎉 Final exams passed — you have finished every course. Amazing work!
                  </div>
                )}
              </div>
            ) : (
              <div className="settings">
                <form className="card settings-card" onSubmit={onSaveName} noValidate>
                  <h2>Profile information</h2>
                  {nameMsg && <div className={alertClass(nameMsg.type)}>{nameMsg.text}</div>}
                  <label className="field">
                    <span className="field-label">Display name</span>
                    <input
                      className="input"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={nameForm}
                      onChange={(event) => {
                        setNameForm(event.target.value)
                        setNameMsg(null)
                      }}
                    />
                    <span className="field-hint">Shown in the header and on your profile.</span>
                  </label>
                  <label className="field">
                    <span className="field-label">Email address (login)</span>
                    <input className="input" type="email" value={user.email} readOnly />
                    <span className="field-hint">The login email cannot be changed.</span>
                  </label>
                  <button type="submit" className="btn btn-primary">
                    Save changes
                  </button>
                </form>

                <form className="card settings-card" onSubmit={onSavePassword} noValidate>
                  <h2>Change password</h2>
                  {pwMsg && <div className={alertClass(pwMsg.type)}>{pwMsg.text}</div>}
                  <label className="field">
                    <span className="field-label">Current password</span>
                    <input
                      className={`input${pwErrors.current ? ' invalid' : ''}`}
                      type="password"
                      autoComplete="current-password"
                      value={pwForm.current}
                      onChange={(event) => {
                        setPwForm((prev) => ({ ...prev, current: event.target.value }))
                        setPwErrors((prev) => ({ ...prev, current: undefined }))
                      }}
                    />
                    {pwErrors.current && <span className="field-error">{pwErrors.current}</span>}
                  </label>
                  <div className="field-row">
                    <label className="field">
                      <span className="field-label">New password</span>
                      <input
                        className={`input${pwErrors.next ? ' invalid' : ''}`}
                        type="password"
                        autoComplete="new-password"
                        placeholder="At least 6 characters"
                        value={pwForm.next}
                        onChange={(event) => {
                          setPwForm((prev) => ({ ...prev, next: event.target.value }))
                          setPwErrors((prev) => ({ ...prev, next: undefined }))
                        }}
                      />
                      {pwErrors.next && <span className="field-error">{pwErrors.next}</span>}
                    </label>
                    <label className="field">
                      <span className="field-label">Confirm new password</span>
                      <input
                        className={`input${pwErrors.confirm ? ' invalid' : ''}`}
                        type="password"
                        autoComplete="new-password"
                        placeholder="Repeat new password"
                        value={pwForm.confirm}
                        onChange={(event) => {
                          setPwForm((prev) => ({ ...prev, confirm: event.target.value }))
                          setPwErrors((prev) => ({ ...prev, confirm: undefined }))
                        }}
                      />
                      {pwErrors.confirm && <span className="field-error">{pwErrors.confirm}</span>}
                    </label>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Update password
                  </button>
                  <p className="auth-note">
                    Demo site — passwords are stored in plain text in this browser only.
                  </p>
                </form>

                <div className="card settings-card settings-danger">
                  <h2>Reset course progress</h2>
                  <p>
                    Clears every lesson tick and final-exam result on this account — your
                    enrolment is kept. This cannot be undone.
                  </p>
                  {dangerMsg && <div className={alertClass(dangerMsg.type)}>{dangerMsg.text}</div>}
                  <button type="button" className="btn btn-danger" onClick={onResetProgress}>
                    Reset progress
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}



