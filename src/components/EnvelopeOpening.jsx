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

  // Prevent background site scrolling until the door is completely opened
  useEffect(() => {
    if (!fullyOpened) {
      const prevBodyOverflow = document.body.style.overflow
      const prevHtmlOverflow = document.documentElement.style.overflow
      const prevTouchAction = document.body.style.touchAction

      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
      document.body.style.touchAction = 'none'
      window.scrollTo(0, 0)

      return () => {
        document.body.style.overflow = prevBodyOverflow
        document.documentElement.style.overflow = prevHtmlOverflow
        document.body.style.touchAction = prevTouchAction
      }
    } else {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      document.body.style.touchAction = ''
    }
  }, [fullyOpened])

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
          className="fixed inset-0 w-screen h-screen z-50 overflow-hidden select-none bg-[#070D17] flex items-center justify-center p-0 sm:p-6 md:p-8 touch-none overscroll-none"
          style={{ perspective: 2200 }}
        >
          {/* Subtle Ambient Background Glow Behind Folio */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(199,167,106,0.18)_0%,rgba(7,13,23,0.98)_75%)]" />

          {/* LUXURY INVITATION FOLIO STAGE
              - Mobile (<sm): Full-screen immersive edge-to-edge experience
              - PC (sm+): Elegant, portrait-proportioned luxury wedding folio card (max-w-[540px])
          */}
          <div
            className="relative w-full h-full sm:max-w-[500px] md:max-w-[540px] sm:h-[88vh] sm:max-h-[780px] sm:min-h-[580px] preserve-3d cursor-pointer"
            onClick={handleOpenClick}
          >
            {/* Ambient Drop Shadow behind folio on PC */}
            <div className="absolute inset-0 sm:rounded-2xl shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_60px_rgba(176,138,69,0.15)] pointer-events-none" />

            {/* INNER CARD PREVIEW (Framed inside the folio, revealed as doors swing open) */}
            <div className="absolute inset-0 p-3 sm:p-5 pointer-events-none flex items-center justify-center">
              <div className="w-full h-full sm:rounded-xl paper-ivory border-2 border-[#B08A45]/70 p-6 sm:p-8 text-center shadow-[0_25px_80px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center relative overflow-hidden">
                {/* Inner Card Border Echo */}
                <div className="absolute inset-2 border border-[#B08A45]/35 rounded-lg pointer-events-none" />

                <div className="w-14 h-14 sm:w-16 sm:h-16 mb-2 opacity-90">
                  <RoyalMedallionButton size={56} initials="AA" interactive={false} />
                </div>
                <p className="text-[#B08A45] text-[11px] sm:text-xs uppercase tracking-[0.25em] font-serif-luxury font-bold">
                  || SHREE GANESHAY NAMAH ||
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#101B2D] font-royal my-2 sm:my-3 tracking-widest font-semibold">
                  {content.couple.bride} & {content.couple.groom}
                </h2>
                <p className="text-xs sm:text-sm text-[#40372D]/85 font-serif-luxury italic max-w-xs sm:max-w-sm leading-relaxed line-clamp-3">
                  {content.invitation.invitationText}
                </p>
                <div className="mt-4 px-4 py-1.5 rounded-full border border-[#B08A45]/60 text-[10.5px] uppercase tracking-widest font-sans-refined text-[#B08A45] font-semibold">
                  {content.eventDetails.day} • {content.eventDetails.date} {content.eventDetails.monthYear}
                </div>
              </div>
            </div>

            {/* 1. LEFT DOOR PANEL */}
            <motion.div
              className="absolute top-0 left-0 w-[calc(50%-3px)] sm:w-[calc(50%-4px)] h-full z-20 origin-left preserve-3d overflow-hidden bg-[#101B2D] shadow-[6px_0_25px_rgba(0,0,0,0.85)] border-r border-[#6B4E1B]/60 sm:rounded-l-2xl"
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
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-18 sm:h-22 bg-[#0E1726]/95 border-t-2 border-b-2 border-r-2 border-[#B08A45] shadow-2xl flex items-center justify-end pr-3 overflow-hidden">
                  <div className="w-full h-full opacity-40 bg-[linear-gradient(90deg,transparent,rgba(199,167,106,0.35))]" />
                  {/* Subtle Gold Pinstripe Echo inside belly band */}
                  <div className="absolute top-1.5 bottom-1.5 left-0 right-0 border-t border-b border-[#C7A76A]/30 pointer-events-none" />
                </div>
              </div>

              {/* GLOSSY SLIT BEADING & SPECULAR HIGHLIGHT (Right edge of left door) */}
              <div className="absolute top-0 right-0 bottom-0 w-[6px] sm:w-[7px] bg-gradient-to-r from-[#8C6928] via-[#FAF5EE] to-[#C7A76A] border-l border-[#B08A45] shadow-[2px_0_6px_rgba(0,0,0,0.6)] z-10" />
              <div className="absolute top-0 right-[7px] bottom-0 w-[1.5px] bg-gradient-to-b from-[#FFFFFF]/30 via-[#FFFFFF]/90 to-[#FFFFFF]/30 z-10" />

              {/* Glossy Slit Edge Gleam */}
              <div className="absolute top-0 right-0 bottom-0 w-3 bg-gradient-to-l from-white/20 to-transparent pointer-events-none z-10" />
            </motion.div>

            {/* 2. RIGHT DOOR PANEL */}
            <motion.div
              className="absolute top-0 right-0 w-[calc(50%-3px)] sm:w-[calc(50%-4px)] h-full z-20 origin-right preserve-3d overflow-hidden bg-[#101B2D] shadow-[-6px_0_25px_rgba(0,0,0,0.85)] border-l border-[#6B4E1B]/60 sm:rounded-r-2xl"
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
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-18 sm:h-22 bg-[#0E1726]/95 border-t-2 border-b-2 border-l-2 border-[#B08A45] shadow-2xl flex items-center justify-start pl-3 overflow-hidden">
                  <div className="w-full h-full opacity-40 bg-[linear-gradient(270deg,transparent,rgba(199,167,106,0.35))]" />
                  {/* Subtle Gold Pinstripe Echo inside belly band */}
                  <div className="absolute top-1.5 bottom-1.5 left-0 right-0 border-t border-b border-[#C7A76A]/30 pointer-events-none" />
                </div>
              </div>

              {/* GLOSSY SLIT BEADING & SPECULAR HIGHLIGHT (Left edge of right door) */}
              <div className="absolute top-0 left-0 bottom-0 w-[6px] sm:w-[7px] bg-gradient-to-l from-[#8C6928] via-[#FAF5EE] to-[#C7A76A] border-r border-[#B08A45] shadow-[-2px_0_6px_rgba(0,0,0,0.6)] z-10" />
              <div className="absolute top-0 left-[7px] bottom-0 w-[1.5px] bg-gradient-to-b from-[#FFFFFF]/30 via-[#FFFFFF]/90 to-[#FFFFFF]/30 z-10" />

              {/* Glossy Slit Edge Gleam */}
              <div className="absolute top-0 left-0 bottom-0 w-3 bg-gradient-to-r from-white/20 to-transparent pointer-events-none z-10" />
            </motion.div>

            {/* 3. SLIGHT GAP REVEAL & LUMINOUS BACKLIGHT SEAM (Rigidly Centered) */}
            <div className="absolute inset-0 flex justify-center z-15 pointer-events-none">
              <motion.div
                className="h-full w-3 sm:w-4 flex items-center justify-center overflow-hidden"
                initial={{ opacity: 1 }}
                animate={animating ? { opacity: 0, transition: { duration: 0.8, ease: 'easeOut' } } : { opacity: 1 }}
              >
                {/* Deep dark architectural shadow backing inside the door gap */}
                <div className="w-full h-full bg-[#060B14] shadow-[inset_0_0_8px_rgba(0,0,0,0.95)]" />
                {/* Golden Ambient Light Ray shining through the vertical door gap */}
                <div className="absolute inset-y-0 w-1 sm:w-1.5 bg-gradient-to-b from-transparent via-[#FFF0CD] to-transparent shadow-[0_0_12px_rgba(255,235,185,0.95),0_0_24px_rgba(199,167,106,0.6)] opacity-90 animate-pulse" />
              </motion.div>
            </div>

            {/* 4. CENTRAL ROYAL MEDALLION SEAL BUTTON (100% Guaranteed Mathematical Dead Center) */}
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <motion.div
                animate={
                  animating
                    ? {
                        scale: 1.15,
                        opacity: 0,
                        y: -70,
                        transition: { duration: 1.2, ease: 'easeOut' }
                      }
                    : { scale: [1, 1.025, 1] }
                }
                transition={
                  !animating
                    ? { repeat: Infinity, duration: 3.2, ease: 'easeInOut' }
                    : undefined
                }
                className="relative flex items-center justify-center"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex items-center justify-center">
                  <RoyalMedallionButton size="100%" initials="AA" interactive />
                </div>

                {/* Luminous Pulsing Halo Glow around Medallion */}
                {!animating && (
                  <div className="absolute -inset-1 rounded-full border-2 border-[#C7A76A]/50 animate-ping opacity-60 pointer-events-none" />
                )}
              </motion.div>
            </div>

            {/* 5. TAP TO OPEN INSTRUCTION BADGE (Rigid Centering via inset-x-0 flex justify-center) */}
            {!animating && (
              <div className="absolute bottom-5 sm:bottom-7 inset-x-0 flex justify-center z-30 pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-center px-4"
                >
                  <div className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#0B1320]/95 border-2 border-[#B08A45] shadow-[0_6px_30px_rgba(0,0,0,0.9)] backdrop-blur-md">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#C7A76A] animate-pulse" />
                    <span className="text-[#F3EBDD] text-xs sm:text-sm font-sans-refined uppercase tracking-[0.22em] font-semibold">
                      {content.opening.tapToOpen}
                    </span>
                  </div>
                  <p className="text-xs text-[#D9C9AA] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] font-serif-luxury mt-2 italic">
                    {content.opening.tapInstruction}
                  </p>
                </motion.div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
