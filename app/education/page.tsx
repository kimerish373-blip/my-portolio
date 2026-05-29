import Navigation from '../components/navbar'
import Footer from '../components/footer'
const education = [
  {
    level: 'College',
    school: 'Pamantasan Ng Lungsod Ng San Pablo',
    degree: 'Bachelor of Science in Information Technology',
    period: '2024 – Present',
    details: 'Currently in 2nd year.',
  },
  {
    level: 'Senior High School',
    school: 'Felix Amante Senior High School',
    degree: 'ABM Strand Graduate',
    period: '2022 – 2024',
    details: 'Graduated with honors. Participated in a lot of school events',
  },
  {
    level: 'Junior High School',
    school: 'San Jose Integrated High School',
    degree: 'Junior High School Diploma',
    period: '2018 – 2022',
    details: 'Active member and President of Science club. Consistent honor student.',
  },
  {
    level: 'Elementary',
    school: 'Bernardina Aranzza Deveza Memorial School',
    degree: 'Elementary School Diploma',
    period: '2011 – 2018',
    details: 'Graduated with academic excellence recognition.',
  },
]
 
export default function EducationPage() {
  return (
    <>
      <Navigation />
 
      <main className="page-wrapper" style={{ paddingTop: '120px' }}>
        <p className="section-tag">Education</p>
        <h1 className="section-title">
          My academic<br />
          <em style={{ fontStyle: 'italic', color: '#e8889e' }}>journey</em>
        </h1>
 
        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '32px' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '7px',
            top: 0,
            bottom: 0,
            width: '1px',
            background: '#d9cebc',
          }} />
 
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {education.map((edu, i) => (
              <div key={edu.level} style={{ position: 'relative' }}>
                {/* Dot */}
                <div style={{
                  position: 'absolute',
                  left: '-29px',
                  top: '6px',
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  background: i === 0 ? '#f4b8c8' : '#ece5d8',
                  border: `1.5px solid ${i === 0 ? '#e8889e' : '#d9cebc'}`,
                }} />
 
                {/* Level tag */}
                <span style={{
                  display: 'inline-block',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '10px',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: i === 0 ? '#e8889e' : '#b0a090',
                  marginBottom: '8px',
                }}>
                  {edu.level}
                </span>
 
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.6rem',
                  fontWeight: 400,
                  color: '#2c2420',
                  marginBottom: '4px',
                }}>
                  {edu.school}
                </h3>
 
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  color: '#7a6a62',
                  marginBottom: '4px',
                }}>
                  {edu.degree}
                </p>
 
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '11px',
                  color: '#b0a090',
                  letterSpacing: '0.06em',
                  marginBottom: '12px',
                }}>
                  {edu.period}
                </p>
 
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  fontWeight: 300,
                  lineHeight: 1.75,
                  color: '#7a6a62',
                  maxWidth: '560px',
                }}>
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
 
      <Footer />
    </>
  )
}