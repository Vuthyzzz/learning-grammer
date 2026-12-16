/**
 * Demo authentication, profile, enrollment + progress storage.
 *
 * NOTE: everything lives in localStorage so the site works without a server.
 * Passwords are stored in plain text here on purpose — this is a front-end demo
 * only and must NOT be used as real authentication.
 */
const USERS_KEY = 'grammarhub:users'
const SESSION_KEY = 'grammarhub:session'
const ENROLLED_KEY = 'grammarhub:enrolled'
const PROGRESS_KEY = 'grammarhub:progress'
const COMPLETED_KEY = 'grammarhub:completed'

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or unavailable — ignore in demo */
  }
}

function sessionOf(user) {
  return {
    name: user.name,
    email: user.email,
    avatar: user.avatar || '',
    joined: user.joined || '',
  }
}

export function registerUser({ name, email, password }) {
  const users = readJson(USERS_KEY, [])
  const normalized = String(email).trim().toLowerCase()

  if (users.some((user) => user.email === normalized)) {
    return { ok: false, error: 'An account with this email already exists.' }
  }

  const user = {
    name: String(name).trim(),
    email: normalized,
    password: String(password),
    avatar: '',
    joined: new Date().toISOString(),
  }
  users.push(user)
  writeJson(USERS_KEY, users)

  const session = sessionOf(user)
  writeJson(SESSION_KEY, session)
  return { ok: true, user: session }
}

export function loginUser({ email, password }) {
  const users = readJson(USERS_KEY, [])
  const normalized = String(email).trim().toLowerCase()
  const found = users.find((user) => user.email === normalized)

  if (!found || found.password !== String(password)) {
    return { ok: false, error: 'Incorrect email or password.' }
  }

  const session = sessionOf(found)
  writeJson(SESSION_KEY, session)
  return { ok: true, user: session }
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY)
}

export function getCurrentUser() {
  return readJson(SESSION_KEY, null)
}

/**
 * Update the signed-in user's display name and/or password.
 * `password` / `currentPassword` are only checked when a new password is given.
 */
export function updateProfile({ name, password, currentPassword }) {
  const session = getCurrentUser()
  if (!session) return { ok: false, error: 'You are not logged in.' }

  const users = readJson(USERS_KEY, [])
  const found = users.find((user) => user.email === session.email)
  if (!found) return { ok: false, error: 'Account not found in this browser.' }

  const nextName = name !== undefined ? String(name).trim() : found.name
  if (nextName.length < 2) {
    return { ok: false, error: 'Display name must be at least 2 characters.' }
  }

  if (password) {
    if (found.password !== String(currentPassword || '')) {
      return { ok: false, error: 'Your current password is incorrect.' }
    }
    if (String(password).length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' }
    }
    found.password = String(password)
  }

  found.name = nextName
  writeJson(USERS_KEY, users)

  const nextSession = sessionOf(found)
  writeJson(SESSION_KEY, nextSession)
  return { ok: true, user: nextSession }
}

/** Save a (resized) avatar data-URL — pass '' to remove the photo. */
export function setAvatar(dataUrl) {
  const session = getCurrentUser()
  if (!session) return { ok: false, error: 'You are not logged in.' }

  const users = readJson(USERS_KEY, [])
  const found = users.find((user) => user.email === session.email)
  if (!found) return { ok: false, error: 'Account not found in this browser.' }

  found.avatar = dataUrl
  writeJson(USERS_KEY, users)

  const nextSession = sessionOf(found)
  writeJson(SESSION_KEY, nextSession)
  return { ok: true, user: nextSession }
}
/* ------------------------------ enrollment ------------------------------ */

export function getEnrolled() {
  return readJson(ENROLLED_KEY, [])
}

export function isEnrolled(courseId) {
  return getEnrolled().includes(courseId)
}

export function setEnrolled(courseId, enrolled) {
  const list = getEnrolled()
  const next = enrolled
    ? [...new Set([...list, courseId])]
    : list.filter((id) => id !== courseId)
  writeJson(ENROLLED_KEY, next)
  return next
}

/* --------------------------- lesson progress --------------------------- */

