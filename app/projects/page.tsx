import Navigation from '../components/navbar'
import Footer from '../components/footer'
 
 
const projects = [
  {
    number: '01',
    title: 'Portfolio Website',
    description: 'A personal portfolio built with Next.js 16, TypeScript, and a minimalist beige aesthetic.',
    tags: ['Next.js', 'TypeScript', 'CSS'],
    year: '2026',
  },
  {
    number: '02',
    title: 'Task Manager App',
    description: 'A full-stack task management app with user authentication, CRUD operations, and real-time updates.',
    tags: ['React', 'Node.js', 'MySQL'],
    year: '2025',
  },
  {
    number: '03',
    title: 'Weather Dashboard',
    description: 'A responsive weather dashboard consuming OpenWeatherMap API with location-based forecasts.',
    tags: ['JavaScript', 'API', 'CSS'],
    year: '2025',
  },
  {
    number: '04',
    title: 'E-commerce UI',
    description: 'A static e-commerce storefront prototype with product listings, cart, and checkout flow.',
    tags: ['HTML', 'CSS', 'JS'],
    year: '2024',
  },
]
 
export default function ProjectsPage() {
  return (
    <>
      <Navigation />
 
      <main className="page-wrapper" style={{ paddingTop: '120px' }}>
        <p className="section-tag">Projects</p>
        <h1 className="section-title">
          Things I&apos;ve<br />
          <em style={{ fontStyle: 'italic', color: '#e8889e' }}>built</em>
        </h1>
 
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {projects.map((project, i) => (
            <div key={project.number} style={{
              borderTop: '1px solid #d9cebc',
              paddingTop: '32px',
              paddingBottom: '32px',
              borderBottom: i === projects.length - 1 ? '1px solid #d9cebc' : 'none',
              display: 'grid',
              gridTemplateColumns: '60px 1fr auto',
              gap: '32px',
              alignItems: 'start',
              transition: 'background 0.2s',
              cursor: 'default',
            }}>
              {/* Number */}
              <span style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1rem',
                color: '#f4b8c8',
                fontWeight: 300,
                paddingTop: '4px',
              }}>
                {project.number}
              </span>
 
              {/* Content */}
              <div>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.7rem',
                  fontWeight: 400,
                  color: '#2c2420',
                  marginBottom: '10px',
                }}>
                  {project.title}
                </h3>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  fontWeight: 300,
                  lineHeight: 1.7,
                  color: '#7a6a62',
                  marginBottom: '16px',
                  maxWidth: '480px',
                }}>
                  {project.description}
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
 
              {/* Year */}
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                color: '#b0a090',
                paddingTop: '6px',
              }}>
                {project.year}
              </span>
            </div>
          ))}
        </div>
      </main>
 
      <Footer />
    </>
  )
}