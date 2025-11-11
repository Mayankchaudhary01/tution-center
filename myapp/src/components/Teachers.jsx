const teachers = [
  {
    id: 1,
    name: 'Shazan Sigh',
    subject: 'Mathematics',
    image: '/public/study.jpg',
    bio: 'PhD in Mathematics with 15 years of teaching experience. Specializes in calculus and algebra.'
  },
  {
    id: 2,
    name: 'Mayank Gupta',
    subject: 'Physics',
    image: '/public/study.jpg',
    bio: 'Former research scientist with expertise in quantum physics and mechanics.'
  },
  {
    id: 3,
    name: 'Tannu',
    subject: 'English Literature',
    image: '/public/study.jpg',
    bio: 'Published author and literature expert with a passion for classic and modern works.'
  }
]

export default function Teachers() {
  return (
    <section className="teachers">
      <div className="teachers-container">
        <h2>Our Expert Teachers</h2>
        <div className="teachers-grid">
          {teachers.map(teacher => (
            <div key={teacher.id} className="teacher-card">
              <img src={teacher.image} alt={teacher.name} className="teacher-image" />
              <h3>{teacher.name}</h3>
              <p className="subject">{teacher.subject}</p>
              <p className="bio">{teacher.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
