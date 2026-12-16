import { useState } from 'react'
import TenseNotes from '../../components/TenseNotes.jsx'
import { getCourse } from '../../data/courses.js'
import { getLessonContent } from '../../data/tenseContent.js'
import { getEnrolled, getProgress, percentOf, setEnrolled, setLessonDone } from '../../lib/auth.js'
import { navigate } from '../../router.js'
import { steps } from './steps.js'
import NotFound from '../NotFound.jsx'

/**
 * TenseLessonPage — one shared "step by step" lesson view used by all 12
 * tense pages in src/pages/courses/ (PresentSimple.jsx, PastContinuous.jsx …).
 *
 * Each lesson follows the course outline:
 *   I.   Form — positive, negative, question (Yes/No + WH), examples + notes
 *   II.  Definitions & Uses — numbered uses with examples
 *        signal words + a "Remember" tip
 * then a prev/next step footer so learners always know what comes next.
 *
 * Content comes from src/data/tenseContent.js (via TenseNotes) and the lesson
 * meta (title, duration, topics) from src/data/courses.js — the same sources
 * the single-page CoursePage uses, so both views always agree.
 */
export default function TenseLessonPage({ lessonN, user }) {
  const course = getCourse('twelve-tenses')
  const [enrolledIds, setEnrolledIds] = useState(() => getEnrolled())
  const [progress, setProgress] = useState(() => getProgress())

  const lesson = course.lessons.find((item) => item.n === lessonN)
  const stepIndex = steps.findIndex((step) => step.n === lessonN)
  const step = steps[stepIndex]

  if (!lesson || !step) return <NotFound />

  const prevStep = steps[stepIndex - 1]
  const nextStep = steps[stepIndex + 1]
  const blocks = getLessonContent(course.id, lessonN)
  const enrolled = enrolledIds.includes(course.id)

  const totalLessons = course.lessons.length
  const doneTicks = Array.isArray(progress[course.id]) ? progress[course.id] : []
  const doneCount = doneTicks.filter((n) => n >= 1 && n <= totalLessons).length
  const done = doneTicks.includes(lessonN)
  const percent = percentOf(doneCount, totalLessons)

  // The final test only unlocks once every lesson has been ticked.
  const studyLessonNs = course.lessons.filter((item) => !item.quizId).map((item) => item.n)
  const allStudied = studyLessonNs.every((n) => doneTicks.includes(n))

  const onEnroll = () => {
    if (!user) {
      navigate('/register')
      return
    }
    setEnrolledIds(setEnrolled(course.id, !enrolled))
  }

  const toggleLesson = (checked) => {
    if (!user) {
      navigate('/register')
      return
    }
    setProgress(setLessonDone(course.id, lessonN, checked))
    if (checked && !enrolled) setEnrolledIds(setEnrolled(course.id, true))
  }

  const prevTitle = prevStep && course.lessons.find((item) => item.n === prevStep.n)?.title
  const nextTitle = nextStep && course.lessons.find((item) => item.n === nextStep.n)?.title

  return (
    <>
      <section className="page-hero course-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="#/course/twelve-tenses">{course.code}</a>
            <span aria-hidden="true">/</span>
            <span>Lesson {lessonN}</span>
          </nav>
          <div className="chip-row">
            <span className="chip chip-light">
              Step {stepIndex + 1} of {steps.length}
            </span>
            <span className="chip chip-light">{step.family}</span>
            <span className="chip chip-light">{lesson.duration}</span>
          </div>
          <h1>
            Lesson {lessonN}: {lesson.title}
          </h1>
          <p className="lead">
            Step {stepIndex + 1} of {steps.length} in The 12 Tenses — learn the form first, then
            the definitions and uses, one tense at a time.
          </p>
          <div className="hero-actions">
            <a href="#/course/twelve-tenses" className="btn btn-light btn-lg">
              Course overview
            </a>
            {!enrolled && (
              <button type="button" className="btn btn-outline-light btn-lg" onClick={onEnroll}>
                {user ? 'Enroll now — free' : 'Sign up to enroll'}
              </button>
            )}
          </div>
          {enrolled && <p className="hero-note">You are enrolled — the lesson is below.</p>}
        </div>
      </section>
<section className="section">
        <div className="container course-reader">
          <div className="course-main">
            <div className="curriculum-progress">
              <div className="progress-line">
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${percent}%` }} />
                </div>
                <span className="progress-num">{percent}%</span>
              </div>
              <p className="curriculum-progress-note">
                {doneCount} of {totalLessons} lessons complete across the course.
              </p>
            </div>

            <h2>In this lesson</h2>
            <ul className="topic-chips">
              {lesson.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>

            {enrolled ? (
              <div className="lesson-content">
                {blocks.length > 0 ? (
                  blocks.map((block, i) => <TenseNotes key={i} block={block} />)
                ) : (
                  <p>No notes are published for this lesson yet.</p>
                )}
              </div>
            ) : (
              <div className="lesson-content">
                <p>
                  Enroll for free to open the lesson notes — form, examples, uses and signal words
                  for the {lesson.title}.
                </p>
                <div className="lesson-card-actions">
                  <button type="button" className="btn btn-sm btn-primary" onClick={onEnroll}>
                    {user ? 'Enroll now — free' : 'Sign up to enroll'}
                  </button>
                </div>
              </div>
            )}

            <div className="card" style={{ padding: '20px 24px', borderRadius: '14px', background: done ? '#f0fdf4' : 'var(--bg-soft)', border: done ? '1px solid #bbf7d0' : '1px solid var(--border)', margin: '24px 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
                <div>
                  <h4 style={{ margin: '0 0 4px', fontSize: '1.05rem', color: done ? '#166534' : 'var(--text-h)' }}>
                    {done ? '✅ Lesson Completed!' : 'Finished studying this lesson?'}
                  </h4>
                  <p style={{ margin: 0, color: done ? '#15803d' : 'var(--muted)', fontSize: '0.9rem' }}>
                    {done
                      ? `Great job! You completed Lesson ${lessonN}: ${lesson.title}.`
                      : 'Mark this lesson as completed to record your learning progress.'}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`btn ${done ? 'btn-ghost' : 'btn-primary'}`}
                    onClick={() => toggleLesson(!done)}
                  >
                    {done ? 'Mark as incomplete' : '✓ Mark as completed'}
                  </button>
                  {done && nextStep && (
                    <a href={`#/lesson/${nextStep.slug}`} className="btn btn-primary">
                      Next lesson: {nextTitle} →
                    </a>
                  )}
                  {done && !nextStep && allStudied && (
                    <a href="#/quiz/final-test-twelve-tenses" className="btn btn-primary">
                      Take Final Exam (20 Questions) →
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="course-nav">
              {prevStep ? (
                <a href={`#/lesson/${prevStep.slug}`} className="course-nav-link">
                  ← {prevTitle}
                </a>
              ) : (
                <a href="#/course/twelve-tenses" className="course-nav-link">
                  ← Course overview
                </a>
              )}
              {nextStep ? (
                <a href={`#/lesson/${nextStep.slug}`} className="course-nav-link course-nav-next">
                  {nextTitle} →
                </a>
              ) : allStudied ? (
                <a
                  href="#/quiz/final-test-twelve-tenses"
                  className="course-nav-link course-nav-next"
                  style={{ fontWeight: 700 }}
                >
                  Final Exam (20 Questions) →
                </a>
              ) : (
                <span
                  className="course-nav-link course-nav-next"
                  title="Finish every lesson before unlocking the final test"
                >
                  Final exam unlocks after all {studyLessonNs.length} lessons
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

