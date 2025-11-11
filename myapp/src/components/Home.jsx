export default function Home() {
  const handleEnrollClick = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="home">
      <div className="hero">
        <h1>Welcome to Tannu Tuition Center</h1>
        <p>Empowering students to achieve academic excellence through personalized learning.</p>
        <button className="cta-btn" onClick={handleEnrollClick}>Enroll Now</button>
      </div>
      <div className="features">
        <div className="feature">
          <h3>Expert Teachers</h3>
          <p>Learn from experienced educators in various subjects.</p>
        </div>
        <div className="feature">
          <h3>Personalized Learning</h3>
          <p>Tailored study plans to meet individual student needs.</p>
        </div>
        <div className="feature">
          <h3>Flexible Schedule</h3>
          <p>Classes designed to fit your busy lifestyle.</p>
        </div>
      </div>
    </section>
  )
}
