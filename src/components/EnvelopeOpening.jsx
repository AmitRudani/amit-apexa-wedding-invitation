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

  // Realistic heavy palace door creak & parchment unfold sound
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
      filter.frequency.setValueAtTime(300, ctx.currentTime)
      filter.frequency.linearRampToValueAtTime(170, ctx.currentTime + 3.0)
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
        particleCount: 45,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#C7A76A', '#B08A45', '#FAF5EE', '#E9D7B0'],
        ticks: 340,
        gravity: 0.45,
        scalar: 0.95,
        shapes: ['circle']
      })

      // Second wave of burgundy petals as doors open wide
      setTimeout(() => {
        confetti({
          particleCount: 40,
          spread: 120,
          origin: { y: 0.45 },
          colors: ['#8C253B', '#B8324F', '#C7A76A'],
          ticks: 380,
          gravity: 0.38,
          scalar: 1.25,
          shapes: ['circle']
        })
      }, 950)

      // Third wave as doors fully clear
      setTimeout(() => {
        confetti({
          particleCount: 30,
          spread: 140,
          origin: { y: 0.4 },
          colors: ['#C7A76A', '#B08A45', '#FAF5EE'],
          ticks: 400,
          gravity: 0.35,
          scalar: 0.9,
          shapes: ['circle']
        })
      }, 1900)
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
          className="fixed inset-0 w-screen h-screen z-50 overflow-hidden select-none bg-[#070D17]"
          style={{ perspective: 2000 }}
        >
          {/* Subtle Ambient Background Glow Behind Doors */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(199,167,106,0.18)_0%,rgba(7,13,23,0.95)_75%)]" />

          {/* Skip Intro Button in top right corner */}
          <button
            onClick={onSkip}
            className="absolute top-6 right-6 z-40 px-4 py-1.5 rounded-full border border-[#B08A45]/50 text-[#D9C9AA] text-xs font-sans-refined uppercase tracking-widest hover:text-[#F3EBDD] hover:border-[#B08A45] hover:bg-[#101B2D]/80 transition-all duration-300 shadow-lg cursor-pointer backdrop-blur-md"
          >
            {content.opening.skipIntro}
          </button>

          {/* INNER CARD PREVIEW (Revealed inside as full-screen doors swing open) */}
          <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 pointer-events-none">
            <div className="w-full max-w-[480px] rounded-2xl paper-ivory border-2 border-[#B08A45]/70 p-8 text-center shadow-[0_25px_80px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center">
              <div className="w-16 h-16 mb-3 opacity-90">
                <RoyalMedallionButton size={64} initials="AA" interactive={false} />
              </div>
              <p className="text-[#B08A45] text-xs uppercase tracking-[0.25em] font-serif-luxury font-bold">
                || SHREE GANESHAY NAMAH ||
              </p>
              <h2 className="text-3xl sm:text-4xl text-[#101B2D] font-royal my-3 tracking-widest font-semibold">
                {content.couple.bride} & {content.couple.groom}
              </h2>
              <p className="text-xs sm:text-sm text-[#40372D]/80 font-serif-luxury italic max-w-sm leading-relaxed">
                {content.invitation.invitationText}
              </p>
              <div className="mt-5 px-4 py-1.5 rounded-full border border-[#B08A45]/50 text-[10.5px] uppercase tracking-widest font-sans-refined text-[#B08A45] font-semibold">
                {content.eventDetails.day} • {content.eventDetails.date} {content.eventDetails.monthYear}
              </div>
            </div>
          </div>

          {/* FULL-SCREEN DOUBLE DOORS CONTAINER (Edge-to-Edge) */}
          <div
            className="absolute inset-0 w-full h-full preserve-3d cursor-pointer"
            onClick={handleOpenClick}
          >
            {/* 1. LEFT FULL-SCREEN DOOR PANEL */}
            <motion.div
              className="absolute top-0 left-0 w-1/2 h-full z-20 origin-left preserve-3d overflow-hidden bg-[#101B2D] shadow-[10px_0_35px_rgba(0,0,0,0.7)]"
              animate={
                animating
                  ? {
                      // Full 3D palace door opening: swings out to -165deg
                      rotateY: -165,
                      boxShadow: '50px 0 100px rgba(0,0,0,0.95)',
                      transition: { duration: 3.35, ease: [0.35, 0, 0.15, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Royal Navy 3D Embossed Floral Pattern (Left Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#101B2D]">
                <img
                  src="/assets/embossed_navy_gold.jpg"
                  alt="Royal Navy 3D Embossed Door Pattern Left"
                  className="absolute top-0 left-0 w-[200%] h-full max-w-none object-cover object-left filter contrast-[1.06] brightness-[1.02]"
                />

                {/* Ambient 3D Depth Shading */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/35 pointer-events-none" />

                {/* GLOSSY LACQUER / SATIN FINISH OVERLAY */}
                <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.08)_0%,transparent_30%,rgba(255,255,255,0.05)_50%,transparent_80%)] pointer-events-none" />

                {/* Dynamic Lighting Shift that darkens the panel face as it rotates past 90 degrees */}
                <motion.div
                  className="absolute inset-0 bg-black pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={animating ? { opacity: 0.7 } : { opacity: 0 }}
                  transition={{ duration: 3.3, ease: 'easeIn' }}
                />

                {/* Full-width Horizontal Navy Belly Band with Gold Trim (Left Half) */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-20 sm:h-24 bg-[#0E1726]/95 border-t-2 border-b-2 border-[#B08A45] shadow-2xl flex items-center justify-end pr-3 overflow-hidden">
                  <div className="w-full h-full opacity-40 bg-[linear-gradient(90deg,transparent,rgba(199,167,106,0.35))]" />
                  {/* Subtle Gold Pinstripe Echo inside belly band */}
                  <div className="absolute top-1.5 bottom-1.5 left-0 right-0 border-t border-b border-[#C7A76A]/30 pointer-events-none" />
                </div>

                {/* Outer Inlay Antique Gold Foil Borders */}
                <div className="absolute inset-4 sm:inset-6 border-t border-b border-l border-[#B08A45]/85 pointer-events-none" />
                <div className="absolute inset-6 sm:inset-8 border-t border-b border-l border-[#C7A76A]/40 pointer-events-none" />
              </div>

              {/* GLOSSY SLIT BEADING & SPECULAR HIGHLIGHT (Right edge of left door) */}
              <div className="absolute top-0 right-0 bottom-0 w-[7px] bg-gradient-to-r from-[#8C6928] via-[#FAF5EE] to-[#FFEEC7] border-l border-[#B08A45] shadow-[3px_0_8px_rgba(0,0,0,0.6)] z-10" />
              <div className="absolute top-0 right-[8px] bottom-0 w-[1.5px] bg-gradient-to-b from-[#FFFFFF]/30 via-[#FFFFFF]/90 to-[#FFFFFF]/30 z-10" />

              {/* Glossy Slit Edge Gleam */}
              <div className="absolute top-0 right-0 bottom-0 w-4 bg-gradient-to-l from-white/20 to-transparent pointer-events-none z-10" />
            </motion.div>

            {/* 2. RIGHT FULL-SCREEN DOOR PANEL */}
            <motion.div
              className="absolute top-0 right-0 w-1/2 h-full z-20 origin-right preserve-3d overflow-hidden bg-[#101B2D] shadow-[-10px_0_35px_rgba(0,0,0,0.7)]"
              animate={
                animating
                  ? {
                      // Full 3D palace door opening: swings out to 165deg
                      rotateY: 165,
                      boxShadow: '-50px 0 100px rgba(0,0,0,0.95)',
                      transition: { duration: 3.35, ease: [0.35, 0, 0.15, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Royal Navy 3D Embossed Floral Pattern (Right Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#101B2D]">
                <img
                  src="/assets/embossed_navy_gold.jpg"
                  alt="Royal Navy 3D Embossed Door Pattern Right"
                  className="absolute top-0 right-0 w-[200%] h-full max-w-none object-cover object-right filter contrast-[1.06] brightness-[1.02]"
                />

                {/* Ambient 3D Depth Shading */}
                <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-black/35 pointer-events-none" />

                {/* GLOSSY LACQUER / SATIN FINISH OVERLAY */}
                <div className="absolute inset-0 bg-[linear-gradient(235deg,rgba(255,255,255,0.08)_0%,transparent_30%,rgba(255,255,255,0.05)_50%,transparent_80%)] pointer-events-none" />

                {/* Dynamic Lighting Shift that darkens the panel face as it rotates past 90 degrees */}
                <motion.div
                  className="absolute inset-0 bg-black pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={animating ? { opacity: 0.7 } : { opacity: 0 }}
                  transition={{ duration: 3.3, ease: 'easeIn' }}
                />

                {/* Full-width Horizontal Navy Belly Band with Gold Trim (Right Half) */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-20 sm:h-24 bg-[#0E1726]/95 border-t-2 border-b-2 border-[#B08A45] shadow-2xl flex items-center justify-start pl-3 overflow-hidden">
                  <div className="w-full h-full opacity-40 bg-[linear-gradient(270deg,transparent,rgba(199,167,106,0.35))]" />
                  {/* Subtle Gold Pinstripe Echo inside belly band */}
                  <div className="absolute top-1.5 bottom-1.5 left-0 right-0 border-t border-b border-[#C7A76A]/30 pointer-events-none" />
                </div>

                {/* Outer Inlay Antique Gold Foil Borders */}
                <div className="absolute inset-4 sm:inset-6 border-t border-b border-r border-[#B08A45]/85 pointer-events-none" />
                <div className="absolute inset-6 sm:inset-8 border-t border-b border-r border-[#C7A76A]/40 pointer-events-none" />
              </div>

              {/* GLOSSY SLIT BEADING & SPECULAR HIGHLIGHT (Left edge of right door) */}
              <div className="absolute top-0 left-0 bottom-0 w-[7px] bg-gradient-to-l from-[#8C6928] via-[#FAF5EE] to-[#FFEEC7] border-r border-[#B08A45] shadow-[-3px_0_8px_rgba(0,0,0,0.6)] z-10" />
              <div className="absolute top-0 left-[8px] bottom-0 w-[1.5px] bg-gradient-to-b from-[#FFFFFF]/30 via-[#FFFFFF]/90 to-[#FFFFFF]/30 z-10" />

              {/* Glossy Slit Edge Gleam */}
              <div className="absolute top-0 left-0 bottom-0 w-4 bg-gradient-to-r from-white/20 to-transparent pointer-events-none z-10" />
            </motion.div>

            {/* 3. CENTER SLIT GLOSS & LUMINOUS LIGHT BEAM (Shimmering vertical light seam) */}
            {!animating && (
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[3px] z-25 pointer-events-none">
                {/* Glowing Slit Light Ray from Behind Doors */}
                <div className="w-full h-full bg-gradient-to-b from-transparent via-[#FFF2D6] to-transparent shadow-[0_0_18px_rgba(255,235,185,0.9),0_0_8px_rgba(199,167,106,0.9)] opacity-90 animate-pulse" />
              </div>
            )}

            {/* 4. CENTRAL ROYAL MEDALLION SEAL BUTTON (Centered over the slit) */}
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
              <RoyalMedallionButton size={128} initials="AA" interactive />

              {/* Luminous Pulsing Halo Glow around Medallion */}
              {!animating && (
                <div className="absolute inset-0 rounded-full border-2 border-[#C7A76A]/50 animate-ping opacity-60 pointer-events-none" />
              )}
            </motion.div>

            {/* 5. TAP TO OPEN INSTRUCTION BADGE */}
            {!animating && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 w-max text-center z-30 pointer-events-none"
              >
                <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B1320]/95 border-2 border-[#B08A45] shadow-[0_6px_30px_rgba(0,0,0,0.9)] backdrop-blur-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C7A76A] animate-pulse" />
                  <span className="text-[#F3EBDD] text-xs sm:text-sm font-sans-refined uppercase tracking-[0.22em] font-semibold">
                    {content.opening.tapToOpen}
                  </span>
                </div>
                <p className="text-xs text-[#D9C9AA] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] font-serif-luxury mt-2 italic">
                  {content.opening.tapInstruction}
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
