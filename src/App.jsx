import React, { useState, useEffect } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import { EnvelopeOpening } from './components/EnvelopeOpening'
import { Navbar } from './components/Navbar'
import { HeroBanner } from './components/HeroBanner'
import { HeroInvitation } from './components/HeroInvitation'
import { ArchedCardSection } from './components/ArchedCardSection'
import { CountdownTimer } from './components/CountdownTimer'
import { CardStackingSection } from './components/CardStackingSection'
import { FamilyTribute } from './components/FamilyTribute'
import { WeddingNotes } from './components/WeddingNotes'
import { VenueSection } from './components/VenueSection'
import { GallerySection } from './components/GallerySection'
import { RsvpSection } from './components/RsvpSection'
import { BlessingsGift } from './components/BlessingsGift'
import { Footer } from './components/Footer'
import { CelestialGalaxyBackground } from './components/CelestialGalaxyBackground'
import { BokehCelestialBackground } from './components/BokehCelestialBackground'

export function AppContent() {
  // Check if visitor previously opened the invitation (use Navbar to replay envelope)
  const [isOpened, setIsOpened] = useState(() => {
    try {
      return localStorage.getItem('weddingInvitationOpened') === 'true'
    } catch {
      return false
    }
  })
  const [audioTrigger, setAudioTrigger] = useState(false)

  // Dynamic Background: 'bokeh' (new Bokeh Celestial Odyssey) or 'galaxy' (original Spiral Galaxy)
  const [activeBackground, setActiveBackground] = useState(() => {
    try {
      return localStorage.getItem('wedding_bg_style') || 'bokeh'
    } catch {
      return 'bokeh'
    }
  })

  // Authentic Color Palette for Bokeh background (default 'theme-gold' Surya Imperial Gold)
  const [bokehTheme, setBokehTheme] = useState(() => {
    try {
      return localStorage.getItem('wedding_bg_palette') || 'theme-gold'
    } catch {
      return 'theme-gold'
    }
  })

  const handleToggleBackground = () => {
    const next = activeBackground === 'bokeh' ? 'galaxy' : 'bokeh'
    setActiveBackground(next)
    try {
      localStorage.setItem('wedding_bg_style', next)
    } catch (e) {
      console.warn('Could not save background preference', e)
    }
  }

  const handleSelectBokehTheme = (themeKey) => {
    setBokehTheme(themeKey)
    try {
      localStorage.setItem('wedding_bg_palette', themeKey)
    } catch (e) {
      console.warn('Could not save palette preference', e)
    }
  }

  // Prevent any background scrolling while the doors are closed
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
      window.scrollTo(0, 0)
    } else {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [isOpened])

  const handleOpenInvitation = () => {
    setIsOpened(true)
    setAudioTrigger(true)
    try {
      localStorage.setItem('weddingInvitationOpened', 'true')
    } catch (e) {
      console.warn('Could not save to localStorage', e)
    }
  }

  const handleSkipIntro = () => {
    setIsOpened(true)
    try {
      localStorage.setItem('weddingInvitationOpened', 'true')
    } catch (e) {
      console.warn('Could not save to localStorage', e)
    }
  }

  const handleReplayEnvelope = () => {
    setIsOpened(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div
      className={`relative min-h-screen bg-[#140204] text-[#EEE4DA] selection:bg-[#C8A49F]/30 selection:text-[#EEE4DA] ${
        !isOpened ? 'overflow-hidden h-[100svh] max-h-[100svh]' : ''
      }`}
    >
      {/* 3D Envelope Opening Experience (Modal/Full-screen Gatefold) */}
      <EnvelopeOpening
        isOpen={isOpened}
        onOpen={handleOpenInvitation}
        onSkip={handleSkipIntro}
      />

      {/* Floating Luxury Navigation */}
      <Navbar
        onReplayEnvelope={handleReplayEnvelope}
        audioTrigger={audioTrigger}
        activeBackground={activeBackground}
        onToggleBackground={handleToggleBackground}
        bokehTheme={bokehTheme}
        onSelectBokehTheme={handleSelectBokehTheme}
      />

      {/* Dynamic Three.js Cosmic Background (Active after the Hero Section) */}
      {activeBackground === 'bokeh' ? (
        <BokehCelestialBackground currentTheme={bokehTheme} />
      ) : (
        <CelestialGalaxyBackground />
      )}

      {/* Main Website Content */}
      <main className="relative z-10 space-y-4">
        {/* Cinematic Hero Video Banner */}
        <HeroBanner />

        {/* Hero Section: Exact 1:1 Invitation Card */}
        <HeroInvitation />

        {/* Interactive Arched Cards Convergence (background_1.0 + background_1.1 + background_1.2 -> background_1) */}
        <ArchedCardSection />

        {/* Live Countdown Timer */}
        <CountdownTimer />

        {/* Luxury 7-Card Stacking Experience (Wedding Celebrations) */}
        <CardStackingSection />

        {/* Family & Well-Wishers Tribute Section (સ્નેહાધીન & પરિવાર) */}
        <FamilyTribute />

        {/* Tahuko, Namra Nivedan & Wedding Venues (ટહુકો, નમ્ર નિવેદન & સ્થળ) */}
        <WeddingNotes />

        {/* Venue & Royal Accommodations */}
        <VenueSection />

        {/* Editorial Photo Gallery with Lightbox */}
        <GallerySection />

        {/* Antique Stationery RSVP Form */}
        <RsvpSection />

        {/* Traditional Blessings & Gift Note */}
        <BlessingsGift />
      </main>

      {/* Royal Footer */}
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}
