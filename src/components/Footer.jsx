import { courses } from '../data/courses.js'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              Aa
            </span>
            <span className="brand-name">
              Grammar<span className="brand-accent">Hub</span>
            </span>
          </a>
          <p>
            A free study site for English grammar — clear lessons, real examples and one
            structured course, The 12 Tenses, that takes you from the basics to exam
            preparation.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick links</h4>
          <ul>
            <li>
              <a href="#/">Home</a>
            </li>
            <li>
              <a href="#/about">About</a>
            </li>
            <li>
              <a href="#/contact">Contact</a>
            </li>
            <li>
              <a href="#/login">Login</a>
            </li>
            <li>
              <a href="#/register">Register</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Courses</h4>
          <ul>
            {courses.map((course) => (
              <li key={course.id}>
                <a href={`#/course/${course.id}`}>{course.code}</a>
              </li>
            ))}
            <li>
              <a href="#/videos">
                Course Video <span className="badge-soon">Soon</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>
              <a href="mailto:hello@grammarhub.study">hello@grammarhub.study</a>
            </li>
            <li>
              <a href="tel:+10000000000">+1 (000) 000-0000</a>
            </li>
            <li>Mon – Sat, 9:00 – 18:00</li>
            <li>Online — worldwide</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} GrammarHub. All rights reserved.</p>
        <p>Made for students who want grammar to finally make sense.</p>
      </div>
    </footer>
  )
}
