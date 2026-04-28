import React, { useEffect, useRef, useState } from 'react'
import './HeroSection.css'

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

const stats = [
  { value: 200000, suffix: '+', label: 'Transaction per second', display: '200,000+' },
  { value: 36, suffix: '+', label: 'Countries', display: '36+' },
  { value: 1, suffix: 'M+', label: 'Trade per day', display: '1M+' },
]

function StatCard({ stat, animate }) {
  return (
    <div className="stat-card">
      <div className="stat-card__value">
        <span className="stat-highlight">{stat.display}</span>
      </div>
      <div className="stat-card__label">{stat.label}</div>
    </div>
  )
}

export default function HeroSection() {
  const [animate, setAnimate] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Background effects */}
      <div className="hero__bg">
        <div className="hero__grid" />
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
        <div className="hero__rings">
          <div className="ring ring--1" />
          <div className="ring ring--2" />
          <div className="ring ring--3" />
        </div>
      </div>

      <div className="hero__inner container">
        {/* Left content */}
        <div className={`hero__content${animate ? ' hero__content--visible' : ''}`}>
          <div className="hero__badge">
            <span className="badge__dot" />
            Blockchain Innovation
          </div>

          <h1 className="hero__title">
            Pinnacle of<br />
            <span className="hero__title--gold">Crypto</span>{' '}
            <span className="hero__title--outline">Communities</span>
          </h1>

          <p className="hero__desc">
            Embark on a Financial Revolution with Ultrapro Blockchain. 
            Experience the next generation of decentralized finance with unmatched 
            speed, security, and global reach powered by cutting-edge blockchain technology.
          </p>

          <div className="hero__actions">
            <button className="hero-btn hero-btn--primary">
              <span>Contact Us</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="hero-btn hero-btn--ghost">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M6 8l2.5 2L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Learn More</span>
            </button>
          </div>

          {/* Stats */}
          <div className="hero__stats">
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} animate={animate} />
            ))}
          </div>
        </div>

        {/* Right illustration */}
        <div className={`hero__visual${animate ? ' hero__visual--visible' : ''}`}>
          <div className="hero__statue-wrap">
            <div className="statue__platform">
              <div className="platform__ring platform__ring--outer" />
              <div className="platform__ring platform__ring--middle" />
              <div className="platform__ring platform__ring--inner" />
            </div>
            
            {/* Geometric statue SVG */}
            <svg className="hero__statue-svg" viewBox="0 0 320 480" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Base */}
              <ellipse cx="160" cy="440" rx="100" ry="20" fill="url(#baseGrad)" opacity="0.6"/>
              {/* Pedestal */}
              <rect x="120" y="380" width="80" height="60" rx="4" fill="url(#pedestalGrad)" opacity="0.8"/>
              <rect x="110" y="370" width="100" height="16" rx="4" fill="url(#accentGrad)" opacity="0.9"/>

              {/* Body */}
              <path d="M145 370 L130 260 L160 240 L190 260 L175 370 Z" fill="url(#bodyGrad)" opacity="0.9"/>
              
              {/* Robe/cloak */}
              <path d="M128 300 L100 380 L145 370 L130 260 Z" fill="url(--bodyGrad)" fill-opacity="0.7" stroke="url(#strokeGrad)" strokeWidth="0.5"/>
              <path d="M192 300 L220 380 L175 370 L190 260 Z" fill="url(--bodyGrad)" fill-opacity="0.7" stroke="url(#strokeGrad)" strokeWidth="0.5"/>

              {/* Arms */}
              <path d="M130 270 Q100 250 85 230" stroke="url(#strokeGrad)" strokeWidth="12" strokeLinecap="round" fill="none"/>
              <path d="M190 270 Q220 250 235 230" stroke="url(#strokeGrad)" strokeWidth="12" strokeLinecap="round" fill="none"/>
              
              {/* Orb in left hand */}
              <circle cx="80" cy="224" r="18" fill="url(#orbGrad)" opacity="0.9"/>
              <circle cx="80" cy="224" r="12" fill="none" stroke="url(#accentGrad)" strokeWidth="1"/>
              <circle cx="80" cy="224" r="6" fill="url(#accentGrad)" opacity="0.8"/>
              
              {/* Torch in right hand */}
              <rect x="228" y="190" width="10" height="45" rx="4" fill="url(#torchGrad)"/>
              <ellipse cx="233" cy="185" rx="10" ry="16" fill="url(#flameGrad)" className="flame-anim"/>
              <ellipse cx="233" cy="188" rx="6" ry="10" fill="url(#flameInner)" className="flame-anim-2"/>

              {/* Neck */}
              <rect x="152" y="220" width="16" height="22" rx="4" fill="url(#bodyGrad)"/>

              {/* Head */}
              <ellipse cx="160" cy="200" rx="28" ry="32" fill="url(#headGrad)"/>
              
              {/* Crown/headpiece */}
              <path d="M140 178 L145 160 L153 175 L160 155 L167 175 L175 160 L180 178 Z" fill="url(#crownGrad)" opacity="0.95"/>
              
              {/* Face details */}
              <ellipse cx="152" cy="200" rx="4" ry="5" fill="rgba(255,255,255,0.15)"/>
              <ellipse cx="168" cy="200" rx="4" ry="5" fill="rgba(255,255,255,0.15)"/>
              <path d="M152 215 Q160 220 168 215" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
              
              {/* Geometric diamonds floating */}
              <g className="diamond-float-1">
                <polygon points="60,140 70,155 60,170 50,155" fill="none" stroke="url(#accentGrad)" strokeWidth="1.5" opacity="0.7"/>
                <polygon points="60,148 66,155 60,162 54,155" fill="url(#accentGrad)" opacity="0.3"/>
              </g>
              <g className="diamond-float-2">
                <polygon points="255,120 268,138 255,156 242,138" fill="none" stroke="url(#cyanGrad)" strokeWidth="1.5" opacity="0.6"/>
                <polygon points="255,130 262,138 255,146 248,138" fill="url(#cyanGrad)" opacity="0.2"/>
              </g>
              <g className="diamond-float-3">
                <polygon points="180,80 190,95 180,110 170,95" fill="none" stroke="url(#accentGrad)" strokeWidth="1" opacity="0.5"/>
              </g>
              
              {/* Hexagons background */}
              <g opacity="0.15">
                <polygon points="40,300 55,309 55,327 40,336 25,327 25,309" stroke="url(#accentGrad)" strokeWidth="1" fill="none"/>
                <polygon points="270,200 285,209 285,227 270,236 255,227 255,209" stroke="url(#cyanGrad)" strokeWidth="1" fill="none"/>
                <polygon points="100,100 110,106 110,118 100,124 90,118 90,106" stroke="url(#accentGrad)" strokeWidth="1" fill="none"/>
              </g>

              {/* Particles */}
              <g className="particles">
                <circle cx="50" cy="200" r="2" fill="var(--accent-gold)" opacity="0.8" className="particle-1"/>
                <circle cx="270" cy="300" r="2" fill="var(--accent-cyan)" opacity="0.8" className="particle-2"/>
                <circle cx="200" cy="120" r="1.5" fill="var(--accent-gold)" opacity="0.6" className="particle-3"/>
                <circle cx="110" cy="350" r="1.5" fill="var(--accent-blue)" opacity="0.6" className="particle-1"/>
                <circle cx="250" cy="150" r="2" fill="var(--accent-gold)" opacity="0.5" className="particle-2"/>
              </g>

              <defs>
                <linearGradient id="baseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f0b429" stopOpacity="0"/>
                  <stop offset="50%" stopColor="#f0b429" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#f0b429" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1a1a40"/>
                  <stop offset="100%" stopColor="#0c0c24"/>
                </linearGradient>
                <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f0b429"/>
                  <stop offset="100%" stopColor="#ff8c00"/>
                </linearGradient>
                <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e2050"/>
                  <stop offset="100%" stopColor="#0f1030"/>
                </linearGradient>
                <linearGradient id="headGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2a2a60"/>
                  <stop offset="100%" stopColor="#1a1a45"/>
                </linearGradient>
                <linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f0b429"/>
                  <stop offset="100%" stopColor="#c48c1a"/>
                </linearGradient>
                <linearGradient id="strokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2a2a70"/>
                  <stop offset="100%" stopColor="#1a1a50"/>
                </linearGradient>
                <linearGradient id="orbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4f8ef7"/>
                  <stop offset="100%" stopColor="#00d4ff"/>
                </linearGradient>
                <linearGradient id="torchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8a6a20"/>
                  <stop offset="100%" stopColor="#5a4010"/>
                </linearGradient>
                <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#f0b429"/>
                  <stop offset="60%" stopColor="#ff6b00"/>
                  <stop offset="100%" stopColor="#ff4400" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="flameInner" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff"/>
                  <stop offset="100%" stopColor="#ffcc00" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00d4ff"/>
                  <stop offset="100%" stopColor="#4f8ef7"/>
                </linearGradient>
              </defs>
            </svg>

            {/* Floating data badges */}
            <div className="data-badge data-badge--tps">
              <div className="badge__icon">⚡</div>
              <div>
                <div className="badge__num">200K+</div>
                <div className="badge__sub">TPS</div>
              </div>
            </div>
            <div className="data-badge data-badge--secure">
              <div className="badge__icon">🔐</div>
              <div>
                <div className="badge__num">256-bit</div>
                <div className="badge__sub">Encryption</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero__scroll-cue">
        <div className="scroll-dot" />
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}
