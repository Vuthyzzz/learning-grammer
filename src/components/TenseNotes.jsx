/**
 * TenseNotes — renders one tense block from src/data/tenseContent.js in full:
 *
 *   I. Form            — positive, negative and question (Yes/No + WH) forms,
 *                        each with structure, examples and a note.
 *   II. Definitions & Uses — numbered uses with examples, signal words and
 *                        an optional "Remember" tip.
 *
 * Used by CoursePage.jsx so the whole 12 Tenses course can be shown on a
 * single, full page.
 */
function FormPart({ title, part, isPositive }) {
  if (!part) return null
  return (
    <div className="form-part">
      <h6>{title}</h6>
      <span className="structure">{part.rule}</span>
      <div className="examples-wrap">
        <span className="examples-label">Examples:</span>
        <ul className="examples">
          {part.examples.map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
      </div>
      {part.note && (
        <div className="form-note">
          <strong>{isPositive ? '+ Note (Singular Subject):' : 'Note:'}</strong> {part.note}
        </div>
      )}
    </div>
  )
}

function QuestionPart({ part }) {
  if (!part) return null
  return (
    <div className="form-part">
      <h6>3. Question Form</h6>
      <div className="q-sub">
        <span className="q-label">- Yes / No Question Form</span>
        <span className="structure">{part.yesNo.rule}</span>
        <div className="examples-wrap">
          <span className="examples-label">Examples:</span>
          <ul className="examples">
            {part.yesNo.examples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="q-sub">
        <span className="q-label">- WH-Question Form</span>
        <span className="structure">{part.wh.rule}</span>
        <div className="examples-wrap">
          <span className="examples-label">Examples:</span>
          <ul className="examples">
            {part.wh.examples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function TenseNotes({ block }) {
  return (
    <div className="tense-block">
      <h4>{block.name}</h4>

      <p className="tense-part">I. Form</p>
      <div className="form-grid">
        <FormPart title="1. Positive Form" part={block.form.positive} isPositive={true} />
        <FormPart title="2. Negative Form" part={block.form.negative} isPositive={false} />
        <QuestionPart part={block.form.question} />
      </div>

      <p className="tense-part">II. Definitions &amp; Uses of {block.name}</p>
      <ol className="uses-list">
        {block.uses.map((use) => (
          <li key={use.rule}>
            <strong>{use.rule}</strong>
            <span className="use-example">Example: {use.example}</span>
          </li>
        ))}
      </ol>

      {block.signals && block.signals.length > 0 && (
        <div className="signals">
          <span className="signals-label">Signal words:</span>
          {block.signals.map((signal) => (
            <span key={signal} className="signal-chip">
              {signal}
            </span>
          ))}
        </div>
      )}

      {block.tip && (
        <p className="tense-tip">
          <strong>Remember:</strong> {block.tip}
        </p>
      )}
    </div>
  )
}
