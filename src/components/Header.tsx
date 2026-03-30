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
            {navLinks.map(link => (
              <li key={link.label}>
                <a href={link.href} className="nav-link">{link.label}</a>
              </li>
            ))}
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
