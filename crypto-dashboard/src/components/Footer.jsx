import React from 'react'
import './Footer.css'

const footerLinks = {
  'Products': ['DeFi Protocol', 'P2P Exchange', 'GTX Wallet', 'NFT Marketplace', 'UPRO Bridge'],
  'Ecosystem': ['Protoken', 'Stake UPRO', 'UPRO Bazaar', 'Governance', 'Analytics'],
  'Company': ['About Us', 'Blog', 'Careers', 'Press Kit', 'Legal'],
  'Support': ['Documentation', 'Developer API', 'Community Forum', 'Bug Bounty', 'FAQ'],
}

const socials = [
  {
    name: 'Twitter',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: 'Telegram',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.7 8.02c-.12.58-.45.72-.91.45l-2.52-1.86-1.22 1.17c-.13.13-.25.25-.51.25l.18-2.57 4.65-4.2c.2-.18-.04-.28-.31-.1L7.91 15.24 5.43 14.5c-.56-.17-.57-.56.12-.83l8.82-3.4c.47-.17.88.11.27.83z"/>
      </svg>
    ),
  },
  {
    name: 'Discord',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.031.053a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__glow" />

      <div className="container">
        {/* Top CTA */}
        <div className="footer__cta">
          <div className="footer-cta__text">
            <h2 className="footer-cta__title">
              Ready to join the <span className="text-gold">revolution</span>?
            </h2>
            <p className="footer-cta__desc">
              Start your journey with UltraPro Blockchain today. Join millions of users worldwide.
            </p>
          </div>
          <div className="footer-cta__actions">
            <button className="btn-cta btn-cta--primary">Get Started Free</button>
            <button className="btn-cta btn-cta--ghost">Contact Us</button>
          </div>
        </div>

        <div className="footer__divider" />

        {/* Main footer content */}
        <div className="footer__main">
          {/* Brand column */}
          <div className="footer__brand">
            <div className="footer__logo">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="none" stroke="url(#fLogoGrad)" strokeWidth="2"/>
                <circle cx="18" cy="18" r="5" fill="url(#fLogoGrad)"/>
                <defs>
                  <linearGradient id="fLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0b429"/>
                    <stop offset="100%" stopColor="#ff8c00"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="footer__logo-text">UltraPro</span>
            </div>
            <p className="footer__brand-desc">
              The pinnacle of blockchain innovation. Building the decentralized future, one block at a time.
            </p>
            <div className="footer__socials">
              {socials.map(s => (
                <a key={s.name} href={s.href} className="social-btn" aria-label={s.name} title={s.name}>
                  {s.icon}
                </a>
              ))}
            </div>
            <div className="footer__contact-info">
              <div className="contact-item">
                <span className="contact-item__icon">📧</span>
                <span>hello@ultrapro.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-item__icon">📍</span>
                <span>Blockchain District, Web3 Avenue</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="footer__col">
              <h4 className="footer__col-title">{title}</h4>
              <ul className="footer__links">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="footer__link" onClick={e => e.preventDefault()}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__divider" />

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} UltraPro Blockchain. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="#" onClick={e => e.preventDefault()}>Privacy Policy</a>
            <a href="#" onClick={e => e.preventDefault()}>Terms of Service</a>
            <a href="#" onClick={e => e.preventDefault()}>Cookie Policy</a>
          </div>
          <div className="footer__badge">
            <div className="badge-secure">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1L11 3.5V7C11 9.5 8.8 11.5 6 12C3.2 11.5 1 9.5 1 7V3.5L6 1Z" stroke="var(--accent-gold)" strokeWidth="1" fill="none"/>
              </svg>
              Secured by UltraPro
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
