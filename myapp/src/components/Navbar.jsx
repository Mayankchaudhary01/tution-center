import { useState } from 'preact/hooks'

export default function Navbar({ onSignInClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleNavClick = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false) // Close mobile menu after click
  }

  const handleSignInClick = () => {
    onSignInClick()
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          
        </div>
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <button className="nav-link" onClick={() => handleNavClick('home')}>Home</button>
          <button className="nav-link" onClick={() => handleNavClick('about')}>About</button>
          <button className="nav-link" onClick={() => handleNavClick('contact')}>Contact</button>
          <button className="nav-link" onClick={() => handleNavClick('teachers')}>Teachers</button>
        </div>
        <div className="nav-sign">
          <button className="sign-btn" onClick={handleSignInClick}>
            Sign In
          </button>
        </div>
        <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}
