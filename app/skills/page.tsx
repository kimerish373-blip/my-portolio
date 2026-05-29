import Navigation from '../components/navbar'
import Footer from '../components/footer'
const skillGroups = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML & CSS', level: 85 },
      { name: 'JavaScript', level: 75 },
      { name: 'React', level: 70 },
      { name: 'Next.js', level: 65 },
      { name: 'Tailwind CSS', level: 72 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 60 },
      { name: 'Python', level: 70 },
      { name: 'PHP', level: 55 },
      { name: 'MySQL', level: 65 },
      { name: 'REST APIs', level: 68 },
    ],
  },
  {
    category: 'Tools & Others',
    skills: [
      { name: 'Git & GitHub', level: 78 },
      { name: 'VS Code', level: 90 },
      { name: 'Figma', level: 60 },
      { name: 'TypeScript', level: 58 },
      { name: 'Linux / CLI', level: 65 },
    ],
  },
]
 
export default function SkillsPage() {
  return (
    <>
      <Navigation />
 
      <main className="page-wrapper" style={{ paddingTop: '120px' }}>
        <p className="section-tag">Skills</p>
        <h1 className="section-title">
          What I work<br />
          <em style={{ fontStyle: 'italic', color: '#e8889e' }}>with</em>
        </h1>
 
        <div style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h2 style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#b0a090',
                marginBottom: '24px',
              }}>
                {group.category}
              </h2>
 
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '8px',
                    }}>
                      <span style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '14px',
                        fontWeight: 400,
                        color: '#2c2420',
                      }}>
                        {skill.name}
                      </span>
                      <span style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '12px',
                        color: '#b0a090',
                      }}>
                        {skill.level}%
                      </span>
                    </div>
                    {/* Progress bar */}
                    <div style={{
                      height: '3px',
                      background: '#ece5d8',
                      borderRadius: '100px',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${skill.level}%`,
                        background: 'linear-gradient(to right, #f4b8c8, #e8889e)',
                        borderRadius: '100px',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
 
      <Footer />
    </>
  )
}