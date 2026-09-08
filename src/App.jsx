import React, { useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import { EnvelopeOpening } from './components/EnvelopeOpening'
import { Navbar } from './components/Navbar'
import { HeroInvitation } from './components/HeroInvitation'
import { CountdownTimer } from './components/CountdownTimer'
import { OurStory } from './components/OurStory'
import { WeddingEvents } from './components/WeddingEvents'
import { VenueSection } from './components/VenueSection'
import { GallerySection } from './components/GallerySection'
import { RsvpSection } from './components/RsvpSection'
import { BlessingsGift } from './components/BlessingsGift'
import { Footer } from './components/Footer'

export function AppContent() {
  const [isOpened, setIsOpened] = useState(() => {
    try {
      return localStorage.getItem('weddingInvitationOpened') === 'true'
    } catch {
      return false
    }
  })

  const [audioTrigger, setAudioTrigger] = useState(false)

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
  }

  return (
    <div className="relative min-h-screen bg-[#0B1320] text-[#F3EBDD] overflow-x-hidden selection:bg-[#B08A45]/30 selection:text-[#F3EBDD]">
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
        {/* Hero Section: Exact 1:1 Invitation Card */}
        <HeroInvitation />

        {/* Live Countdown Timer */}
        <CountdownTimer />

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
