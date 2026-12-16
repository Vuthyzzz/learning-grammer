import { courses, stats, videoCourse } from '../data/courses.js'

const benefits = [
  {
    icon: '💬',
    title: 'Speak with confidence',
    text: 'When you know how sentences work, you stop translating in your head and start talking naturally.',
  },
  {
    icon: '✍️',
    title: 'Write clearly',
    text: 'Grammar is what makes writing readable — correct tense, correct agreement, correct punctuation.',
  },
  {
    icon: '🎓',
    title: 'Ace your exams',
    text: 'Error correction, transformation and comprehension tasks all come down to grammar you can apply.',
  },
  {
    icon: '💼',
    title: 'Study & work anywhere',
    text: 'Emails, applications, interviews — strong grammar is the fastest way to look professional.',
  },
]

export default function Home() {
  const scrollToCourses = () => {
    const el = document.getElementById('courses')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const topics = [
    { icon: '🧩', title: 'Parts of Speech', text: 'Nouns, verbs, adjectives, adverbs, prepositions, conjunctions, pronouns and determiners.' },
    { icon: '⏳', title: 'Tenses & Time', text: 'Past, present and future — simple, continuous, perfect and perfect continuous forms.' },
    { icon: '🏗️', title: 'Sentence Structure', text: 'Subjects, predicates, word order, statements, questions and negative sentences.' },
    { icon: '🤝', title: 'Subject–Verb Agreement', text: 'Matching singular and plural subjects with the right verb form, every time.' },
    { icon: '✍️', title: 'Punctuation & Mechanics', text: 'Commas, apostrophes, capital letters and the marks that hold sentences together.' },
    { icon: '🔗', title: 'Clauses & Conditionals', text: 'Relative clauses, reported speech, and the if-sentences for real and unreal ideas.' },
  ]

  const steps = [
    { n: '1', title: 'Create a free account', text: 'Register in under a minute — no credit card, no hidden fees.' },
    { n: '2', title: 'Pick your course', text: 'Open The 12 Tenses and work through the 13 lessons step by step — one tense per lesson.' },
    { n: '3', title: 'Learn lesson by lesson', text: 'Short explanations, plenty of examples, and practice you can finish in one sitting.' },
  ]

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Learn · Practice · Master</span>
            <h1>
              Grammar that finally <span className="grad">clicks</span>.
            </h1>
            <p className="lead">
              One structured course and bite-size lessons that take you from confused to
              confident — one clear rule, one real example, one short practice at a time.
            </p>
            <div className="hero-actions">
              <a href="#/register" className="btn btn-primary btn-lg">
                Start learning free
              </a>
              <button type="button" className="btn btn-ghost btn-lg" onClick={scrollToCourses}>
                See the course
              </button>
            </div>
            <p className="hero-note">Free to start · Self-paced · No credit card needed</p>
          </div>

          <div className="hero-card" aria-hidden="true">
            <div className="hero-card-head">
              <span className="pill">The 12 Tenses · Lesson 1</span>
              <span className="hero-card-time">10 min</span>
            </div>
            <p className="hero-card-sentence">
              The <mark className="tok tok-noun">cat</mark>{' '}
              <mark className="tok tok-verb">sleeps</mark>{' '}
              <mark className="tok tok-adv">quietly</mark>.
            </p>
            <ul className="hero-card-tags">
              <li className="tok tok-noun">noun</li>
              <li className="tok tok-verb">verb</li>
              <li className="tok tok-adv">adverb</li>
            </ul>
            <div className="hero-card-progress">
              <span />
            </div>
            <p className="hero-card-note">
              Rule: a singular subject takes a singular verb → <strong>the cat sleeps</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-bar" aria-label="Site statistics">
        <div className="container stats-grid">
          <div className="stat">
            <strong>{stats.courses}</strong>
            <span>{stats.courses === 1 ? 'Structured course' : 'Structured courses'}</span>
          </div>
          <div className="stat">
            <strong>{stats.lessons}</strong>
            <span>Bite-size lessons</span>
          </div>
          <div className="stat">
            <strong>{stats.topics}</strong>
            <span>Grammar topics covered</span>
          </div>
          <div className="stat">
            <strong>100%</strong>
            <span>Free to get started</span>
          </div>
        </div>
      </section>

      {/* WHAT IS GRAMMAR */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split-main">
              <span className="eyebrow">General introduction</span>
              <h2>What is grammar, exactly?</h2>
              <p>
                Grammar is the system of rules that tells us how words are combined to
                make meaning. It covers which word forms to use, in what order, and how
                tense, number and person stay consistent inside a sentence.
              </p>
              <p>
                Think of it less like a list of hundreds of rules and more like a small
                set of patterns. Learn the patterns — how a verb agrees with its subject,
                how a sentence is built, how time is expressed — and you can understand
                and produce almost any sentence you meet.
              </p>
              <h3>What you will study here</h3>
              <ul className="check-list">
                <li>
                  <strong>Word classes</strong> — what each part of speech does and how it
                  changes form.
                </li>
                <li>
                  <strong>Sentence structure</strong> — building clear sentences with the
                  right word order.
                </li>
                <li>
                  <strong>Agreement &amp; tense</strong> — keeping subjects, verbs and
                  time frames consistent.
                </li>
                <li>
                  <strong>Mechanics</strong> — punctuation and capitalisation that make
                  writing easy to read.
                </li>
              </ul>
            </div>

            <aside className="split-aside">
              <div className="example-card">
                <h3>Rule → example</h3>
                <div className="example">
                  <p className="example-sentence">She studies every night.</p>
                  <p className="example-note">
                    Singular subject → singular verb: <em>studies</em>.
                  </p>
                </div>
                <div className="example">
                  <p className="example-sentence">I have finished my homework.</p>
                  <p className="example-note">Present perfect: finished action, present result.</p>
                </div>
                <div className="example">
                  <p className="example-sentence">If I had known, I would have called.</p>
                  <p className="example-note">Third conditional: an unreal past situation.</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why it matters</span>
            <h2>Why should you study grammar?</h2>
            <p>
              Because grammar is not about sounding fancy — it is about being understood
              the first time.
            </p>
          </div>
          <div className="grid-4">
            {benefits.map((item) => (
              <article className="card benefit-card" key={item.title}>
                <span className="card-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CORE TOPICS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Core topics</span>
            <h2>The building blocks you will master</h2>
            <p>Six topic areas cover almost everything you need for study, work and exams.</p>
          </div>
          <div className="grid-3">
            {topics.map((topic) => (
              <article className="card topic-card" key={topic.title}>
                <span className="card-icon" aria-hidden="true">
                  {topic.icon}
                </span>
                <h3>{topic.title}</h3>
                <p>{topic.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="section section-alt" id="courses">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Courses</span>
            <h2>Study along a structured path</h2>
            <p>
              Start with The 12 Tenses — one lesson per form, step by step — and watch
              for Course Video, coming soon.
            </p>
          </div>
          <div className="grid-4 course-grid">
            {courses.map((course) => (
              <article className="card course-card" key={course.id}>
                <div className="course-card-top">
                  <span className="pill">{course.code}</span>
                  <span className="chip">{course.level}</span>
                </div>
                <h3>{course.title}</h3>
                <p>{course.summary}</p>
                <ul className="course-meta">
                  <li>{course.lessons.length} lessons</li>
                  <li>{course.duration.split('·')[0].trim()}</li>
                </ul>
                <a href={`#/course/${course.id}`} className="card-link">
                  View course →
                </a>
              </article>
            ))}
            <article className="card course-card course-card-soon">
              <div className="course-card-top">
                <span className="pill">Video</span>
                <span className="badge-soon">Coming soon</span>
              </div>
              <h3>{videoCourse.title}</h3>
              <p>{videoCourse.tagline} — recorded walkthroughs of every lesson, coming next.</p>
              <a href="#/videos" className="card-link">
                Get notified →
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Start learning in three steps</h2>
          </div>
          <div className="grid-3 steps-grid">
            {steps.map((step) => (
              <article className="step" key={step.n}>
                <span className="step-num">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Ready to study grammar the simple way?</h2>
            <p>Create your free account and open your first lesson today.</p>
          </div>
          <div className="cta-actions">
            <a href="#/register" className="btn btn-light btn-lg">
              Register free
            </a>
            <a href="#/contact" className="btn btn-outline-light btn-lg">
              Ask a question
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
