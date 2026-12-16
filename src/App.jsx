import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import CoursePage from './pages/CoursePage.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'
import Profile from './pages/Profile.jsx'
import QuizPage from './pages/QuizPage.jsx'
import Register from './pages/Register.jsx'
import VideoCourse from './pages/VideoCourse.jsx'
import { renderLessonPage } from './pages/courses/index.js'
import { getCurrentUser, logoutUser } from './lib/auth.js'
import { useRoute } from './router.js'
import './App.css'

function App() {
  const route = useRoute()
  const [user, setUser] = useState(() => getCurrentUser())

  // Scroll to the top whenever the page changes.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  const handleLogout = () => {
    logoutUser()
    setUser(null)
    window.location.hash = '/'
  }

  const segments = route.split('/').filter(Boolean)
  const [first, second] = segments

  let page
  if (segments.length === 0) {
    page = <Home />
  } else if (first === 'about') {
    page = <About />
  } else if (first === 'contact') {
    page = <Contact />
  } else if (first === 'login') {
    page = <Login onAuth={setUser} />
  } else if (first === 'register') {
    page = <Register onAuth={setUser} />
  } else if (first === 'profile') {
    page = <Profile user={user} onUserUpdate={setUser} onLogout={handleLogout} />
  } else if (first === 'course' && second) {
    page = <CoursePage courseId={second} user={user} />
  } else if (first === 'lesson' && second) {
    page = renderLessonPage(second, user)
  } else if (first === 'quiz' && second) {
    page = <QuizPage quizId={second} />
  } else if (first === 'videos') {
    page = <VideoCourse />
  } else {
    page = <NotFound />
  }

  return (
    <div className="site">
      <Header user={user} onLogout={handleLogout} />
      <main className="main" key={route}>
        {page}
      </main>
      <Footer />
    </div>
  )
}

export default App
