import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import IntelligenceCore from './components/IntelligenceCore'
import Engines from './pages/Engines'
import NovaLabPage from './pages/NovaLabPage'
import Platforms from './pages/Platforms'
import Services from './pages/Services'
import Research from './pages/Research'
import About from './pages/About'
import Contact from './pages/Contact'
import Launch from './pages/Launch'
import PetTech from './pages/PetTech'
import SelfLearning from './pages/SelfLearning'
import HealthTech from './pages/HealthTech'
import SmartLiving from './pages/SmartLiving'
import Console from './pages/Console'
import { AuthProvider } from './auth/AuthContext'
import AuthGate from './auth/AuthGate'
import LoginPage from './auth/LoginPage'
import './App.css'

// Login + console are app-like pages — they should not render the marketing
// background animation, which anchors to landing-page selectors.
const BARE_ROUTES = new Set(['/login', '/console'])

function ScrollToTop() {
  const location = useLocation()

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  return null
}

function getCoreConfig(pathname) {
  if (pathname === '/') {
    return {
      mode: 'homeFlow',
      showOrbits: true,
      anchorSelector: '.hero-section',
      secondarySelector: '.novalab-stack',
      anchorBias: { x: 0.78, y: 0.46 },
      startBias: { x: 0.5, y: 0.5 },
      roamRange: { x: 64, y: 54 },
    }
  }

  if (pathname === '/engines') {
    return {
      mode: 'anchored',
      showOrbits: false,
      anchorSelector: '.engines-hero-content',
      anchorBias: { x: 0.24, y: 0.78 },
      startBias: { x: 0.2, y: 0.82 },
      roamRange: { x: 34, y: 24 },
      boundToAnchor: false,
      scrollDrift: { x: 0.02, y: 1.12 },
      handoffAfterSelector: '.engines-hero',
      handoffBias: { x: 0.84, y: 0.35 },
      handoffRoamRange: { x: 72, y: 56 },
    }
  }

  if (pathname === '/novalab') {
    return {
      mode: 'anchored',
      showOrbits: false,
      anchorSelector: '.novalab-page-hero-content',
      anchorBias: { x: 0.82, y: 0.45 },
      startBias: { x: 0.8, y: 0.52 },
      roamRange: { x: 58, y: 44 },
      boundToAnchor: false,
      scrollDrift: { x: 0.01, y: 0.92 },
      handoffAfterSelector: '.novalab-page-hero',
      handoffBias: { x: 0.84, y: 0.35 },
      handoffRoamRange: { x: 72, y: 56 },
    }
  }

  if (pathname === '/platforms') {
    return {
      mode: 'anchored',
      showOrbits: false,
      anchorSelector: '.gateway-frame, .platforms-hero-content',
      anchorBias: { x: 0.82, y: 0.46 },
      startBias: { x: 0.8, y: 0.52 },
      roamRange: { x: 58, y: 44 },
      boundToAnchor: false,
      scrollDrift: { x: 0.01, y: 0.95 },
      handoffAfterSelector: '.platforms-hero',
      handoffBias: { x: 0.84, y: 0.35 },
      handoffRoamRange: { x: 72, y: 56 },
    }
  }

  if (pathname === '/about') {
    return {
      mode: 'anchored',
      showOrbits: false,
      anchorSelector: '.about-hero-content',
      anchorBias: { x: 0.82, y: 0.44 },
      startBias: { x: 0.8, y: 0.5 },
      roamRange: { x: 56, y: 42 },
      boundToAnchor: false,
      scrollDrift: { x: 0.01, y: 0.9 },
    }
  }

  if (pathname === '/contact') {
    return {
      mode: 'anchored',
      showOrbits: false,
      anchorSelector: '.contact-hero-content',
      anchorBias: { x: 0.82, y: 0.44 },
      startBias: { x: 0.8, y: 0.5 },
      roamRange: { x: 56, y: 42 },
      boundToAnchor: false,
      scrollDrift: { x: 0.01, y: 0.9 },
    }
  }

  if (pathname === '/research') {
    return {
      mode: 'anchored',
      showOrbits: false,
      anchorSelector: '.research-hero-content',
      anchorBias: { x: 0.82, y: 0.45 },
      startBias: { x: 0.8, y: 0.52 },
      roamRange: { x: 58, y: 44 },
      boundToAnchor: false,
      scrollDrift: { x: 0.01, y: 0.92 },
      handoffAfterSelector: '.research-hero',
      handoffBias: { x: 0.84, y: 0.35 },
      handoffRoamRange: { x: 72, y: 56 },
    }
  }

  if (
    pathname === '/services'
  ) {
    return {
      mode: 'anchored',
      showOrbits: false,
      anchorSelector: '.engines-page header',
      anchorBias: { x: 0.8, y: 0.45 },
      startBias: { x: 0.76, y: 0.5 },
      roamRange: { x: 64, y: 52 },
    }
  }

  if (pathname === '/launch' || pathname === '/early-access') {
    return {
      mode: 'anchored',
      showOrbits: false,
      anchorSelector: '.early-access-content',
      anchorBias: { x: 0.86, y: 0.46 },
      startBias: { x: 0.82, y: 0.5 },
      roamRange: { x: 52, y: 42 },
    }
  }

  return {
    mode: 'anchored',
    showOrbits: false,
    anchorSelector: 'body',
    anchorBias: { x: 0.84, y: 0.35 },
    startBias: { x: 0.84, y: 0.35 },
    roamRange: { x: 72, y: 56 },
  }
}

function AppRoutes() {
  const location = useLocation()
  const coreConfig = getCoreConfig(location.pathname)
  const showCore = !BARE_ROUTES.has(location.pathname)

  return (
    <>
      <ScrollToTop />
      {showCore && <IntelligenceCore key={location.pathname} {...coreConfig} />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/novalab" element={<NovaLabPage />} />
        <Route path="/engines" element={<Engines />} />
        <Route path="/platforms" element={<Platforms />} />
        <Route path="/services" element={<Services />} />
        <Route path="/research" element={<Research />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/launch" element={<Launch />} />
        <Route path="/early-access" element={<Launch />} />
        <Route path="/pet-tech" element={<PetTech />} />
        <Route path="/self-learning" element={<SelfLearning />} />
        <Route path="/health-tech" element={<HealthTech />} />
        <Route path="/smart-living" element={<SmartLiving />} />

        {/* Platform identity + tool launcher */}
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/console"
          element={
            <AuthGate>
              <Console />
            </AuthGate>
          }
        />
      </Routes>
    </>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  )
}

export default App
