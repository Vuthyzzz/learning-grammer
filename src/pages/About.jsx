const principles = [
  {
    icon: '📘',
    title: 'Explain plainly',
    text: 'Every rule is stated in short, plain language — no jargon, no walls of theory.',
  },
  {
    icon: '🔍',
    title: 'Show real examples',
    text: 'Rules are paired with sentences you will actually meet in books, exams and conversation.',
  },
  {
    icon: '✏️',
    title: 'Practice immediately',
    text: 'Each lesson ends with quick practice so the idea moves from reading into memory.',
  },
]

const offers = [
  { icon: '🗺️', title: 'One structured course', text: 'The 12 Tenses: twelve lessons that build on each other, then a final test.' },
  { icon: '⏱️', title: 'Bite-size lessons', text: 'Most lessons take 25–30 minutes and cover one clear idea.' },
  { icon: '🧪', title: 'Worked examples', text: 'Rule, example, explanation — shown side by side so nothing feels abstract.' },
  { icon: '📶', title: 'Study at your pace', text: 'No deadlines and no live classes — log in whenever you have time.' },
  { icon: '🆓', title: 'Free to start', text: 'Create an account and open lessons without paying anything.' },
  { icon: '📱', title: 'Works on any device', text: 'The site adapts to phones, tablets and desktops — study anywhere.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About us</span>
          <h1>
            Grammar study, made <span className="grad">calm and simple</span>.
          </h1>
          <p className="lead">
            GrammarHub is a free online study site for English grammar — built for
            students, self-learners and anyone who wants their writing to be understood.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-main">
            <h2>Our story</h2>
            <p>
              Most people meet grammar as a list of rules to memorise and forget. We built
              GrammarHub differently: a small number of patterns, explained once clearly,
              then reinforced with examples and practice until they become automatic.
            </p>
            <p>
              The site grew out of classroom notes for learners preparing for exams —
              notes that students kept asking for again and again. Today those notes are
              organised into one step-by-step course — The 12 Tenses, one lesson per
              form — with a video course on the way.
            </p>
            <h2>Who it is for</h2>
            <p>
              If you are a beginner meeting tenses for the first time, a middle-school
              student consolidating them, or a final-year student revising for exams,
              the course starts from the basics and builds one tense at a time.
            </p>
          </div>

          <aside className="split-aside">
            <div className="example-card mission-card">
              <h3>Our mission</h3>
              <p>
                Make the rules of English understandable to anyone, in short lessons that
                respect the learner's time.
              </p>
              <h3>Our vision</h3>
              <p>
                A world where grammar is not feared but used — clearly, confidently and
                without hesitation.
              </p>
              <h3>Our promise</h3>
              <p>
                Clear explanations, honest examples, and no paywall between you and your
                first lesson.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How we teach</span>
            <h2>Three principles behind every lesson</h2>
          </div>
          <div className="grid-3 steps-grid">
            {principles.map((item) => (
              <article className="step" key={item.title}>
                <span className="step-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What you get</span>
            <h2>Everything you need to study grammar</h2>
          </div>
          <div className="grid-3">
            {offers.map((item) => (
              <article className="card topic-card" key={item.title}>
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

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>See it for yourself</h2>
            <p>Browse the course, or register and open your first lesson free.</p>
          </div>
          <div className="cta-actions">
            <a href="#/register" className="btn btn-light btn-lg">
              Register free
            </a>
            <a href="#/course/twelve-tenses" className="btn btn-outline-light btn-lg">
              View The 12 Tenses
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
