import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { RoyalMedallionButton } from './RoyalMedallionButton'
import { useLanguage } from '../context/LanguageContext'

export const EnvelopeOpening = ({ isOpen, onOpen, onSkip }) => {
  const { content } = useLanguage()
  const [animating, setAnimating] = useState(false)
  const [fullyOpened, setFullyOpened] = useState(isOpen)
  const soundPlayedRef = useRef(false)

  // Synchronize state when isOpen prop changes
  useEffect(() => {
    setFullyOpened(isOpen)
    if (!isOpen) {
      setAnimating(false)
      soundPlayedRef.current = false
    }
  }, [isOpen])

  // Realistic heavy royal palace door creak & parchment unfold sound
  const playDoorSound = () => {
    if (soundPlayedRef.current) return
    soundPlayedRef.current = true
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioCtx()

      // Slow resonant low-frequency ambient rumble + paper rustle
      const duration = 3.5
      const bufferSize = ctx.sampleRate * duration
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const output = noiseBuffer.getChannelData(0)
      let b0 = 0, b1 = 0, b2 = 0
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1
        b0 = 0.99 * b0 + white * 0.05
        b1 = 0.95 * b1 + white * 0.1
        b2 = 0.85 * b2 + white * 0.2
        output[i] = (b0 + b1 + b2) * 0.06
      }

      const whiteNoise = ctx.createBufferSource()
      whiteNoise.buffer = noiseBuffer

      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(320, ctx.currentTime)
      filter.frequency.linearRampToValueAtTime(180, ctx.currentTime + 3.0)
      filter.Q.setValueAtTime(1.1, ctx.currentTime)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.001, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.6)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.4)

      whiteNoise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      whiteNoise.start(ctx.currentTime)
    } catch {
      // Browser autoplay policy fallback
    }
  }

  // Floating gold dust and subtle rose petals timed with the slow door opening
  const triggerGoldPetals = () => {
    try {
      // First wave of gold sparkles
      confetti({
        particleCount: 40,
        spread: 75,
        origin: { y: 0.52 },
        colors: ['#C7A76A', '#B08A45', '#FAF5EE', '#E9D7B0'],
        ticks: 320,
        gravity: 0.45,
        scalar: 0.95,
        shapes: ['circle']
      })

      // Second wave of burgundy petals as doors open wide
      setTimeout(() => {
        confetti({
          particleCount: 35,
          spread: 110,
          origin: { y: 0.45 },
          colors: ['#8C253B', '#B8324F', '#C7A76A'],
          ticks: 360,
          gravity: 0.38,
          scalar: 1.2,
          shapes: ['circle']
        })
      }, 900)

      // Third wave as doors fully clear
      setTimeout(() => {
        confetti({
          particleCount: 25,
          spread: 130,
          origin: { y: 0.4 },
          colors: ['#C7A76A', '#B08A45', '#FAF5EE'],
          ticks: 380,
          gravity: 0.35,
          scalar: 0.85,
          shapes: ['circle']
        })
      }, 1800)
    } catch (e) {
      console.log('Confetti triggered', e)
    }
  }

  const handleOpenClick = () => {
    if (animating || fullyOpened) return
    setAnimating(true)
    playDoorSound()
    triggerGoldPetals()

    // Majestic slow door opening (3.4s total animation time before transition)
    setTimeout(() => {
      setFullyOpened(true)
      onOpen()
    }, 3400)
  }

  if (fullyOpened && !animating) {
    return null
  }

  return (
    <AnimatePresence>
      {!fullyOpened && (
        <motion.div
          key="envelope-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.0, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070D17]/98 backdrop-blur-2xl p-3 sm:p-6 overflow-hidden select-none"
          style={{ perspective: 1800 }}
        >
          {/* Subtle Ambient Background Lighting */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(23,36,58,0.7)_0%,rgba(7,13,23,0.95)_75%)]" />

          {/* Skip Intro Button */}
          <button
            onClick={onSkip}
            className="absolute top-5 right-5 z-40 px-4 py-1.5 rounded-full border border-[#B08A45]/40 text-[#D9C9AA] text-xs font-sans-refined uppercase tracking-widest hover:text-[#F3EBDD] hover:border-[#B08A45] hover:bg-[#101B2D]/70 transition-all duration-300 shadow-md cursor-pointer"
          >
            {content.opening.skipIntro}
          </button>

          {/* THE PHYSICAL DOUBLE DOOR CONTAINER */}
          <motion.div
            className="relative w-full max-w-[430px] h-[82vh] max-h-[730px] min-h-[500px] rounded-2xl shadow-[0_40px_110px_-15px_rgba(0,0,0,0.98),0_0_50px_rgba(176,138,69,0.35)] preserve-3d cursor-pointer overflow-hidden border-2 border-[#B08A45] bg-[#101B2D]"
            onClick={handleOpenClick}
            whileHover={!animating ? { scale: 1.012 } : {}}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          >
            {/* INNER CARD PREVIEW (Revealed inside as royal doors swing open completely) */}
            <div className="absolute inset-0 rounded-2xl paper-ivory border-2 border-[#B08A45]/60 flex flex-col items-center justify-center p-6 text-center shadow-inner overflow-hidden">
              <div className="w-16 h-16 mb-3 opacity-90">
                <RoyalMedallionButton size={64} initials="AA" interactive={false} />
              </div>
              <p className="text-[#B08A45] text-xs uppercase tracking-[0.25em] font-serif-luxury font-bold">
                || SHREE GANESHAY NAMAH ||
              </p>
              <h2 className="text-3xl sm:text-4xl text-[#101B2D] font-royal my-3 tracking-widest font-semibold">
                {content.couple.bride} & {content.couple.groom}
              </h2>
              <p className="text-xs text-[#40372D]/80 font-serif-luxury italic max-w-xs leading-relaxed">
                {content.invitation.invitationText}
              </p>
              <div className="mt-5 px-3.5 py-1 rounded-full border border-[#B08A45]/50 text-[10px] uppercase tracking-widest font-sans-refined text-[#B08A45] font-semibold">
                {content.eventDetails.day} • {content.eventDetails.date} {content.eventDetails.monthYear}
              </div>
            </div>

            {/* LEFT DOOR PANEL (Royal Navy & Antique Gold Embossed Pattern) */}
            <motion.div
              className="absolute top-0 left-0 w-1/2 h-full z-20 origin-left preserve-3d overflow-hidden rounded-l-2xl border-t border-b border-l border-[#B08A45]/80 shadow-[8px_0_30px_rgba(0,0,0,0.6)]"
              animate={
                animating
                  ? {
                      // Majestic Slow 3D Swing: Swings open completely (-165 degrees)
                      rotateY: -165,
                      boxShadow: '40px 0 80px rgba(0,0,0,0.95)',
                      transition: { duration: 3.3, ease: [0.35, 0, 0.15, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Full-bleed Royal Navy 3D Embossed Floral Pattern (Left Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#101B2D]">
                <img
                  src="/assets/embossed_navy_gold.jpg"
                  alt="Royal Navy 3D Embossed Floral Door Pattern Left"
                  className="absolute top-0 left-0 w-[200%] h-full max-w-none object-cover object-left filter contrast-[1.05] brightness-[1.03]"
                />
                
                {/* 3D Curvature & Ambient Depth Shading */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/40 pointer-events-none" />

                {/* Dynamic Lighting Shift that darkens the panel face as it rotates past 90 degrees */}
                <motion.div
                  className="absolute inset-0 bg-black pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={animating ? { opacity: 0.65 } : { opacity: 0 }}
                  transition={{ duration: 3.3, ease: 'easeIn' }}
                />

                {/* Horizontal Navy Belly Band with Gold Trim (Left Half) */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-16 bg-[#0E1726]/90 border-t-2 border-b-2 border-[#B08A45] shadow-lg flex items-center justify-end pr-2 overflow-hidden">
                  <div className="w-full h-full opacity-40 bg-[linear-gradient(90deg,transparent,rgba(199,167,106,0.3))]" />
                </div>

                {/* Outer Inlay Antique Gold Foil Borders */}
                <div className="absolute inset-2.5 sm:inset-3 border-t border-b border-l border-[#B08A45]/80 pointer-events-none" />
                <div className="absolute inset-3.5 sm:inset-4 border-t border-b border-l border-[#C7A76A]/40 pointer-events-none" />
              </div>

              {/* Raised Architectural Moulding Beading Strip on Right Edge of Left Door */}
              <div className="absolute top-0 right-0 bottom-0 w-[6px] bg-gradient-to-r from-[#B08A45]/40 via-[#F5E6C8] to-[#684C1C] border-l border-[#B08A45] shadow-[2.5px_0_5px_rgba(0,0,0,0.5)] z-10" />
              <div className="absolute top-0 right-[7px] bottom-0 w-[1px] bg-[#FFFFFF]/80 z-10" />
            </motion.div>

            {/* RIGHT DOOR PANEL (Royal Navy & Antique Gold Embossed Pattern) */}
            <motion.div
              className="absolute top-0 right-0 w-1/2 h-full z-20 origin-right preserve-3d overflow-hidden rounded-r-2xl border-t border-b border-r border-[#B08A45]/80 shadow-[-8px_0_30px_rgba(0,0,0,0.6)]"
              animate={
                animating
                  ? {
                      // Majestic Slow 3D Swing: Swings open completely (165 degrees)
                      rotateY: 165,
                      boxShadow: '-40px 0 80px rgba(0,0,0,0.95)',
                      transition: { duration: 3.3, ease: [0.35, 0, 0.15, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Full-bleed Royal Navy 3D Embossed Floral Pattern (Right Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#101B2D]">
                <img
                  src="/assets/embossed_navy_gold.jpg"
                  alt="Royal Navy 3D Embossed Floral Door Pattern Right"
                  className="absolute top-0 right-0 w-[200%] h-full max-w-none object-cover object-right filter contrast-[1.05] brightness-[1.03]"
                />
                
                {/* 3D Curvature & Ambient Depth Shading */}
                <div className="absolute inset-0 bg-gradient-to-l from-black/35 via-transparent to-black/40 pointer-events-none" />

                {/* Dynamic Lighting Shift that darkens the panel face as it rotates past 90 degrees */}
                <motion.div
                  className="absolute inset-0 bg-black pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={animating ? { opacity: 0.65 } : { opacity: 0 }}
                  transition={{ duration: 3.3, ease: 'easeIn' }}
                />

                {/* Horizontal Navy Belly Band with Gold Trim (Right Half) */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-16 bg-[#0E1726]/90 border-t-2 border-b-2 border-[#B08A45] shadow-lg flex items-center justify-start pl-2 overflow-hidden">
                  <div className="w-full h-full opacity-40 bg-[linear-gradient(270deg,transparent,rgba(199,167,106,0.3))]" />
                </div>

                {/* Outer Inlay Antique Gold Foil Borders */}
                <div className="absolute inset-2.5 sm:inset-3 border-t border-b border-r border-[#B08A45]/80 pointer-events-none" />
                <div className="absolute inset-3.5 sm:inset-4 border-t border-b border-r border-[#C7A76A]/40 pointer-events-none" />
              </div>

              {/* Raised Architectural Moulding Beading Strip on Left Edge of Right Door */}
              <div className="absolute top-0 left-0 bottom-0 w-[6px] bg-gradient-to-l from-[#B08A45]/40 via-[#F5E6C8] to-[#684C1C] border-r border-[#B08A45] shadow-[-2.5px_0_5px_rgba(0,0,0,0.5)] z-10" />
              <div className="absolute top-0 left-[7px] bottom-0 w-[1px] bg-[#FFFFFF]/80 z-10" />
            </motion.div>

            {/* CENTRAL ROYAL MEDALLION SEAL (Modelled exactly after reference image: circular navy disc, gold rings, stitching, AA monogram & leaf sprig) */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
              animate={
                animating
                  ? {
                      scale: 1.15,
                      opacity: 0,
                      y: '-70%',
                      transition: { duration: 1.3, ease: 'easeOut' }
                    }
                  : { scale: [1, 1.025, 1] }
              }
              transition={
                !animating
                  ? { repeat: Infinity, duration: 3.2, ease: 'easeInOut' }
                  : undefined
              }
            >
              <RoyalMedallionButton size={118} initials="AA" interactive />

              {/* Luminous Pulsing Halo Glow around Medallion */}
              {!animating && (
                <div className="absolute inset-0 rounded-full border-2 border-[#C7A76A]/40 animate-ping opacity-60 pointer-events-none" />
              )}
            </motion.div>

            {/* TAP TO OPEN INSTRUCTION BADGE */}
            {!animating && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="absolute bottom-5 left-1/2 -translate-x-1/2 w-max text-center z-30 pointer-events-none"
              >
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0B1320]/94 border border-[#B08A45] shadow-[0_4px_25px_rgba(0,0,0,0.8)] backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#C7A76A] animate-pulse" />
                  <span className="text-[#F3EBDD] text-xs font-sans-refined uppercase tracking-[0.22em] font-semibold">
                    {content.opening.tapToOpen}
                  </span>
                </div>
                <p className="text-[11px] text-[#D9C9AA] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] font-serif-luxury mt-1 italic">
                  {content.opening.tapInstruction}
                </p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
