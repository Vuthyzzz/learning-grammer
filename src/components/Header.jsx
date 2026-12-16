import { useEffect, useRef, useState } from 'react'
import { courses, videoCourse } from '../data/courses.js'
import { quizzes } from '../data/quizzes.js'
import { isActive, useRoute } from '../router.js'

function NavLink({ to, path, children }) {
  const active = isActive(path, to)
  return (
    <a
      href={`#${to}`}
      className={`nav-link${active ? ' active' : ''}`}
      aria-current={active ? 'page' : undefined}
    >
      {children}
    </a>
  )
}

function initialsOf(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Header({ user, onLogout }) {
  const path = useRoute()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [courseOpen, setCourseOpen] = useState(false)
  const [quizOpen, setQuizOpen] = useState(false)
  const [prevPath, setPrevPath] = useState(path)
  const courseRef = useRef(null)
  const quizRef = useRef(null)

  // Close menus whenever the route changes (adjusted during render).
  if (prevPath !== path) {
    setPrevPath(path)
    setMobileOpen(false)
    setCourseOpen(false)
    setQuizOpen(false)
  }

  // Close the dropdowns when clicking (or tapping) outside of them.
  useEffect(() => {
    const onPointerDown = (event) => {
      if (courseRef.current && !courseRef.current.contains(event.target)) {
        setCourseOpen(false)
      }
      if (quizRef.current && !quizRef.current.contains(event.target)) {
        setQuizOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])

  const courseActive = path.startsWith('/course') || path === '/videos'
  const quizActive = path.startsWith('/quiz')

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#/" className="brand" aria-label="GrammarHub — go to home page">
          <span className="brand-mark" aria-hidden="true">
            Aa
          </span>
          <span className="brand-name">
            Grammar<span className="brand-accent">Hub</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" path={path}>
            Home
          </NavLink>
          <NavLink to="/about" path={path}>
            About
          </NavLink>

          <div
            className={`nav-item has-dropdown${courseOpen ? ' open' : ''}`}
            ref={courseRef}
            onMouseEnter={() => setCourseOpen(true)}
            onMouseLeave={() => setCourseOpen(false)}
            onFocus={() => setCourseOpen(true)}
          >
            <button
              type="button"
              className={`nav-link nav-button${courseActive ? ' active' : ''}`}
              aria-haspopup="menu"
              aria-expanded={courseOpen}
              onClick={() => setCourseOpen((open) => !open)}
            >
              Course
              <svg className="chevron" viewBox="0 0 12 8" aria-hidden="true">
                <path
                  d="M1 1.5 6 6.5 11 1.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="dropdown" role="menu">
              <p className="dropdown-label">Courses</p>
              {courses.map((course) => {
                const active = path === `/course/${course.id}` || path.startsWith(`/course/${course.id}/`)
                return (
                  <a
                    key={course.id}
                    href={`#/course/${course.id}`}
                    className={`dropdown-item${active ? ' active' : ''}`}
                    role="menuitem"
                    onMouseDown={(event) => {
                      // Keep the dropdown open after a click (touch / mobile)
                      // so the user can confirm the destination before navigating.
                      event.preventDefault()
                      setCourseOpen(true)
                    }}
                  >
                    <span className="dropdown-item-code">{course.code}</span>
                    <span className="dropdown-item-text">
                      <span className="dropdown-item-title">{course.title}</span>
                      <span className="dropdown-item-level">{course.level}</span>
                    </span>
                    {active && <span className="dropdown-item-check" aria-hidden="true">âœ“</span>}
                  </a>
                )
              })}
              <span className="dropdown-divider" />
              <a href="#/videos" className={`dropdown-item${path === '/videos' ? ' active' : ''}`} role="menuitem">
                <span className="dropdown-item-text">
                  <span className="dropdown-item-title">{videoCourse.title}</span>
                  <span className="dropdown-item-level">{videoCourse.tagline}</span>
                </span>
                <span className="badge-soon">Coming soon</span>
                {path === '/videos' && <span className="dropdown-item-check" aria-hidden="true">âœ“</span>}
              </a>
            </div>
          </div>

          <div
            className={`nav-item has-dropdown${quizOpen ? ' open' : ''}`}
            ref={quizRef}
            onMouseEnter={() => setQuizOpen(true)}
            onMouseLeave={() => setQuizOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-button${quizActive ? ' active' : ''}`}
              aria-haspopup="menu"
              aria-expanded={quizOpen}
              onClick={() => setQuizOpen((open) => !open)}
            >
              Quiz
              <svg className="chevron" viewBox="0 0 12 8" aria-hidden="true">
                <path
                  d="M1 1.5 6 6.5 11 1.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="dropdown" role="menu">
              <p className="dropdown-label">Quizzes</p>
              {quizzes.map((quiz) => {
                const active = path === `/quiz/${quiz.id}` || path.startsWith(`/quiz/${quiz.id}/`)
                return (
                  <a
                    key={quiz.id}
                    href={`#/quiz/${quiz.id}`}
                    className={`dropdown-item${active ? ' active' : ''}`}
                    role="menuitem"
                    onMouseDown={(event) => {
                      // Keep the dropdown open after a click (touch / mobile)
                      // so the user can confirm the destination before navigating.
                      event.preventDefault()
                      setQuizOpen(true)
                    }}
                  >
                    <span className="dropdown-item-code">{quiz.code}</span>
                    <span className="dropdown-item-text">
                      <span className="dropdown-item-title">{quiz.title}</span>
                      <span className="dropdown-item-level">{quiz.blurb}</span>
                    </span>
                    {active && <span className="dropdown-item-check" aria-hidden="true">âœ“</span>}
                  </a>
                )
              })}
            </div>
          </div>

          <NavLink to="/contact" path={path}>
            Contact
          </NavLink>
        </nav>

        <div className="header-actions">
          {user ? (
            <>
              <a
                href="#/profile"
                className="user-chip"
                title={`${user.name} — open your profile`}
              >
                <span className="avatar" aria-hidden="true">
                  {user.avatar ? <img src={user.avatar} alt="" /> : initialsOf(user.name)}
                </span>
                <span className="user-name">{user.name.split(' ')[0]}</span>
              </a>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <a href="#/login" className="btn btn-ghost btn-sm">
                Login
              </a>
              <a href="#/register" className="btn btn-primary btn-sm">
                Register
              </a>
            </>
          )}
        </div>

        <button
          type="button"
          className={`hamburger${mobileOpen ? ' open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-nav">
          <div className="container mobile-nav-inner">
            <NavLink to="/" path={path}>
              Home
            </NavLink>
            <NavLink to="/about" path={path}>
              About
            </NavLink>

            <p className="mobile-group-label">Course</p>
            {courses.map((course) => (
              <a
                key={course.id}
                href={`#/course/${course.id}`}
                className={`nav-link mobile-sub${path === `/course/${course.id}` ? ' active' : ''}`}
              >
                {course.code} <span className="muted-inline">· {course.level}</span>
              </a>
            ))}
            <a
              href="#/videos"
              className={`nav-link mobile-sub${path === '/videos' ? ' active' : ''}`}
            >
              Course Video <span className="badge-soon">Coming soon</span>
            </a>

            <p className="mobile-group-label">Quiz</p>
            {quizzes.map((quiz) => (
              <a
                key={quiz.id}
                href={`#/quiz/${quiz.id}`}
                className={`nav-link mobile-sub${path === `/quiz/${quiz.id}` ? ' active' : ''}`}
              >
                {quiz.title}
              </a>
            ))}

            <NavLink to="/contact" path={path}>
              Contact
            </NavLink>

            <div className="mobile-actions">
              {user ? (
                <>
                  <a href="#/profile" className="user-chip" title="Open your profile">
                    <span className="avatar" aria-hidden="true">
                      {user.avatar ? <img src={user.avatar} alt="" /> : initialsOf(user.name)}
                    </span>
                    <span className="user-name">{user.name}</span>
                  </a>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={onLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <a href="#/login" className="btn btn-ghost btn-sm">
                    Login
                  </a>
                  <a href="#/register" className="btn btn-primary btn-sm">
                    Register
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
