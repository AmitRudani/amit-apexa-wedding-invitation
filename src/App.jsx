import React, { useState, useEffect, lazy, Suspense } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import { EnvelopeOpening } from './components/EnvelopeOpening'
import { Navbar } from './components/Navbar'
import { HeroBanner } from './components/HeroBanner'
import { HeroInvitation } from './components/HeroInvitation'

const lazyNamed = (loader, name) => lazy(() => loader().then((m) => ({ default: m[name] })))

const BokehCelestialBackground = lazyNamed(() => import('./components/BokehCelestialBackground'), 'BokehCelestialBackground')
const ArchedCardSection = lazyNamed(() => import('./components/ArchedCardSection'), 'ArchedCardSection')
const CountdownTimer = lazyNamed(() => import('./components/CountdownTimer'), 'CountdownTimer')
const RoyalHexagonsSection = lazyNamed(() => import('./components/RoyalHexagonsSection'), 'RoyalHexagonsSection')
const FamilyTribute = lazyNamed(() => import('./components/FamilyTribute'), 'FamilyTribute')
const WeddingNotes = lazyNamed(() => import('./components/WeddingNotes'), 'WeddingNotes')
const VenueSection = lazyNamed(() => import('./components/VenueSection'), 'VenueSection')
const MeetCoupleSection = lazyNamed(() => import('./components/MeetCoupleSection'), 'MeetCoupleSection')
const GallerySection = lazyNamed(() => import('./components/GallerySection'), 'GallerySection')
const BlessingsGift = lazyNamed(() => import('./components/BlessingsGift'), 'BlessingsGift')
const Footer = lazyNamed(() => import('./components/Footer'), 'Footer')

export function AppContent() {

  // Always start with the 3D palace doors closed so every visitor experiences the grand entrance animation
  const [isOpened, setIsOpened] = useState(false)
  const [audioTrigger, setAudioTrigger] = useState(false)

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
      className={`relative min-h-screen theme-root-container bg-[#0B1839] text-[#F5F0E9] selection:bg-[#E0C58F]/30 selection:text-[#FFFFFF] ${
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
      />

      {/* Three.js Bokeh Celestial Background (Paused while entrance doors cover screen) */}
      <Suspense fallback={null}>
        <BokehCelestialBackground paused={!isOpened} />
      </Suspense>

      {/* Main Website Content */}
      <main className="relative z-10 space-y-4">
        {/* Cinematic Hero Video Banner */}
        <HeroBanner />

        {/* Hero Section: Exact 1:1 Invitation Card */}
        <HeroInvitation />

        {/* Lazy-loaded Below-the-Fold Sections */}
        <Suspense fallback={null}>
          {/* Interactive Royal Scroll Convergence */}
          <ArchedCardSection />

          {/* Live Countdown Timer */}
          <CountdownTimer />

          {/* Wedding Celebrations Experience: Royal 3D Hexagons */}
          <RoyalHexagonsSection />

          {/* Family & Well-Wishers Tribute Section (સ્નેહાધીન & પરિવાર) */}
          <FamilyTribute />

          {/* Tahuko, Namra Nivedan & Wedding Venues (ટહુકો, નમ્ર નિવેદન & સ્થળ) */}
          <WeddingNotes />

          {/* Venue & Royal Accommodations */}
          <VenueSection />

          {/* Interactive Scrapbook Reel: Meet The Bride, Groom & Couple */}
          <MeetCoupleSection />

          {/* Editorial Photo Gallery with Lightbox */}
          <GallerySection />

          {/* Traditional Blessings & Gift Note */}
          <BlessingsGift />
        </Suspense>
      </main>

      {/* Royal Footer */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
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
