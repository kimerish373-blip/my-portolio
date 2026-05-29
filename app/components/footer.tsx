export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid #d9cebc',
      padding: '40px',
      textAlign: 'center',
      background: 'var(--beige)',
    }}>
      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '0.95rem',
        color: 'var(--text-muted)',
        fontStyle: 'italic',
      }}>
        © {new Date().getFullYear()} My Portfolio. crafted with care.
      </p>
    </footer>
  )
}
 