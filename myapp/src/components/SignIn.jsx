import { useState } from 'preact/hooks'

export default function SignIn({ onClose }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle sign in logic here
    console.log('Sign in attempt:', formData)
    // For now, just close the modal
    onClose()
  }

  return (
    <div className="signin-modal">
      <div className="signin-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Sign In</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="signin-submit-btn">Sign In</button>
        </form>
        <p className="signup-link">Don't have an account? <a href="#" onClick={() => alert('Sign up functionality coming soon!')}>Sign Up</a></p>
      </div>
    </div>
  )
}
