import React, { useState, useEffect } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import { EnvelopeOpening } from './components/EnvelopeOpening'
import { Navbar } from './components/Navbar'
import { HeroBanner } from './components/HeroBanner'
import { HeroInvitation } from './components/HeroInvitation'
import { CountdownTimer } from './components/CountdownTimer'
import { SacredVowsSection } from './components/SacredVowsSection'
import { OurStory } from './components/OurStory'
import { WeddingEvents } from './components/WeddingEvents'
import { VenueSection } from './components/VenueSection'
import { GallerySection } from './components/GallerySection'
import { RsvpSection } from './components/RsvpSection'
import { BlessingsGift } from './components/BlessingsGift'
import { Footer } from './components/Footer'

export function AppContent() {
  // Always start with the doors closed so visitors see the grand opening experience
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
        !isOpened ? 'overflow-hidden h-[100dvh] max-h-[100dvh]' : 'overflow-x-hidden'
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

      {/* Main Website Content */}
      <main className="relative z-10 space-y-4">
        {/* Cinematic Hero Video Banner */}
        <HeroBanner />

        {/* Hero Section: Exact 1:1 Invitation Card */}
        <HeroInvitation />

        {/* Live Countdown Timer */}
        <CountdownTimer />

        {/* 7 Sacred Vows with Lord Krishna Flute (Momento Legal Style) */}
        <SacredVowsSection />

        {/* Our Story Timeline */}
        <OurStory />

        {/* Wedding Celebrations & Event Cards */}
        <WeddingEvents />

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
