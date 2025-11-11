import { useState } from 'preact/hooks'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Teachers from './components/Teachers'
import SignIn from './components/SignIn'
import './app.css'

export function App() {
  const [showSignIn, setShowSignIn] = useState(false)

  return (
    <div className="app">
      <Navbar onSignInClick={() => setShowSignIn(true)} />
      <main className="main-content">
        <section id="home"><Home /></section>
        <section id="about"><About /></section>
        <section id="teachers"><Teachers /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
      {showSignIn && <SignIn onClose={() => setShowSignIn(false)} />}
    </div>
  )
}