/**
 * Older builds stored the course-complete flag in the SAME slot as the lesson
 * tick array (`{ completed: true }` object instead of `[1, 2, 3]`). Those
 * objects clobbered the ticks (and crashed `.filter()` on read), so move them
 * to COMPLETED_KEY once and drop them from the progress map.
 */
function repairLegacyProgress(email) {
  const all = readJson(PROGRESS_KEY, {})
  const mine = all[email]
  if (!mine) return

  let changed = false
  for (const [courseId, value] of Object.entries(mine)) {
    if (Array.isArray(value)) continue
    if (value && typeof value === 'object' && value.completed === true) {
      const completedAll = readJson(COMPLETED_KEY, {})
      completedAll[email] = { ...(completedAll[email] || {}), [courseId]: true }
      writeJson(COMPLETED_KEY, completedAll)
    }
    delete mine[courseId]
    changed = true
  }
  if (changed) writeJson(PROGRESS_KEY, all)
}

/** Completed lesson numbers per course for the signed-in user. */
export function getProgress() {
  const session = getCurrentUser()
  if (!session) return {}
  repairLegacyProgress(session.email)
  const all = readJson(PROGRESS_KEY, {})
  const mine = all[session.email] || {}
  // Defensive: only lesson-number arrays belong here (see repairLegacyProgress).
  const clean = {}
  for (const [courseId, value] of Object.entries(mine)) {
    if (Array.isArray(value)) clean[courseId] = value
  }
  return clean
}

/** Mark a lesson complete/incomplete; returns the updated progress map. */
export function setLessonDone(courseId, lessonN, done) {
  const session = getCurrentUser()
  if (!session) return {}
  repairLegacyProgress(session.email)

  const all = readJson(PROGRESS_KEY, {})
  const mine = { ...(all[session.email] || {}) }
  const list = new Set(Array.isArray(mine[courseId]) ? mine[courseId] : [])
  if (done) list.add(lessonN)
  else list.delete(lessonN)

  if (list.size > 0) mine[courseId] = [...list].sort((a, b) => a - b)
  else delete mine[courseId]

  all[session.email] = mine
  writeJson(PROGRESS_KEY, all)
  return mine
}

/** Remove every lesson tick and final-exam result for the signed-in user. */
export function resetProgress() {
  const session = getCurrentUser()
  if (!session) return {}
  const all = readJson(PROGRESS_KEY, {})
  delete all[session.email]
  writeJson(PROGRESS_KEY, all)

  const completed = readJson(COMPLETED_KEY, {})
  delete completed[session.email]
  writeJson(COMPLETED_KEY, completed)
  return {}
}

/** 0–100 percentage of lessons completed for one course. */
export function percentOf(completedLessons, totalLessons) {
  if (!totalLessons) return 0
  return Math.min(100, Math.round((completedLessons / totalLessons) * 100))
}

/** --------------------------- course completion --------------------------- */

/**
 * Whether the signed-in user PASSED the final exam of a course.
 *
 * This is the only thing that may label a course "Completed" — lesson
 * checkboxes never set it, so nobody can tick their way to completion.
 * Stored separately from lesson ticks as { [email]: { [courseId]: true } }.
 */
export function getCourseCompleted(courseId) {
  const session = getCurrentUser()
  if (!session) return false
  repairLegacyProgress(session.email)
  const completed = readJson(COMPLETED_KEY, {})
  return completed[session.email]?.[courseId] === true
}

/**
 * Store (or clear) the "final exam passed" flag for the signed-in user.
 * Only call this after an actual passing score on the course's final exam —
 * lesson progress must never mark a course completed by itself.
 */
export function setCourseCompleted(courseId, completed) {
  const session = getCurrentUser()
  if (!session) return {}
  repairLegacyProgress(session.email)

  const all = readJson(COMPLETED_KEY, {})
  const mine = { ...(all[session.email] || {}) }
  if (completed) mine[courseId] = true
  else delete mine[courseId]

  if (Object.keys(mine).length > 0) all[session.email] = mine
  else delete all[session.email]
  writeJson(COMPLETED_KEY, all)
  return getProgress()
}


