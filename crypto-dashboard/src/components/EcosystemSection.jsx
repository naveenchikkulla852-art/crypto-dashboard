import React, { useRef, useState, useEffect } from 'react'
import './EcosystemSection.css'

const ecosystem = [
  {
    id: 1,
    name: 'Protoken',
    tagline: 'The Native Currency',
    description: 'UPRO is the heart of the UltraPro ecosystem — a high-performance utility token enabling seamless transactions, governance participation, and reward distribution across the entire blockchain network.',
    features: ['Fast Transactions', 'Low Gas Fees', 'Governance Voting', 'Reward Distribution'],
    color: '#f0b429',
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="24" stroke="url(#proG)" strokeWidth="2"/>
        <circle cx="28" cy="28" r="16" fill="url(#proG)" opacity="0.1"/>
        <text x="28" y="35" textAnchor="middle" fontFamily="Orbitron" fontWeight="700" fontSize="14" fill="url(#proG)">P</text>
        <circle cx="28" cy="28" r="20" stroke="url(#proG)" strokeWidth="0.5" strokeDasharray="4 4"/>
        <defs>
          <linearGradient id="proG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0b429"/>
            <stop offset="100%" stopColor="#ff8c00"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: 2,
    name: 'Stake UPRO',
    tagline: 'Earn While You Hold',
    description: 'Put your UPRO tokens to work through our secure, high-yield staking protocol. Earn consistent rewards while helping secure the network and participating in the governance ecosystem.',
    features: ['Up to 28% APY', 'Flexible Lock Periods', 'Auto-Compounding', 'Network Security'],
    color: '#4f8ef7',
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <polygon points="28,4 52,16 52,40 28,52 4,40 4,16" stroke="url(#stakeG)" strokeWidth="2" fill="none"/>
        <polygon points="28,12 44,20 44,36 28,44 12,36 12,20" fill="url(#stakeG)" opacity="0.1"/>
        <path d="M22 34 L28 22 L34 34" stroke="url(#stakeG)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M24 30 L32 30" stroke="url(#stakeG)" strokeWidth="2" strokeLinecap="round"/>
        <defs>
          <linearGradient id="stakeG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f8ef7"/>
            <stop offset="100%" stopColor="#00d4ff"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: 3,
    name: 'UPRO Bazaar',
    tagline: 'The Marketplace',
    description: 'A fully decentralized marketplace for trading digital assets, NFTs, and tokenized real-world assets. Shop, sell, and discover unique digital items in the UltraPro ecosystem.',
    features: ['NFT Trading', 'Instant Settlement', 'Multi-Chain Support', 'Verified Creators'],
    color: '#7c4dff',
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <rect x="10" y="18" width="36" height="28" rx="4" stroke="url(#bazG)" strokeWidth="2" fill="none"/>
        <rect x="18" y="14" width="20" height="8" rx="3" stroke="url(#bazG)" strokeWidth="2" fill="none"/>
        <rect x="18" y="26" width="8" height="8" rx="2" fill="url(#bazG)" opacity="0.3"/>
        <rect x="30" y="26" width="8" height="8" rx="2" fill="url(#bazG)" opacity="0.3"/>
        <rect x="18" y="36" width="20" height="4" rx="2" fill="url(#bazG)" opacity="0.3"/>
        <defs>
          <linearGradient id="bazG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c4dff"/>
            <stop offset="100%" stopColor="#e040fb"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
]

function EcosystemCard({ item, index }) {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`eco-card${visible ? ' eco-card--visible' : ''}${active ? ' eco-card--active' : ''}`}
      style={{ transitionDelay: `${index * 150}ms` }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      <div className="eco-card__glow" style={{ background: `radial-gradient(circle at 50% 0%, ${item.color}20, transparent 60%)` }} />

      <div className="eco-card__header">
        <div className="eco-card__icon" style={{ borderColor: `${item.color}30` }}>
          {item.icon}
        </div>
        <div>
          <span className="eco-card__tag" style={{ color: item.color, background: `${item.color}12`, borderColor: `${item.color}25` }}>
            {item.tagline}
          </span>
        </div>
      </div>

      <h3 className="eco-card__name" style={{ color: item.color }}>{item.name}</h3>
      <p className="eco-card__desc">{item.description}</p>

      <div className="eco-card__features">
        {item.features.map((f, i) => (
          <div key={i} className="eco-feature" style={{ borderColor: `${item.color}25`, color: item.color }}>
            <div className="eco-feature__dot" style={{ background: item.color }} />
            {f}
          </div>
        ))}
      </div>

      <button className="eco-card__btn" style={{ '--eco-color': item.color }}>
        Explore {item.name}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <div className="eco-card__border" style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }} />
    </div>
  )
}

export default function EcosystemSection() {
  const [titleVisible, setTitleVisible] = useState(false)
  const titleRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTitleVisible(true) },
      { threshold: 0.3 }
    )
    if (titleRef.current) observer.observe(titleRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="ecosystem" id="ecosystem">
      <div className="ecosystem__bg">
        <div className="eco__orb eco__orb--1" />
        <div className="eco__orb eco__orb--2" />
        <div className="eco__grid" />
      </div>

      <div className="container">
        <div ref={titleRef} className={`section-header${titleVisible ? ' section-header--visible' : ''}`}>
          <span className="section-tag">The Network</span>
          <h2 className="section-title">
            UltraPro <span className="text-gold">Ecosystem</span>
          </h2>
          <p className="section-desc">
            A thriving ecosystem of interconnected products and services powering the next generation of decentralized finance.
          </p>
        </div>

        <div className="ecosystem__grid">
          {ecosystem.map((item, i) => (
            <EcosystemCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Connection diagram */}
        <div className="ecosystem__connect">
          <div className="connect__center">
            <div className="connect__hub">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <polygon points="24,3 45,13 45,35 24,45 3,35 3,13" stroke="url(#hubG)" strokeWidth="2" fill="url(#hubFill)"/>
                <text x="24" y="30" textAnchor="middle" fontFamily="Orbitron" fontWeight="700" fontSize="11" fill="url(#hubG)">UPRO</text>
                <defs>
                  <linearGradient id="hubG" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0b429"/>
                    <stop offset="100%" stopColor="#ff8c00"/>
                  </linearGradient>
                  <linearGradient id="hubFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0b42920"/>
                    <stop offset="100%" stopColor="#0c0c24"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <p className="connect__label">Powered by UltraPro Blockchain</p>
          </div>
          <div className="connect__stats">
            <div className="connect__stat">
              <span className="cstat__value">$2.4B+</span>
              <span className="cstat__label">Total Value Locked</span>
            </div>
            <div className="connect__stat">
              <span className="cstat__value">450K+</span>
              <span className="cstat__label">Active Users</span>
            </div>
            <div className="connect__stat">
              <span className="cstat__value">99.99%</span>
              <span className="cstat__label">Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
