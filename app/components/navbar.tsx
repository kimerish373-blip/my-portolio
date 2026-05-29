'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
 
const navLinks = [
  { href: '/',             label: 'Home' },
  { href: '/about',        label: 'About' },
  { href: '/skills',       label: 'Skills' },
  { href: '/projects',     label: 'Projects' },
  { href: '/hobbies',      label: 'Hobbies' },
  { href: '/education',    label: 'Education' },
  { href: '/achievements', label: 'Achievements' },
  { href: '/resume',       label: 'Resume' },
  { href: '/contact',      label: 'Contact' },
  { href: '/gallery',      label: 'Gallery' },
]
 
export default function Navigation() {
  const pathname = usePathname()
 
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      height: '64px',
      background: 'rgba(245, 240, 232, 0.92)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #d9cebc',
      display: 'flex',
      alignItems: 'center',
      padding: '0 40px',
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link href="/" style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.4rem',
          fontWeight: 400,
          color: '#2c2420',
          letterSpacing: '0.02em',
        }}>
          portfolio
        </Link>
 
        {/* Nav links (scrollable on smaller screens) */}
        <div style={{
          display: 'flex',
          gap: '28px',
          overflowX: 'auto',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                fontWeight: 400,
                letterSpacing: '0.06em',
                color: pathname === link.href ? '#e8889e' : '#7a6a62',
                borderBottom: pathname === link.href ? '1.5px solid #f4b8c8' : '1.5px solid transparent',
                paddingBottom: '2px',
                whiteSpace: 'nowrap',
                transition: 'color 0.2s ease',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}