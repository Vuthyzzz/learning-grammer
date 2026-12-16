export default function NotFound() {
  return (
    <section className="section notfound-section">
      <div className="container notfound-inner">
        <span className="notfound-code">404</span>
        <h1>That page does not exist.</h1>
        <p className="lead">
          The link may be old, or the page has moved. Try one of these instead:
        </p>
        <div className="hero-actions">
          <a href="#/" className="btn btn-primary btn-lg">
            Back to home
          </a>
          <a href="#/contact" className="btn btn-ghost btn-lg">
            Contact us
          </a>
        </div>
      </div>
    </section>
  )
}
