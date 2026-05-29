import Navigation from '../components/navbar'
import Footer from '../components/footer'
 
export default function HomePage() {
  return (
    <>
      <Navigation />
      {/* Hero */}
      <main style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 40px',
        maxWidth: '900px',
        margin: '0 auto',
        paddingTop: '100px',
      }}>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#e8889e',
          marginBottom: '20px',
        }}>
          Hi, welcome to Kim's Portfolio!<br />
        </p>
 
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(3.5rem, 8vw, 6rem)',
          fontWeight: 300,
          lineHeight: 1.05,
          color: '#2c2420',
          marginBottom: '32px',
          letterSpacing: '-0.01em',
        }}>
          Hello, I&apos;m<br />
          <em style={{ fontStyle: 'italic', color: '#e8889e' }}>Kim Erish C. Medallada</em>
        </h1>
 
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '1.05rem',
          fontWeight: 300,
          lineHeight: 1.8,
          color: '#7a6a62',
          maxWidth: '480px',
          marginBottom: '48px',
        }}>
         I am Kim Erish C. Medallada, a student of IPT211 — Integrative Programming and Technology.
          This is my personal portfolio.
        </p>
 
        {/* CTA Links */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <a href="/about" style={{
            display: 'inline-block',
            padding: '12px 32px',
            background: '#f4b8c8',
            color: '#2c2420',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            border: 'none',
            cursor: 'pointer',
            transition: 'background 0.2s ease',
          }}>
            About Me
          </a>
          <a href="/contact" style={{
            display: 'inline-block',
            padding: '12px 32px',
            background: 'transparent',
            color: '#7a6a62',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '12px',
            fontWeight: 400,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            border: '1px solid #d9cebc',
            cursor: 'pointer',
          }}>
            Contact
          </a>
        </div>
 
        {/* Decorative line */}
        <div style={{
          marginTop: '80px',
          width: '1px',
          height: '60px',
          background: 'linear-gradient(to bottom, #f4b8c8, transparent)',
        }} />
      </main>
 
      <Footer />
    </>
  )
}


