import { useEffect, useState } from 'react'
import './Header.css'

interface HeaderProps {
  onBookClick?: () => void
}

const navLinks = [
  { label: 'Focus', href: '#focus' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Fees', href: '#fees' },
  { label: 'FAQ', href: '#faq' },
]

export default function Header({ onBookClick }: HeaderProps) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      // Find all sections we care about
      const sections = navLinks.map(link => document.querySelector(link.href)) as HTMLElement[]
      const validSections = sections.filter(Boolean)
      
      let currentIdx = -1
      validSections.forEach((sec, idx) => {
        const rect = sec.getBoundingClientRect()
        // If top of section is within upper half of screen
        if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.45) {
          currentIdx = idx
        }
      })

      if (currentIdx !== -1) {
        setActiveId(navLinks[currentIdx].href.replace('#', ''))
      } else if (window.scrollY < 100) {
        // Reset if we are near top
        setActiveId('')
      }
    }

    // Run once on load and on scroll
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="site-header">
      <div className="layout-wide header-inner">
        {/* Logo */}
        <a href="#" className="header-logo" aria-label="The Scene Within — Home">
          <span className="logo-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="14" cy="14" r="13" stroke="#7B3FE4" strokeWidth="1.5" />
              <circle cx="14" cy="14" r="6" fill="#7B3FE4" opacity="0.25" />
              <circle cx="14" cy="14" r="2.5" fill="#7B3FE4" />
            </svg>
          </span>
          <span className="logo-text">
            <span className="logo-name">The Scene Within</span>
            <span className="logo-tagline">Entertainment Psychology · Reflective Sessions</span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="header-nav" aria-label="Main navigation">
          <ul className="nav-links" role="list">
            {navLinks.map(link => {
              const isActive = activeId === link.href.replace('#', '')
              return (
                <li key={link.label}>
                  <a href={link.href} className={`nav-link ${isActive ? 'active' : ''}`}>{link.label}</a>
                </li>
              )
            })}
          </ul>
          <a
            href="#book"
            className="btn btn-nav"
            onClick={onBookClick}
            id="nav-book-btn"
          >
            Book
          </a>
        </nav>
      </div>
    </header>
  )
}
