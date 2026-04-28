import React, { useState, useEffect } from 'react'
import './Header.css'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Community', href: '#community' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (label, href) => {
    setActive(label)
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="header__inner container">
        {/* Logo */}
        <div className="header__logo">
          <div className="logo__icon">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="none" stroke="url(#logoGrad)" strokeWidth="2"/>
              <polygon points="18,8 28,13 28,23 18,28 8,23 8,13" fill="url(#logoGrad)" opacity="0.2"/>
              <circle cx="18" cy="18" r="5" fill="url(#logoGrad)"/>
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f0b429"/>
                  <stop offset="100%" stopColor="#ff8c00"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="logo__text">UltraPro</span>
        </div>

        {/* Desktop Nav */}
        <nav className="header__nav">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className={`nav__link${active === link.label ? ' nav__link--active' : ''}`}
              onClick={e => { e.preventDefault(); handleNav(link.label, link.href) }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="header__actions">
          <a href="#contact" className="btn btn--contact" onClick={e => { e.preventDefault(); handleNav('', '#contact') }}>
            Contact Us
          </a>
          <button
            className={`hamburger${menuOpen ? ' hamburger--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-menu${menuOpen ? ' mobile-menu--open' : ''}`}>
        {navLinks.map(link => (
          <a
            key={link.label}
            href={link.href}
            className={`mobile-nav__link${active === link.label ? ' active' : ''}`}
            onClick={e => { e.preventDefault(); handleNav(link.label, link.href) }}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className="btn btn--contact mobile-cta" onClick={() => setMenuOpen(false)}>
          Contact Us
        </a>
      </div>
    </header>
  )
}
