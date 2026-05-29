import Navigation from '../components/navbar'
import Footer from '../components/footer'
 
const hobbies = [
  {
    title: 'Reading',
    description: 'I enjoy reading fiction, self-help, and technology books. Currently reading The Pragmatic Programmer.',
    emoji: '📚',
  },
  {
    title: 'Sketching & Drawing',
    description: 'I sketch in my free time — mostly character design and landscapes in pencil.',
    emoji: '✏️',
  },
  {
    title: 'Photography',
    description: 'Street and nature photography using my phone. I love capturing quiet, everyday moments.',
    emoji: '📷',
  },
  {
    title: 'Coding Projects',
    description: 'Building small personal projects to explore new technologies and keep my skills sharp.',
    emoji: '💻',
  },
  {
    title: 'Music',
    description: 'Listening to lo-fi, indie, and classical music while studying or working.',
    emoji: '🎵',
  },
  {
    title: 'Hiking',
    description: 'Occasional weekend hikes to refresh and disconnect from screens.',
    emoji: '🌿',
  },
]
 
export default function HobbiesPage() {
  return (
    <>
      <Navigation />
 
      <main className="page-wrapper" style={{ paddingTop: '120px' }}>
        <p className="section-tag">Hobbies</p>
        <h1 className="section-title">
          Beyond the<br />
          <em style={{ fontStyle: 'italic', color: '#e8889e' }}>screen</em>
        </h1>
 
        <div className="grid-3">
          {hobbies.map((hobby) => (
            <div key={hobby.title} className="card">
              <div style={{
                fontSize: '1.6rem',
                marginBottom: '16px',
                lineHeight: 1,
              }}>
                {hobby.emoji}
              </div>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1.35rem',
                fontWeight: 400,
                color: '#2c2420',
                marginBottom: '10px',
              }}>
                {hobby.title}
              </h3>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '13px',
                fontWeight: 300,
                lineHeight: 1.75,
                color: '#7a6a62',
              }}>
                {hobby.description}
              </p>
            </div>
          ))}
        </div>
      </main>
 
      <Footer />
    </>
  )
}