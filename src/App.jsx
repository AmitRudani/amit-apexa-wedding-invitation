import React, { useState, useEffect } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { EnvelopeOpening } from './components/EnvelopeOpening'
import { Navbar } from './components/Navbar'
import { HeroBanner } from './components/HeroBanner'
import { HeroInvitation } from './components/HeroInvitation'
import { ArchedCardSection } from './components/ArchedCardSection'
import { CountdownTimer } from './components/CountdownTimer'
import { CardStackingSection } from './components/CardStackingSection'
import { RoyalHexagonsSection } from './components/RoyalHexagonsSection'
import { FamilyTribute } from './components/FamilyTribute'
import { WeddingNotes } from './components/WeddingNotes'
import { VenueSection } from './components/VenueSection'
import { GallerySection } from './components/GallerySection'
import { BlessingsGift } from './components/BlessingsGift'
import { Footer } from './components/Footer'
import { CelestialGalaxyBackground } from './components/CelestialGalaxyBackground'
import { BokehCelestialBackground } from './components/BokehCelestialBackground'

export function AppContent() {
  const { isColorways } = useTheme()

  // Always start with the 3D palace doors closed so every visitor experiences the grand entrance animation
  const [isOpened, setIsOpened] = useState(false)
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
      const savedTheme = localStorage.getItem('wedding_site_theme')
      if (savedTheme === 'colorways') return 'theme-colorways'
      return localStorage.getItem('wedding_bg_palette') || 'theme-gold'
    } catch {
      return 'theme-gold'
    }
  })

  // Harmonize bokeh theme when switching between Default and Colorways
  useEffect(() => {
    if (isColorways) {
      setBokehTheme('theme-colorways')
    } else {
      setBokehTheme('theme-gold')
    }
  }, [isColorways])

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

  // Ensure leftover door flag is cleared so animation always plays cleanly
  useEffect(() => {
    try {
      localStorage.removeItem('weddingInvitationOpened')
    } catch {
      // ignore
    }
  }, [])

  const handleOpenInvitation = () => {
    setIsOpened(true)
    setAudioTrigger(true)
  }

  const handleSkipIntro = () => {
    setIsOpened(true)
  }

  const handleReplayEnvelope = () => {
    setIsOpened(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div
      className={`relative min-h-screen theme-root-container transition-colors duration-300 ${
        isColorways
          ? 'bg-[#0B1839] text-[#F5F0E9] selection:bg-[#E0C58F]/30 selection:text-[#FFFFFF]'
          : 'bg-[#140204] text-[#EEE4DA] selection:bg-[#C8A49F]/30 selection:text-[#EEE4DA]'
      } ${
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

        {/* Wedding Celebrations Experience: Royal 3D Hexagons (Blue Theme) / Luxury 7-Card Stack (Default Theme) */}
        {isColorways ? (
          <RoyalHexagonsSection />
        ) : (
          <CardStackingSection />
        )}

        {/* Family & Well-Wishers Tribute Section (સ્નેહાધીન & પરિવાર) */}
        <FamilyTribute />

        {/* Tahuko, Namra Nivedan & Wedding Venues (ટહુકો, નમ્ર નિવેદન & સ્થળ) */}
        <WeddingNotes />

        {/* Venue & Royal Accommodations */}
        <VenueSection />

        {/* Editorial Photo Gallery with Lightbox */}
        <GallerySection />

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
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  )
}
