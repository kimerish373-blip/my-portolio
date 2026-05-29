import Navigation from '../components/navbar'
import Footer from '../components/footer'   
const awards = [
  {
    title: "Honor Student",
    org: 'Felix Amante Senior High School',
    year: '2024',
    desc: "Awarded for maintaining academic excellence throughout the semester.",
  },
  {
    title: 'Best in Research Project',
    org: 'Department of ABM',
    year: '2024',
    desc: 'Recognized for outstanding project design and implementation.',
  },
  {
    title: '3rd place in poetry writing competition',
    org: 'Felix Amante Senior High School',
    year: '2024',
    desc: 'Won third place in the school poetry writing competition.',
  },
]

export default function AwardsPage() {
  return (
    <>
      <Navigation />
      <section
       className="page-section"
        style={{ paddingTop: '120px' }}
      >
        <p className="section-tag">Achievements & Awards</p>
        <h1 className="section-title">
          My proudest<br />
          <em style={{ fontStyle: 'italic', color: '#e8889e' }}>moments</em>
        </h1>
        <h1>Achievements & Awards</h1>
        <div className="grid">
          {awards.map(a => (
            <div className="card" key={a.title}>
              <div className="award-icon">🏆</div>
              <h2>{a.title}</h2>
              <p className="meta">{a.org} · {a.year}</p>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}