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
        colors: ['#D8C4AC', '#EEE4DA', '#C8A49F', '#4D0E13'],
        ticks: 450,
        gravity: 0.35,
        scalar: 0.95,
        shapes: ['circle']
      })

      // Second wave of burgundy petals as doors open wide
      setTimeout(() => {
        confetti({
          particleCount: 40,
          spread: 120,
          origin: { y: 0.45 },
          colors: ['#4D0E13', '#C8A49F', '#D8C4AC'],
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
          colors: ['#D8C4AC', '#EEE4DA', '#C8A49F'],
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
          className="fixed inset-0 w-full h-[100dvh] max-h-[100dvh] z-50 overflow-hidden select-none bg-[#140204] flex items-center justify-center p-0 sm:p-6 md:p-8 touch-none overscroll-none"
          style={{ perspective: 2200 }}
        >
          {/* Subtle Ambient Background Glow Behind Folio */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(200,164,159,0.16)_0%,rgba(20,2,4,0.98)_75%)]" />

          {/* LUXURY INVITATION FOLIO STAGE
              - Mobile (<sm): Full-screen immersive edge-to-edge experience (fit to dynamic viewport)
              - PC (sm+): Elegant, portrait-proportioned luxury wedding folio card (max-w-[540px])
          */}
          <div
            className="relative w-full h-full max-h-[100dvh] sm:max-w-[500px] md:max-w-[540px] sm:h-[88vh] sm:max-h-[780px] sm:min-h-[580px] preserve-3d cursor-pointer"
            onClick={handleOpenClick}
          >
            {/* Ambient Drop Shadow behind folio on PC */}
            <div className="absolute inset-0 sm:rounded-2xl shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_60px_rgba(77,14,19,0.4)] pointer-events-none" />

            {/* INNER CARD PREVIEW (Framed inside the folio, revealed as doors swing open) */}
            <div className="absolute inset-0 p-3 sm:p-5 pointer-events-none flex items-center justify-center">
              <div className="w-full h-full sm:rounded-xl paper-ivory border-2 border-[#D8C4AC]/80 p-6 sm:p-8 text-center shadow-[0_25px_80px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center relative overflow-hidden">
                {/* Inner Card Border Echo */}
                <div className="absolute inset-2 border border-[#D8C4AC]/40 rounded-lg pointer-events-none" />

                <div className="w-14 h-14 sm:w-16 sm:h-16 mb-2 opacity-90">
                  <RoyalMedallionButton size={56} initials="AA" interactive={false} />
                </div>
                <p className="text-[#C8A49F] text-[11px] sm:text-xs uppercase tracking-[0.25em] font-serif-luxury font-bold">
                  || SHREE GANESHAY NAMAH ||
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#4D0E13] font-royal my-2 sm:my-3 tracking-widest font-semibold">
                  {content.couple.bride} & {content.couple.groom}
                </h2>
                <p className="text-xs sm:text-sm text-[#2B070A]/85 font-serif-luxury italic max-w-xs sm:max-w-sm leading-relaxed line-clamp-3">
                  {content.invitation.invitationText}
                </p>
                <div className="mt-4 px-4 py-1.5 rounded-full border border-[#D8C4AC] bg-[#EEE4DA]/60 text-[10.5px] uppercase tracking-widest font-sans-refined text-[#4D0E13] font-semibold">
                  {content.eventDetails.day} • {content.eventDetails.date} {content.eventDetails.monthYear}
                </div>
              </div>
            </div>

            {/* 1. LEFT DOOR PANEL */}
            <motion.div
              className="absolute top-0 left-0 w-[calc(50%-3px)] sm:w-[calc(50%-4px)] h-full z-20 origin-left preserve-3d overflow-hidden bg-[#240408] shadow-[6px_0_25px_rgba(0,0,0,0.85)] border-r border-[#6B4E1B]/60 sm:rounded-l-2xl"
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
              {/* Luxury Red Marble & Ribbon Door Pattern (Left Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#240408]">
                <img
                  src="/assets/door_red.jpg"
                  alt="Royal Red Marble Door Left"
                  className="absolute top-0 left-0 w-[calc(200%+6px)] sm:w-[calc(200%+8px)] h-full max-w-none object-fill filter contrast-[1.04] brightness-[1.02]"
                />

                {/* Ambient 3D Depth Shading */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/30 pointer-events-none" />

                {/* GLOSSY LACQUER / SATIN FINISH OVERLAY */}
                <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.08)_0%,transparent_30%,rgba(255,255,255,0.05)_50%,transparent_80%)] pointer-events-none" />

                {/* Dynamic Lighting Shift that darkens the panel face as it rotates past 90 degrees */}
                <motion.div
                  className="absolute inset-0 bg-black pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={animating ? { opacity: 0.7 } : { opacity: 0 }}
                  transition={{ duration: 5.0, ease: 'easeIn' }}
                />
              </div>

              {/* Glossy Slit Edge Rim & Specular Highlight (Right edge of left door) */}
              <div className="absolute top-0 right-0 bottom-0 w-[3px] bg-gradient-to-b from-[#D8C4AC] via-[#EEE4DA] to-[#C8A49F] shadow-[1px_0_4px_rgba(0,0,0,0.6)] z-10" />
              <div className="absolute top-0 right-0 bottom-0 w-3 bg-gradient-to-l from-white/20 to-transparent pointer-events-none z-10" />
            </motion.div>

            {/* 2. RIGHT DOOR PANEL */}
            <motion.div
              className="absolute top-0 right-0 w-[calc(50%-3px)] sm:w-[calc(50%-4px)] h-full z-20 origin-right preserve-3d overflow-hidden bg-[#240408] shadow-[-6px_0_25px_rgba(0,0,0,0.85)] border-l border-[#6B4E1B]/60 sm:rounded-r-2xl"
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
              {/* Luxury Red Marble & Ribbon Door Pattern (Right Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#240408]">
                <img
                  src="/assets/door_red.jpg"
                  alt="Royal Red Marble Door Right"
                  className="absolute top-0 right-0 w-[calc(200%+6px)] sm:w-[calc(200%+8px)] h-full max-w-none object-fill filter contrast-[1.04] brightness-[1.02]"
                />

                {/* Ambient 3D Depth Shading */}
                <div className="absolute inset-0 bg-gradient-to-l from-black/35 via-transparent to-black/30 pointer-events-none" />

                {/* GLOSSY LACQUER / SATIN FINISH OVERLAY */}
                <div className="absolute inset-0 bg-[linear-gradient(235deg,rgba(255,255,255,0.08)_0%,transparent_30%,rgba(255,255,255,0.05)_50%,transparent_80%)] pointer-events-none" />

                {/* Dynamic Lighting Shift that darkens the panel face as it rotates past 90 degrees */}
                <motion.div
                  className="absolute inset-0 bg-black pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={animating ? { opacity: 0.7 } : { opacity: 0 }}
                  transition={{ duration: 5.0, ease: 'easeIn' }}
                />
              </div>

              {/* Glossy Slit Edge Rim & Specular Highlight (Left edge of right door) */}
              <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-gradient-to-b from-[#D8C4AC] via-[#EEE4DA] to-[#C8A49F] shadow-[-1px_0_4px_rgba(0,0,0,0.6)] z-10" />
              <div className="absolute top-0 left-0 bottom-0 w-3 bg-gradient-to-r from-white/20 to-transparent pointer-events-none z-10" />
            </motion.div>

            {/* 3. SLIGHT GAP REVEAL & LUMINOUS BACKLIGHT SEAM (Rigidly Centered) */}
            <div className="absolute inset-0 flex justify-center z-15 pointer-events-none">
              <motion.div
                className="h-full w-3 sm:w-4 flex items-center justify-center overflow-hidden"
                initial={{ opacity: 1 }}
                animate={animating ? { opacity: 0, transition: { duration: 1.0, ease: 'easeOut' } } : { opacity: 1 }}
              >
                {/* Deep dark architectural shadow backing inside the door gap */}
                <div className="w-full h-full bg-[#1A0306] shadow-[inset_0_0_8px_rgba(0,0,0,0.95)]" />
                {/* Golden Ambient Light Ray shining through the vertical door gap */}
                <div className="absolute inset-y-0 w-1 sm:w-1.5 bg-gradient-to-b from-transparent via-[#EEE4DA] to-transparent shadow-[0_0_12px_rgba(238,228,218,0.95),0_0_24px_rgba(200,164,159,0.6)] opacity-90 animate-pulse" />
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
                        transition: { duration: 1.8, ease: 'easeOut' }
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
                  <div className="absolute -inset-1 rounded-full border-2 border-[#C8A49F]/50 animate-ping opacity-60 pointer-events-none" />
                )}
              </motion.div>
            </div>

            {/* 5. TAP TO OPEN INSTRUCTION BADGE (Rigid Centering via inset-x-0 flex justify-center, safe-area padded) */}
            {!animating && (
              <div className="absolute bottom-6 sm:bottom-8 pb-[env(safe-area-inset-bottom,0px)] inset-x-0 flex justify-center z-30 pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-center px-4"
                >
                  <div className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#2A0609]/95 border-2 border-[#D8C4AC] shadow-[0_6px_30px_rgba(0,0,0,0.9)] backdrop-blur-md">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#C8A49F] animate-pulse" />
                    <span className="text-[#EEE4DA] text-xs sm:text-sm font-sans-refined uppercase tracking-[0.22em] font-semibold">
                      {content.opening.tapToOpen}
                    </span>
                  </div>
                  <p className="text-xs text-[#D8C4AC] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] font-serif-luxury mt-2 italic">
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
