import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import FeaturesSection from './components/FeaturesSection'
import SolutionsSection from './components/SolutionsSection'
import EcosystemSection from './components/EcosystemSection'
import Footer from './components/Footer'

function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <SolutionsSection />
      <EcosystemSection />
    </>
  )
}

export default function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}
