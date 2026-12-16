import { useState } from 'react'
import { getCourse } from '../data/courses.js'
import { getQuiz } from '../data/quizzes.js'
import { getProgress, setCourseCompleted, setLessonDone } from '../lib/auth.js'
import NotFound from './NotFound.jsx'

const BEST_KEY = 'grammarhub:quiz-best'

function readBest() {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY)) || {}
  } catch {
    return {}
  }
}

export default function QuizPage({ quizId }) {
  const quiz = getQuiz(quizId)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(() => (quiz ? quiz.questions.map(() => null) : []))
  const [submitted, setSubmitted] = useState(false)
  const [best, setBest] = useState(() => readBest())

  if (!quiz) return <NotFound />

  const course = quiz.courseId ? getCourse(quiz.courseId) : null
  // Study lessons = every lesson except the exam itself.
  const studyLessons = course ? course.lessons.filter((item) => !item.quizId) : []
  const ticks = quiz.courseId ? (getProgress()[quiz.courseId] || []) : []
  const lessonsDone =
    studyLessons.length > 0 && studyLessons.every((item) => ticks.includes(item.n))
  // The final exam stays locked until every lesson has been ticked, so it
  // cannot be taken (or passed) without studying the course first.
  const locked = quiz.courseFinal === true && !lessonsDone

  const questions = quiz.questions
  const total = questions.length
  const correct = questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0)
  const percent = Math.round((correct / total) * 100)
  const passed = percent >= quiz.pass
  const selected = answers[step]

  const pick = (optionIndex) => {
    if (submitted) return
    setAnswers((prev) => prev.map((value, i) => (i === step ? optionIndex : value)))
  }

  const submit = () => {
    setSubmitted(true)
    if (percent > (best[quiz.id] ?? -1)) {
      const next = { ...best, [quiz.id]: percent }
      try {
        localStorage.setItem(BEST_KEY, JSON.stringify(next))
      } catch {
        /* storage unavailable — best score is a nice-to-have */
      }
      setBest(next)
    }
    // Only the course's FINAL exam may mark it completed — and only on a pass.
    if (quiz.courseFinal && course) {
      const examLesson = course.lessons.find((item) => item.quizId === quiz.id)
      if (percent >= quiz.pass) {
        try {
          setCourseCompleted(course.id, true)
          // Tick the exam lesson itself so the progress line can reach 100%.
          if (examLesson) setLessonDone(course.id, examLesson.n, true)
        } catch {
          /* storage error — completion tracking is a nice-to-have */
        }
      } else {
        try {
          // If failed, make sure course completion is NOT granted
          setCourseCompleted(course.id, false)
          if (examLesson) setLessonDone(course.id, examLesson.n, false)
        } catch {
          /* storage error */
        }
      }
    }
  }

  const retake = () => {
    setAnswers(questions.map(() => null))
    setStep(0)
    setSubmitted(false)
  }

  return (
    <>
      <section className="page-hero quiz-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Quiz</span>
            <span aria-hidden="true">/</span>
            <span>{quiz.code}</span>
          </nav>
          <div className="chip-row">
            <span className="chip chip-light">{total} questions</span>
            <span className="chip chip-light">Pass mark {quiz.pass}%</span>
            {best[quiz.id] !== undefined && (
              <span className="chip chip-light">Best: {best[quiz.id]}%</span>
            )}
          </div>
          <h1>{quiz.title}</h1>
          <p className="lead">{quiz.blurb}</p>
        </div>
      </section>

      <section className="section">
        <div className="container quiz-wrap">
          {locked ? (
            <div className="card quiz-card quiz-locked">
              <h2>🔒 The final exam is locked</h2>
              <p>
                <strong>A course cannot be marked complete until learning is completed!</strong> Please study all{' '}
                {studyLessons.length} lessons first — open each lesson, study the notes and examples, and complete
                each lesson. After that you can take the {total}-question final exam (pass mark {quiz.pass}%).
              </p>
              <p className="quiz-hint">
                Learning progress:{' '}
                {studyLessons.filter((item) => ticks.includes(item.n)).length} of{' '}
                {studyLessons.length} lessons completed
              </p>
              <div className="quiz-actions">
                <a href={`#/course/${quiz.courseId}`} className="btn btn-primary">
                  Go to course lessons to learn
                </a>
              </div>
            </div>
          ) : !submitted ? (
            <div className="quiz-card card">
              <div className="quiz-meta">
                <span>
                  Question {step + 1} of {total}
                </span>
                <div className="quiz-dots" aria-hidden="true">
                  {questions.map((q, i) => (
                    <span
                      key={q.q}
                      className={`quiz-dot${i === step ? ' current' : ''}${
                        answers[i] !== null ? ' done' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h2 className="quiz-question">{questions[step].q}</h2>

              <div className="quiz-options">
                {questions[step].options.map((option, i) => (
                  <button
                    key={option}
                    type="button"
                    className={`quiz-option${selected === i ? ' selected' : ''}`}
                    aria-pressed={selected === i}
                    onClick={() => pick(i)}
                  >
                    <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
                    <span>{option}</span>
                  </button>
                ))}
              </div>

              <div className="quiz-nav">
                <button
                  type="button"
                  className="btn btn-ghost"
                  disabled={step === 0}
                  onClick={() => setStep(step - 1)}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={selected === null}
                  onClick={() => (step === total - 1 ? submit() : setStep(step + 1))}
                >
                  {step === total - 1 ? 'Submit test' : 'Next question →'}
                </button>
              </div>
              {selected === null && <p className="quiz-hint">Pick an answer to continue.</p>}
            </div>
          ) : (
            <>
              <div className="card quiz-result">
                <span className={`quiz-score${passed ? ' pass' : ' fail'}`}>{percent}%</span>
                <div className="quiz-result-text">
                  {quiz.courseFinal ? (
                    passed ? (
                      <>
                        <span className="pill" style={{ background: '#dcfce7', color: '#16a34a', marginBottom: '10px', display: 'inline-block' }}>
                          COURSE COMPLETED ✓
                        </span>
                        <h2>🎉 Well done — You Passed!</h2>
                        <p>
                          You answered {correct} of {total} questions correctly ({percent}%). Pass mark is {quiz.pass}%.
                          You have successfully completed <strong>{course ? course.code : 'the course'}</strong>!
                        </p>
                        <div className="quiz-actions">
                          {quiz.courseId && (
                            <a href={`#/course/${quiz.courseId}`} className="btn btn-primary">
                              View completed course
                            </a>
                          )}
                          <a href="#/profile" className="btn btn-ghost">
                            Profile dashboard
                          </a>
                          <button type="button" className="btn btn-ghost" onClick={retake}>
                            Retake test
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="pill" style={{ background: '#fee2e2', color: '#b91c1c', marginBottom: '10px', display: 'inline-block' }}>
                          COURSE NOT COMPLETED
                        </span>
                        <h2>❌ Not Passed — Go Back to Learn Again</h2>
                        <p>
                          You answered {correct} of {total} questions correctly ({percent}%). The pass mark is {quiz.pass}% (14 of {total}).
                        </p>
                        <p style={{ color: 'var(--muted)', marginTop: '8px', marginBottom: '16px', lineHeight: 1.6 }}>
                          Course completion is locked until you pass this test. Please go back to learn the lessons again, review the rules and examples, and retake the final exam when you are ready.
                        </p>
                        <div className="quiz-actions">
                          {quiz.courseId && (
                            <a href={`#/course/${quiz.courseId}`} className="btn btn-primary">
                              📚 Go to learn again (Review lessons)
                            </a>
                          )}
                          <button type="button" className="btn btn-ghost" onClick={retake}>
                            🔄 Retake test
                          </button>
                        </div>
                      </>
                    )
                  ) : (
                    <>
                      <h2>{passed ? 'Well done — you passed!' : 'Not quite — try again'}</h2>
                      <p>
                        You answered {correct} of {total} questions correctly (pass mark {quiz.pass}
                        %). Best score: {best[quiz.id]}%.
                      </p>
                      <div className="quiz-actions">
                        <button type="button" className="btn btn-primary" onClick={retake}>
                          Retake test
                        </button>
                        {quiz.courseId && (
                          <a href={`#/course/${quiz.courseId}`} className="btn btn-ghost">
                            Back to course
                          </a>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="card quiz-review">
                <h2>Answer review</h2>
                <ol>
                  {questions.map((q, i) => {
                    const mine = answers[i]
                    const ok = mine === q.answer
                    return (
                      <li key={q.q} className={ok ? 'ok' : 'bad'}>
                        <p className="quiz-review-q">
                          <span className="quiz-review-mark">{ok ? '✓' : '✕'}</span> {q.q}
                        </p>
                        <p className="quiz-review-answers">
                          Your answer: <strong>{mine === null ? '—' : q.options[mine]}</strong>
                          {!ok && (
                            <>
                              {' '}
                              · Correct: <strong>{q.options[q.answer]}</strong>
                            </>
                          )}
                        </p>
                        <p className="quiz-why">{q.why}</p>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}

