import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { RoyalMedallionButton } from './RoyalMedallionButton'
import { useLanguage } from '../context/LanguageContext'

export const EnvelopeOpening = ({ isOpen, onOpen, onSkip }) => {
  const { content, isGujarati, guestName } = useLanguage()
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
      const duration = 5.5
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
      filter.frequency.setValueAtTime(280, ctx.currentTime)
      filter.frequency.linearRampToValueAtTime(160, ctx.currentTime + 4.8)
      filter.Q.setValueAtTime(1.1, ctx.currentTime)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.001, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.0)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 5.2)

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
      // First wave of sand & creme sparkles
      confetti({
        particleCount: 45,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#E0C58F', '#F5F0E9', '#3C5070', '#0B1839'],
        ticks: 450,
        gravity: 0.35,
        scalar: 0.95,
        shapes: ['circle']
      })

      // Second wave of sapphire & gold petals as doors open wide
      setTimeout(() => {
        confetti({
          particleCount: 40,
          spread: 120,
          origin: { y: 0.45 },
          colors: ['#E0C58F', '#3C5070', '#0B1839', '#D9CBC2'],
          ticks: 480,
          gravity: 0.32,
          scalar: 1.25,
          shapes: ['circle']
        })
      }, 1600)

      // Third wave as doors fully clear
      setTimeout(() => {
        confetti({
          particleCount: 30,
          spread: 140,
          origin: { y: 0.4 },
          colors: ['#E0C58F', '#F5F0E9', '#D9CBC2'],
          ticks: 500,
          gravity: 0.3,
          scalar: 0.9,
          shapes: ['circle']
        })
      }, 3200)
    } catch (e) {
      console.log('Confetti triggered', e)
    }
  }

  const handleOpenClick = () => {
    if (animating || fullyOpened) return
    setAnimating(true)
    playDoorSound()
    triggerGoldPetals()

    // Majestic slow door opening (5.3s total animation time before transition)
    setTimeout(() => {
      setFullyOpened(true)
      onOpen()
    }, 5300)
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
          className={`fixed inset-0 w-full h-[100svh] max-h-[100svh] z-50 overflow-hidden select-none flex items-center justify-center p-0 sm:p-6 md:p-8 touch-none overscroll-none ${
            animating ? 'pointer-events-none' : ''
          }`}
          style={{ perspective: 2200 }}
        >
          {/* Ambient Backdrop Behind Doors (Fades smoothly to reveal website directly as doors swing open) */}
          <motion.div
            className="absolute inset-0 pointer-events-none bg-[#0c1833]"
            animate={animating ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(60,80,112,0.3)_0%,rgba(11,24,57,0.98)_75%)]"
            animate={animating ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
          />

          {/* LUXURY INVITATION FOLIO STAGE
              - Mobile (<sm): Full-screen immersive edge-to-edge experience (fit to dynamic viewport)
              - PC (sm+): Elegant, portrait-proportioned luxury wedding folio card (max-w-[540px])
          */}
          <div
            className="relative w-full h-full max-h-[100svh] sm:max-w-[500px] md:max-w-[540px] sm:h-[88vh] sm:max-h-[780px] sm:min-h-[580px] preserve-3d cursor-pointer"
            onClick={handleOpenClick}
          >
            {/* Ambient Drop Shadow behind folio on PC */}
            <motion.div
              className="absolute inset-0 sm:rounded-2xl shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_60px_rgba(11,24,57,0.6)] pointer-events-none"
              animate={animating ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 1.5 }}
            />

            {/* 1. LEFT DOOR PANEL */}
            <motion.div
              className="absolute top-0 left-0 w-1/2 h-full z-20 origin-left preserve-3d overflow-hidden bg-[#0c1833] shadow-[4px_0_15px_rgba(0,0,0,0.7)] border-r border-[#E0C58F]/20 sm:rounded-l-2xl"
              animate={
                animating
                  ? {
                      // Full 3D palace door opening: swings out to -165deg
                      rotateY: -165,
                      boxShadow: '50px 0 100px rgba(0,0,0,0.95)',
                      transition: { duration: 5.2, ease: [0.25, 0, 0.15, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Luxury Blue Door Pattern (Left Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#0c1833]">
                <img
                  src="/assets/TempDoor.png"
                  alt="Royal Sapphire Palace Door Left"
                  className="absolute top-0 left-0 w-[200%] h-full max-w-none object-fill filter contrast-[1.03] brightness-[1.01]"
                />

                {/* Ambient 3D Depth Shading */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20 pointer-events-none" />

                {/* GLOSSY LACQUER / SATIN FINISH OVERLAY */}
                <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.06)_0%,transparent_30%,rgba(255,255,255,0.04)_50%,transparent_80%)] pointer-events-none" />

                {/* Dynamic Lighting Shift that darkens the panel face as it rotates past 90 degrees */}
                <motion.div
                  className="absolute inset-0 bg-black pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={animating ? { opacity: 0.7 } : { opacity: 0 }}
                  transition={{ duration: 5.0, ease: 'easeIn' }}
                />
              </div>

              {/* Delicate Slit Edge Hairline Rim (Right edge of left door) */}
              <div className="absolute top-0 right-0 bottom-0 w-[1px] bg-gradient-to-b from-[#E0C58F]/70 via-[#F5F0E9] to-[#D9CBC2]/70 shadow-[1px_0_2px_rgba(0,0,0,0.4)] z-10" />
            </motion.div>

            {/* 2. RIGHT DOOR PANEL */}
            <motion.div
              className="absolute top-0 right-0 w-1/2 h-full z-20 origin-right preserve-3d overflow-hidden bg-[#0c1833] shadow-[-4px_0_15px_rgba(0,0,0,0.7)] border-l border-[#E0C58F]/20 sm:rounded-r-2xl"
              animate={
                animating
                  ? {
                      // Full 3D palace door opening: swings out to 165deg
                      rotateY: 165,
                      boxShadow: '-50px 0 100px rgba(0,0,0,0.95)',
                      transition: { duration: 5.2, ease: [0.25, 0, 0.15, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Luxury Blue Door Pattern (Right Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#0c1833]">
                <img
                  src="/assets/TempDoor.png"
                  alt="Royal Sapphire Palace Door Right"
                  className="absolute top-0 right-0 w-[200%] h-full max-w-none object-fill filter contrast-[1.03] brightness-[1.01]"
                />

                {/* Ambient 3D Depth Shading */}
                <div className="absolute inset-0 bg-gradient-to-l from-black/30 via-transparent to-black/20 pointer-events-none" />

                {/* GLOSSY LACQUER / SATIN FINISH OVERLAY */}
                <div className="absolute inset-0 bg-[linear-gradient(235deg,rgba(255,255,255,0.06)_0%,transparent_30%,rgba(255,255,255,0.04)_50%,transparent_80%)] pointer-events-none" />

                {/* Dynamic Lighting Shift that darkens the panel face as it rotates past 90 degrees */}
                <motion.div
                  className="absolute inset-0 bg-black pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={animating ? { opacity: 0.7 } : { opacity: 0 }}
                  transition={{ duration: 5.0, ease: 'easeIn' }}
                />
              </div>

              {/* Delicate Slit Edge Hairline Rim (Left edge of right door) */}
              <div className="absolute top-0 left-0 bottom-0 w-[1px] bg-gradient-to-b from-[#E0C58F]/70 via-[#F5F0E9] to-[#D9CBC2]/70 shadow-[-1px_0_2px_rgba(0,0,0,0.4)] z-10" />
            </motion.div>

            {/* 3. FLUSH SEAM BACKLIGHT ACCENT */}
            <div className="absolute inset-0 flex justify-center z-15 pointer-events-none">
              <motion.div
                className="h-full w-[1px] flex items-center justify-center overflow-hidden"
                initial={{ opacity: 1 }}
                animate={animating ? { opacity: 0, transition: { duration: 1.0, ease: 'easeOut' } } : { opacity: 1 }}
              >
                {/* Subtle golden ambient light ray between doors */}
                <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[#F5F0E9] to-transparent shadow-[0_0_8px_rgba(245,240,233,0.8),0_0_16px_rgba(224,197,143,0.5)] opacity-80" />
              </motion.div>
            </div>


            {/* 4. CENTRAL BROOCH INTERACTIVE PULSING AURA (Aligned directly with the door's built-in brooch) */}
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <motion.div
                animate={
                  animating
                    ? {
                        scale: 1.25,
                        opacity: 0,
                        transition: { duration: 1.5, ease: 'easeOut' }
                      }
                    : { scale: [1, 1.04, 1] }
                }
                transition={
                  !animating
                    ? { repeat: Infinity, duration: 3.2, ease: 'easeInOut' }
                    : undefined
                }
                className="relative flex items-center justify-center"
              >
                {/* Luminous Pulsing Halo Glow around Brooch */}
                {!animating && (
                  <>
                    <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full border-2 border-[#E0C58F]/60 animate-ping opacity-60 pointer-events-none" />
                    <div className="absolute w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border border-[#F5F0E9]/50 shadow-[0_0_25px_rgba(224,197,143,0.55)] pointer-events-none" />
                  </>
                )}
              </motion.div>
            </div>

            {/* 5. PERSONALIZED DOOR GREETING & TAP TO OPEN INSTRUCTION BADGE */}
            {!animating && (
              <div className="absolute bottom-6 sm:bottom-8 pb-[env(safe-area-inset-bottom,0px)] inset-x-0 flex flex-col items-center z-30 pointer-events-none px-4">
                {guestName && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.7 }}
                    className="mb-3 sm:mb-4 flex justify-center w-full"
                  >
                    <div className="inline-flex flex-col items-center px-5 sm:px-7 py-2 sm:py-2.5 rounded-2xl bg-[#0B1839]/90 border border-[#E0C58F]/70 shadow-[0_10px_32px_rgba(0,0,0,0.9),0_0_22px_rgba(224,197,143,0.18)] backdrop-blur-md max-w-[90vw] sm:max-w-[440px]">
                      <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.26em] text-[#E0C58F]/90 mb-0.5">
                        {isGujarati ? '✦ સાદર સ્નેહભર્યું આમંત્રણ ✦' : '✦ CORDIAL INVITATION FOR ✦'}
                      </span>
                      <p className="text-lg sm:text-2xl font-royal font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F5F0E9] to-[#E0C58F] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] text-center break-words leading-snug">
                        {isGujarati ? `નમસ્તે ${guestName}` : `Hello ${guestName}`}
                      </p>
                    </div>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#0B1839]/95 border-2 border-[#E0C58F] shadow-[0_6px_30px_rgba(0,0,0,0.9)] backdrop-blur-md">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#E0C58F] animate-pulse" />
                    <span className="text-[#F5F0E9] text-xs sm:text-sm font-sans-refined uppercase tracking-[0.22em] font-semibold">
                      {content.opening.tapToOpen}
                    </span>
                  </div>
                  <p className="text-xs text-[#E0C58F] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] font-serif-luxury mt-2 italic">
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
