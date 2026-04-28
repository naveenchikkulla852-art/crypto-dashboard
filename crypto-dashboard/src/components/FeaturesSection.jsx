import React, { useEffect, useRef, useState } from 'react'
import './FeaturesSection.css'

const features = [
  {
    id: 1,
    title: 'Vision',
    description: 'To pioneer a decentralized financial ecosystem that empowers individuals globally with seamless, transparent, and secure blockchain solutions that redefine the future of finance.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="8" stroke="url(#vis1)" strokeWidth="2"/>
        <circle cx="16" cy="16" r="3" fill="url(#vis1)"/>
        <path d="M16 4 Q28 16 16 28 Q4 16 16 4Z" stroke="url(#vis1)" strokeWidth="1.5" fill="none" opacity="0.5"/>
        <defs>
          <linearGradient id="vis1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0b429"/>
            <stop offset="100%" stopColor="#ff8c00"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#f0b429',
    gradient: 'linear-gradient(135deg, rgba(240,180,41,0.15), rgba(240,180,41,0.03))',
  },
  {
    id: 2,
    title: 'Mission',
    description: 'To build robust, scalable blockchain infrastructure that enables individuals and organizations to participate in the new decentralized economy with confidence, speed, and integrity.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <polygon points="16,3 29,10 29,22 16,29 3,22 3,10" stroke="url(#mis1)" strokeWidth="2" fill="none"/>
        <polygon points="16,9 23,13 23,19 16,23 9,19 9,13" fill="url(#mis1)" opacity="0.2"/>
        <circle cx="16" cy="16" r="3" fill="url(#mis1)"/>
        <defs>
          <linearGradient id="mis1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f8ef7"/>
            <stop offset="100%" stopColor="#00d4ff"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#4f8ef7',
    gradient: 'linear-gradient(135deg, rgba(79,142,247,0.15), rgba(79,142,247,0.03))',
  },
  {
    id: 3,
    title: 'Values',
    description: 'Transparency, security, and community are the pillars of UltraPro. We believe in open systems, honest governance, and building technology that serves people first.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4 L20 12 L29 13 L22 20 L24 29 L16 25 L8 29 L10 20 L3 13 L12 12 Z" stroke="url(#val1)" strokeWidth="2" fill="none"/>
        <path d="M16 8 L19 14 L25 15 L20 20 L21.5 26 L16 23 L10.5 26 L12 20 L7 15 L13 14 Z" fill="url(#val1)" opacity="0.2"/>
        <defs>
          <linearGradient id="val1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c4dff"/>
            <stop offset="100%" stopColor="#e040fb"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#7c4dff',
    gradient: 'linear-gradient(135deg, rgba(124,77,255,0.15), rgba(124,77,255,0.03))',
  },
  {
    id: 4,
    title: 'Security',
    description: 'Military-grade 256-bit encryption, multi-layer consensus protocols, and real-time threat monitoring ensure your assets and data are protected around the clock.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 3 L28 8 L28 17 C28 23 22.6 28.4 16 30 C9.4 28.4 4 23 4 17 L4 8 Z" stroke="url(#sec1)" strokeWidth="2" fill="none"/>
        <path d="M16 8 L24 12 L24 18 C24 22 20.4 25.6 16 27 C11.6 25.6 8 22 8 18 L8 12 Z" fill="url(#sec1)" opacity="0.15"/>
        <path d="M12 16 L15 19 L21 13" stroke="url(#sec1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="sec1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff"/>
            <stop offset="100%" stopColor="#00a8c8"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#00d4ff',
    gradient: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(0,212,255,0.03))',
  },
]

function FeatureCard({ feature, index }) {
  const [visible, setVisible] = useState(false)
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
      className={`feature-card${visible ? ' feature-card--visible' : ''}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="feature-card__glow" style={{ background: feature.gradient }} />
      <div className="feature-card__icon-wrap" style={{ borderColor: `${feature.color}30` }}>
        <div className="feature-card__icon-bg" style={{ background: `${feature.color}18` }}>
          {feature.icon}
        </div>
      </div>
      <h3 className="feature-card__title" style={{ color: feature.color }}>
        {feature.title}
      </h3>
      <p className="feature-card__desc">{feature.description}</p>
      <div className="feature-card__line" style={{ background: `linear-gradient(90deg, ${feature.color}, transparent)` }} />
    </div>
  )
}

export default function FeaturesSection() {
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
    <section className="features" id="features">
      <div className="features__bg">
        <div className="features__bg-line features__bg-line--1" />
        <div className="features__bg-line features__bg-line--2" />
      </div>
      <div className="container">
        <div ref={titleRef} className={`section-header${titleVisible ? ' section-header--visible' : ''}`}>
          <span className="section-tag">What We Stand For</span>
          <h2 className="section-title">
            Core <span className="text-gold">Principles</span>
          </h2>
          <p className="section-desc">
            The foundational pillars that guide every decision we make in building the future of decentralized finance.
          </p>
        </div>

        <div className="features__grid">
          {features.map((f, i) => (
            <FeatureCard key={f.id} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
