import Navigation from '../components/navbar'
import Footer from '../components/footer'
export default function AboutPage() {
  return (
    <>
      <Navigation />
 
      <main className="page-wrapper" style={{ paddingTop: '120px' }}>
        <p className="section-tag">About Me</p>
 
        <h1 className="section-title">
          A little about<br />
          <em style={{ fontStyle: 'italic', color: '#e8889e' }}>who I am</em>
        </h1>
 
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'start',
        }}>
            {/* Quick facts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                ['Name', 'Kim Erish C. Medallada'],
                ['Course', 'BSIT / BS Computer Science'],
                ['Year', '2nd Year'],
                ['School', 'Pamantasan ng Lungsod ng San Pablo'],
              ].map(([label, value]) => (
                <div key={label} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid #ece5d8',
                  paddingBottom: '10px',
                }}>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#b0a090',
                  }}>{label}</span>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '13px',
                    color: '#2c2420',
                  }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
 
          {/* Right: Bio */}
          <div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.6rem',
              fontWeight: 300,
              lineHeight: 1.6,
              color: '#2c2420',
              marginBottom: '28px',
              fontStyle: 'italic',
            }}>
              &ldquo;Passionate about technology and design, always learning.&rdquo;
            </p>
 
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.95rem',
              fontWeight: 300,
              lineHeight: 1.9,
              color: '#7a6a62',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}>
              <p>
                Hi! I&apos;m a student currently enrolled in IPT211 — Integrative
                Programming and Technology. I love building things on the web and
                exploring new frameworks and tools.
              </p>
              <p>
               I'm from San Pablo City, Laguna. I have a passion for technology and design, and I'm always eager to learn new skills and take on challenges.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me reading, sketching, or exploring
                new places with friends.
              </p>
            </div>
 
            <div style={{
              marginTop: '36px',
              width: '48px',
              height: '1.5px',
              background: '#f4b8c8',
            }} />
          </div>
      </main>
 
      <Footer />
    </>
  )
}