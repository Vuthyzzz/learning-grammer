import { useEffect, useState } from 'react'
import { courses, getCourse } from '../data/courses.js'
import { getEnrolled, getProgress, percentOf, setEnrolled, setLessonDone, getCourseCompleted } from '../lib/auth.js'
import { steps } from './courses/steps.js'
import { navigate } from '../router.js'
import NotFound from './NotFound.jsx'

/**
 * Course overview page for a single course (#/course/<id>).
 *
 * The whole course is listed here as a card grid — one card per lesson
 * (all 12 tenses + the final test). Each card is generated from the
 * course catalogue (src/data/courses.js) joined with the lesson step
 * order (src/pages/courses/steps.js), so titles, blurbs and topics are
 * never duplicated in this file. Opening a card navigates to that
 * lesson page (#/lesson/<slug>) or, for the test, to #/quiz/<quizId>.
 */
const BEST_KEY = 'grammarhub:quiz-best'

function readBest() {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY)) || {}
  } catch {
    return {}
  }
}

export default function CoursePage({ courseId, user }) {
  const course = getCourse(courseId)
  const [enrolledIds, setEnrolledIds] = useState(() => getEnrolled())
  const [progress, setProgress] = useState(() => getProgress())
  const [notice, setNotice] = useState(null)

  // Auto-dismiss the enrolment confirmation so it never sits on the page.
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 5000)
    return () => clearTimeout(timer)
  }, [notice])

  if (!course) return <NotFound />

  const index = courses.findIndex((item) => item.id === course.id)
  const prev = courses[index - 1]
  const next = courses[index + 1]

  const totalLessons = course.lessons.length
  const doneTicks = Array.isArray(progress[course.id]) ? progress[course.id] : []
  const doneCount = doneTicks.filter((n) => n >= 1 && n <= totalLessons).length
  const percent = percentOf(doneCount, totalLessons)
  const enrolled = enrolledIds.includes(course.id)
  const courseCompleted = getCourseCompleted(course.id)

  const bestScores = readBest()
  const finalTestId = course.lessons.find((item) => item.quizId)?.quizId || 'final-test-twelve-tenses'
  const finalScore = bestScores[finalTestId]
  const finalFailed = finalScore !== undefined && finalScore < 70 && !courseCompleted

  // Lessons that must be studied before the final exam unlocks — the exam
  // lesson itself is excluded (it completes by passing, not by ticking).
  const studyLessonNs = course.lessons.filter((item) => !item.quizId).map((item) => item.n)
  const studiedCount = studyLessonNs.filter((n) => doneTicks.includes(n)).length
  const allStudied = studiedCount === studyLessonNs.length

  // Lesson number -> step (slug/family) from the lesson page registry.
  const stepByN = new Map(steps.map((step) => [step.n, step]))

  const onEnroll = () => {
    if (!user) {
      navigate('/register')
      return
    }
    const joining = !enrolled
    setEnrolledIds(setEnrolled(course.id, joining))
    setNotice(
      joining
        ? {
            type: 'success',
            text: `Enrolled successfully in ${course.code} — all ${totalLessons} lessons are now unlocked.`,
          }
        : { type: 'info', text: `You have left ${course.code}. Your progress has been saved.` },
    )
  }

  const toggleLesson = (lessonN, done) => {
    if (!user) {
      navigate('/register')
      return
    }
    setProgress(setLessonDone(course.id, lessonN, done))
    if (done && !enrolled) setEnrolledIds(setEnrolled(course.id, true))
  }

  return (
    <>
      <section className="page-hero course-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            <span>{course.code}</span>
          </nav>
          <div className="chip-row">
            <span className="chip chip-light">{course.level}</span>
            <span className="chip chip-light">{course.duration}</span>
          </div>
          <h1>
            {course.code}: {course.title}
          </h1>
          <p className="lead">{course.summary}</p>
          <div className="hero-actions">
            <button type="button" className="btn btn-light btn-lg" onClick={onEnroll}>
              {enrolled ? 'Enrolled ✓' : user ? 'Enroll now — free' : 'Sign up to enroll'}
            </button>
            <a href="#/" className="btn btn-outline-light btn-lg">
              Back to home
            </a>
          </div>
          {enrolled && (
            <p className="hero-note">You are enrolled — start with lesson 1 below.</p>
          )}

          {notice && (
            <div
              className={`alert ${notice.type === 'info' ? 'alert-info' : 'alert-success'}`}
              role="status"
            >
              {notice.type === 'success' ? '🎉 ' : ''}
              {notice.text}
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container course-reader">
          <div className="course-main">
            <h2>About this course</h2>
            <p>{course.description}</p>
            <ul className="check-list course-outcomes">
              {course.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>

            <div className="curriculum-progress">
              <div className="progress-line">
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${percent}%` }} />
                </div>
                <span className="progress-num">{percent}%</span>
              </div>
              <p className="curriculum-progress-note">
                {doneCount} of {totalLessons} lessons complete — open any lesson below to study
                step by step.
              </p>
            </div>




            {/* Course completion rules when still studying */}
            {!allStudied && (
              <div className="card" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '18px 22px', borderRadius: '14px', margin: '20px 0' }}>
                <span className="pill" style={{ background: '#e0f2fe', color: '#0369a1', marginBottom: '8px', display: 'inline-block' }}>
                  COURSE COMPLETION RULES
                </span>
                <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem', color: '#0f172a' }}>How to complete this course:</h3>
                <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  1. Study and complete all <strong>{studyLessonNs.length} lessons</strong> below ({studiedCount}/{studyLessonNs.length} done).<br />
                  2. After completing all lessons, take the locked <strong>20-Question Final Exam</strong>.<br />
                  3. <strong>Score 70% or higher (14 of 20)</strong> to complete the course. If you do not pass, you must <strong>go back to learn again</strong>!
                </p>
              </div>
            )}

            {/* When all lessons studied but final exam not passed */}
            {allStudied && !courseCompleted && finalFailed && (
              <div className="card" style={{ background: '#fef2f2', border: '1px solid #fecaca', padding: '24px', borderRadius: '16px', margin: '24px 0' }}>
                <span className="pill" style={{ background: '#fee2e2', color: '#b91c1c', marginBottom: '10px', display: 'inline-block' }}>
                  FINAL EXAM NOT PASSED (SCORE: {finalScore}%)
                </span>
                <h2 style={{ color: '#991b1b', margin: '0 0 8px' }}>❌ Not Passed — Go Back to Learn Again</h2>
                <p style={{ color: '#7f1d1d', margin: '0 0 10px', lineHeight: 1.6 }}>
                  You scored <strong>{finalScore}%</strong> on your last final exam attempt. Pass mark is <strong>70% (14 of 20)</strong>.
                  <strong> A course cannot be marked complete until you pass the final exam!</strong>
                </p>
                <p style={{ color: '#991b1b', margin: '0 0 16px', lineHeight: 1.6 }}>
                  Please review the lessons below to learn again, study the grammar rules and examples, then retake the final exam to complete the course.
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <a href="#/lesson/present-simple" className="btn btn-primary">
                    📚 Go to learn again (Lesson 1)
                  </a>
                  <a href="#/quiz/final-test-twelve-tenses" className="btn btn-ghost" style={{ border: '1px solid #fca5a5' }}>
                    🔄 Retake final exam (20 Questions)
                  </a>
                </div>
              </div>
            )}

            {/* When all lessons studied and ready for final exam */}
            {allStudied && !courseCompleted && !finalFailed && (
              <div className="lesson-courses">
                <div className="lesson-courses-header">
                  <span className="lesson-courses-badge">FINAL EXAM UNLOCKED</span>
                  <h2>Ready for the final exam?</h2>
                  <p>
                    You have completed all {studyLessonNs.length} lessons. Take the
                    20-question exam to test your knowledge. Pass mark: 70% (14 of 20).
                  </p>
                </div>
                <div className="lesson-courses-grid">
                  <article className="lesson-course-card">
                    <div className="lesson-card-content">
                      <span className="lesson-card-label">20 QUESTIONS</span>
                      <h3>The Twelve Tenses Final Exam</h3>
                      <p>
                        All twelve tenses, 20 questions, instant feedback and
                        explanations. Score 70% or more to pass and complete the course.
                      </p>
                      <div className="lesson-card-actions">
                        <a href="#/quiz/final-test-twelve-tenses" className="lesson-enroll-btn">
                          Take the final exam (20 Questions) <span>→</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            )}

            {/* Course completed confirmation */}
            {courseCompleted && (
              <div className="card" style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '24px', borderRadius: '16px', margin: '24px 0' }}>
                <span className="pill" style={{ background: '#dcfce7', color: '#16a34a', marginBottom: '10px', display: 'inline-block' }}>
                  COURSE COMPLETED ✓
                </span>
                <h2 style={{ color: '#166534', margin: '0 0 8px' }}>🎉 Congratulations! Course Completed!</h2>
                <p style={{ color: '#15803d', margin: '0 0 16px', lineHeight: 1.6 }}>
                  You passed the 20-question final exam{finalScore !== undefined ? ` with a score of ${finalScore}%` : ''} and completed {course.code}. Great work!
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <a href="#/profile" className="btn btn-primary">
                    View profile dashboard
                  </a>
                  <a href="#/quiz/final-test-twelve-tenses" className="btn btn-ghost">
                    Retake final exam
                  </a>
                </div>
              </div>
            )}
            <div className="lesson-courses">
              <div className="lesson-courses-header">
                <span className="lesson-courses-badge">COURSE LESSONS</span>

                <h2>Learn English Tenses</h2>

                <p>
                  Learn each tense step by step with grammar forms, examples, practice, and quizzes.
                </p>
              </div>

              <div className="lesson-courses-grid">
                {course.lessons.map((lesson) => {
                  const step = stepByN.get(lesson.n)
                  const href = lesson.quizId
                    ? `#/quiz/${lesson.quizId}`
                    : `#/lesson/${step ? step.slug : lesson.n}`
                  const done = doneTicks.includes(lesson.n)

                  return (
                    <article className="lesson-course-card" key={lesson.n}>
                      <div className="lesson-card-number">
                        {String(lesson.n).padStart(2, '0')}
                      </div>

                      <div className="lesson-card-content">
                        <span className="lesson-card-label">
                          {lesson.quizId ? 'FINAL EXAM' : `TENSE ${String(lesson.n).padStart(2, '0')}`}
                        </span>

                        <h3>{lesson.title}</h3>

                        <p>{lesson.blurb}</p>

                        <h4>What you will learn</h4>

                        <ul>
                          {lesson.topics.map((topic) => (
                            <li key={topic}>
                              <span>✓</span>
                              {topic}
                            </li>
                          ))}
                        </ul>

                        <div className="lesson-card-actions">
                          <label
                            className="lesson-check"
                            title={
                              lesson.quizId
                                ? 'The exam lesson completes itself when you pass the final exam'
                                : undefined
                            }
                          >
                            <input
                              type="checkbox"
                              checked={done}
                              disabled={Boolean(lesson.quizId)}
                              onChange={(event) => toggleLesson(lesson.n, event.target.checked)}
                            />
                            {done
                              ? 'Completed ✓'
                              : lesson.quizId
                                ? 'Pass 20-Q exam to complete'
                                : 'Mark as complete'}
                          </label>
                        </div>

                        {lesson.quizId && !allStudied ? (
                          <span
                            className="lesson-enroll-btn lesson-enroll-btn-locked"
                            aria-disabled="true"
                          >
                            🔒 Finish all 12 lessons to unlock
                          </span>
                        ) : (
                          <a
                            className="lesson-enroll-btn"
                            href={href}
                            style={lesson.quizId && courseCompleted ? { background: '#16a34a' } : undefined}
                          >
                            {lesson.quizId
                              ? courseCompleted
                                ? 'Review final exam'
                                : finalFailed
                                  ? 'Retake final exam (20 Qs)'
                                  : 'Take the final exam (20 Qs)'
                              : done
                                ? 'Review lesson'
                                : 'Open lesson'} <span>→</span>
                          </a>
                        )}
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
            <div className="course-nav">
              {prev ? (
                <a href={`#/course/${prev.id}`} className="course-nav-link">
                  ← {prev.code}
                </a>
              ) : (
                <span />
              )}
              {next ? (
                <a href={`#/course/${next.id}`} className="course-nav-link course-nav-next">
                  {next.code} →
                </a>
              ) : (
                <a href="#/videos" className="course-nav-link course-nav-next">
                  Course Video (soon) →
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

