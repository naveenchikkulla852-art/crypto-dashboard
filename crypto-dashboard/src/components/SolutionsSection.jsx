import React, { useState, useRef, useEffect } from 'react'
import { useSolutions } from '../hooks/useSolutions'
import './SolutionsSection.css'

const solutionIcons = {
  'DEFI': (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="10" stroke="url(#defiG)" strokeWidth="1.5"/>
      <path d="M10 14 C10 10 18 10 18 14 C18 18 10 18 10 14Z" fill="url(#defiG)" opacity="0.3"/>
      <circle cx="14" cy="14" r="3" fill="url(#defiG)"/>
      <defs><linearGradient id="defiG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#f0b429"/><stop offset="100%" stopColor="#ff8c00"/></linearGradient></defs>
    </svg>
  ),
  'P2P': (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="8" cy="14" r="4" stroke="url(#p2pG)" strokeWidth="1.5" fill="none"/>
      <circle cx="20" cy="14" r="4" stroke="url(#p2pG)" strokeWidth="1.5" fill="none"/>
      <path d="M12 12 L16 12 M12 16 L16 16" stroke="url(#p2pG)" strokeWidth="1.5" strokeLinecap="round"/>
      <defs><linearGradient id="p2pG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#4f8ef7"/><stop offset="100%" stopColor="#00d4ff"/></linearGradient></defs>
    </svg>
  ),
  'CANOPUS GTX WALLET': (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="3" y="7" width="22" height="15" rx="3" stroke="url(#walG)" strokeWidth="1.5" fill="none"/>
      <rect x="18" y="12" width="6" height="5" rx="2" fill="url(#walG)" opacity="0.7"/>
      <circle cx="21" cy="14.5" r="1" fill="white" opacity="0.8"/>
      <defs><linearGradient id="walG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#7c4dff"/><stop offset="100%" stopColor="#e040fb"/></linearGradient></defs>
    </svg>
  ),
  'ULTRAPRO BRIDGE': (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M4 18 Q4 10 14 10 Q24 10 24 18" stroke="url(#bridgeG)" strokeWidth="1.5" fill="none"/>
      <line x1="4" y1="18" x2="24" y2="18" stroke="url(#bridgeG)" strokeWidth="1.5"/>
      <line x1="10" y1="10" x2="10" y2="18" stroke="url(#bridgeG)" strokeWidth="1" opacity="0.5"/>
      <line x1="18" y1="10" x2="18" y2="18" stroke="url(#bridgeG)" strokeWidth="1" opacity="0.5"/>
      <defs><linearGradient id="bridgeG" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#00d4ff"/><stop offset="100%" stopColor="#4f8ef7"/></linearGradient></defs>
    </svg>
  ),
  'EXCHANGE': (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M6 10 L22 10 M19 7 L22 10 L19 13" stroke="url(#exG)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22 18 L6 18 M9 15 L6 18 L9 21" stroke="url(#exG)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <defs><linearGradient id="exG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#f0b429"/><stop offset="100%" stopColor="#4f8ef7"/></linearGradient></defs>
    </svg>
  ),
  'NFT': (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <polygon points="14,3 25,8 25,20 14,25 3,20 3,8" stroke="url(#nftG)" strokeWidth="1.5" fill="none"/>
      <polygon points="14,8 20,11 20,17 14,20 8,17 8,11" fill="url(#nftG)" opacity="0.2"/>
      <defs><linearGradient id="nftG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#e040fb"/><stop offset="100%" stopColor="#7c4dff"/></linearGradient></defs>
    </svg>
  ),
}

const cardColors = [
  { accent: '#f0b429', bg: 'rgba(240,180,41,0.08)', border: 'rgba(240,180,41,0.2)' },
  { accent: '#4f8ef7', bg: 'rgba(79,142,247,0.08)', border: 'rgba(79,142,247,0.2)' },
  { accent: '#7c4dff', bg: 'rgba(124,77,255,0.08)', border: 'rgba(124,77,255,0.2)' },
  { accent: '#00d4ff', bg: 'rgba(0,212,255,0.08)', border: 'rgba(0,212,255,0.2)' },
  { accent: '#f0b429', bg: 'rgba(240,180,41,0.08)', border: 'rgba(240,180,41,0.2)' },
  { accent: '#e040fb', bg: 'rgba(224,64,251,0.08)', border: 'rgba(224,64,251,0.2)' },
]

function SolutionCard({ solution, index, visible }) {
  const color = cardColors[index % cardColors.length]
  const icon = solutionIcons[solution.title] || solutionIcons['DEFI']
  const isComingSoon = solution.status === 'Coming Soon'

  return (
    <div
      className={`sol-card${visible ? ' sol-card--visible' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
    >
      <div className="sol-card__top">
        <div className="sol-card__icon" style={{ background: color.bg, borderColor: color.border }}>
          {icon}
        </div>
        <span className={`sol-card__status${isComingSoon ? ' sol-card__status--soon' : ''}`}>
          {isComingSoon ? '🔒 Coming Soon' : '✓ Live'}
        </span>
      </div>

      <h3 className="sol-card__title" style={{ color: color.accent }}>{solution.title}</h3>
      <p className="sol-card__desc">{solution.description}</p>

      <button
        className="sol-card__btn"
        style={{ '--sol-accent': color.accent, borderColor: color.border }}
        disabled={isComingSoon}
      >
        {isComingSoon ? 'Coming Soon' : solution.status}
        {!isComingSoon && (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      <div className="sol-card__line" style={{ background: `linear-gradient(90deg, ${color.accent}, transparent)` }} />
    </div>
  )
}

const ITEMS_PER_PAGE = 6

export default function SolutionsSection() {
  const { solutions, loading, error } = useSolutions()
  const [page, setPage] = useState(0)
  const [titleVisible, setTitleVisible] = useState(false)
  const [cardsVisible, setCardsVisible] = useState(false)
  const titleRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTitleVisible(true) },
      { threshold: 0.2 }
    )
    if (titleRef.current) observer.observe(titleRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCardsVisible(true) },
      { threshold: 0.1 }
    )
    if (gridRef.current) observer.observe(gridRef.current)
    return () => observer.disconnect()
  }, [solutions])

  const totalPages = Math.ceil(solutions.length / ITEMS_PER_PAGE)
  const paginated = solutions.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE)

  return (
    <section className="solutions" id="solutions">
      <div className="solutions__bg">
        <div className="solutions__orb solutions__orb--1" />
        <div className="solutions__orb solutions__orb--2" />
      </div>

      <div className="container">
        <div ref={titleRef} className={`section-header${titleVisible ? ' section-header--visible' : ''}`}>
          <span className="section-tag">What We Build</span>
          <h2 className="section-title">
            Our <span className="text-gold">Solutions</span>
          </h2>
          <p className="section-desc">
            A comprehensive suite of blockchain-powered tools designed for the decentralized future.
          </p>
        </div>

        {loading && (
          <div className="solutions__loading">
            <div className="loading-spinner" />
            <p>Loading solutions...</p>
          </div>
        )}

        {error && (
          <div className="solutions__error">
            <span>⚠️</span>
            <p>Failed to load solutions. Please try again.</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div ref={gridRef} className="solutions__grid">
              {paginated.map((sol, i) => (
                <SolutionCard
                  key={sol.id}
                  solution={sol}
                  index={i}
                  visible={cardsVisible}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="solutions__pagination">
                <button
                  className="page-btn"
                  onClick={() => setPage(p => Math.max(0, p - 1))}
                  disabled={page === 0}
                >
                  ← Prev
                </button>
                <div className="page-dots">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      className={`page-dot${page === i ? ' page-dot--active' : ''}`}
                      onClick={() => setPage(i)}
                    />
                  ))}
                </div>
                <button
                  className="page-btn"
                  onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                  disabled={page === totalPages - 1}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
