import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { BotanicalCorner } from './BotanicalOrnaments'
import { MonogramSeal } from './MonogramSeal'
import { useLanguage } from '../context/LanguageContext'

export const EnvelopeOpening = ({ isOpen, onOpen, onSkip }) => {
  const { content, isGujarati } = useLanguage()
  const [animating, setAnimating] = useState(false)
  const [fullyOpened, setFullyOpened] = useState(isOpen)
  const soundPlayedRef = useRef(false)

  // Paper rustle audio synthesis via Web Audio
  const playPaperSound = () => {
    if (soundPlayedRef.current) return
    soundPlayedRef.current = true
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioCtx()

      // Generate subtle pink noise filtered to sound like luxury cardstock unfolding
      const bufferSize = ctx.sampleRate * 1.8
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const output = noiseBuffer.getChannelData(0)
      let b0 = 0, b1 = 0, b2 = 0
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1
        b0 = 0.99 * b0 + white * 0.05
        b1 = 0.95 * b1 + white * 0.1
        b2 = 0.85 * b2 + white * 0.2
        output[i] = (b0 + b1 + b2) * 0.07
      }

      const whiteNoise = ctx.createBufferSource()
      whiteNoise.buffer = noiseBuffer

      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(450, ctx.currentTime)
      filter.Q.setValueAtTime(0.7, ctx.currentTime)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.001, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.3)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.6)

      whiteNoise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      whiteNoise.start(ctx.currentTime)
    } catch {
      // Audio autoplay policy fallback
    }
  }

  // Floating gold dust and subtle rose petals
  const triggerGoldPetals = () => {
    try {
      // Shimmering gold foil sparkles
      confetti({
        particleCount: 45,
        spread: 70,
        origin: { y: 0.55 },
        colors: ['#C7A76A', '#B08A45', '#F5E6C8', '#E9D7B0'],
        ticks: 220,
        gravity: 0.6,
        scalar: 0.85,
        shapes: ['circle']
      })

      // Soft rose petals
      setTimeout(() => {
        confetti({
          particleCount: 25,
          spread: 90,
          origin: { y: 0.45 },
          colors: ['#8C253B', '#B8324F', '#C7A76A'],
          ticks: 260,
          gravity: 0.5,
          scalar: 1.1,
          shapes: ['circle']
        })
      }, 350)
    } catch (e) {
      console.log('Confetti triggered', e)
    }
  }

  const handleOpenClick = () => {
    if (animating || fullyOpened) return
    setAnimating(true)
    playPaperSound()
    triggerGoldPetals()

    // Smooth transition timing
    setTimeout(() => {
      setFullyOpened(true)
      onOpen()
    }, 2000)
  }

  // If already opened and not animating, unmount
  if (fullyOpened && !animating) {
    return null
  }

  return (
    <AnimatePresence>
      {!fullyOpened && (
        <motion.div
          key="envelope-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070D17]/95 backdrop-blur-xl p-4 sm:p-6 overflow-hidden select-none"
          style={{ perspective: 1400 }}
        >
          {/* Subtle Ambient Background Lighting */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(199,167,106,0.12)_0%,rgba(11,19,32,0.9)_70%)]" />

          {/* Skip Intro Button in top right */}
          <button
            onClick={onSkip}
            className="absolute top-6 right-6 z-30 px-4 py-1.5 rounded-full border border-[#B08A45]/40 text-[#D9C9AA] text-xs font-sans-refined uppercase tracking-widest hover:text-[#F3EBDD] hover:border-[#B08A45] hover:bg-[#101B2D]/60 transition-all duration-300"
          >
            {content.opening.skipIntro}
          </button>

          {/* The Physical Wedding Folio Container */}
          <motion.div
            className="relative w-full max-w-[440px] aspect-[1/1.48] rounded-xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_30px_rgba(176,138,69,0.2)] preserve-3d cursor-pointer"
            onClick={handleOpenClick}
            whileHover={!animating ? { scale: 1.015 } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* INNER CARD (Visible underneath as doors split open) */}
            <div className="absolute inset-0 rounded-xl paper-ivory border-2 border-[#B08A45]/60 flex flex-col items-center justify-center p-6 text-center shadow-inner overflow-hidden">
              <div className="w-10 h-10 mb-3 opacity-70">
                <MonogramSeal size={40} initials="K N" />
              </div>
              <p className="text-[#B08A45] text-xs uppercase tracking-[0.25em] font-serif-luxury">
                || SHREE GANESHAY NAMAH ||
              </p>
              <h2 className="text-2xl text-[#101B2D] font-royal my-2 tracking-wide">
                {content.couple.bride} & {content.couple.groom}
              </h2>
              <p className="text-xs text-[#40372D]/80 font-serif-luxury italic">
                {content.invitation.invitationText}
              </p>
            </div>

            {/* LEFT FOLIO DOOR */}
            <motion.div
              className="absolute top-0 left-0 w-1/2 h-full z-20 origin-left preserve-3d overflow-hidden rounded-l-xl border-t-2 border-b-2 border-l-2 border-[#B08A45]/80 bg-[#101B2D] shadow-[5px_0_20px_rgba(0,0,0,0.5)]"
              animate={
                animating
                  ? {
                      rotateY: -115,
                      boxShadow: '20px 0 40px rgba(0,0,0,0.7)',
                      transition: { duration: 1.9, ease: [0.25, 1, 0.5, 1] }
                    }
                  : { rotateY: 0 }
              }
              style={{
                backgroundImage:
                  'radial-gradient(circle at 100% 50%, rgba(23,36,58,0.8) 0%, rgba(16,27,45,0.98) 100%)'
              }}
            >
              {/* Inner Double Gold Border */}
              <div className="absolute inset-3 sm:inset-4 border-t border-b border-l border-[#B08A45]/60 pointer-events-none" />
              <div className="absolute inset-4 sm:inset-5 border-t border-b border-l border-[#B08A45]/30 pointer-events-none" />

              {/* Corner Floral Line Art */}
              <div className="absolute top-4 left-4 pointer-events-none opacity-80">
                <BotanicalCorner className="w-16 h-16 text-[#C7A76A]" position="top-left" />
              </div>
              <div className="absolute bottom-4 left-4 pointer-events-none opacity-80">
                <BotanicalCorner className="w-16 h-16 text-[#C7A76A]" position="bottom-left" />
              </div>

              {/* Belly Band Left Half */}
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-16 bg-[#132035] border-t border-b border-[#B08A45]/80 flex items-center justify-end pr-2 overflow-hidden shadow-md">
                <div className="w-full h-full opacity-30 flex items-center justify-end">
                  <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#B08A45]" />
                </div>
              </div>

              {/* Texture & paper gleam */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgba(255,255,255,0.04)_0%,transparent_60%)] pointer-events-none" />
            </motion.div>

            {/* RIGHT FOLIO DOOR */}
            <motion.div
              className="absolute top-0 right-0 w-1/2 h-full z-20 origin-right preserve-3d overflow-hidden rounded-r-xl border-t-2 border-b-2 border-r-2 border-[#B08A45]/80 bg-[#101B2D] shadow-[-5px_0_20px_rgba(0,0,0,0.5)]"
              animate={
                animating
                  ? {
                      rotateY: 115,
                      boxShadow: '-20px 0 40px rgba(0,0,0,0.7)',
                      transition: { duration: 1.9, ease: [0.25, 1, 0.5, 1] }
                    }
                  : { rotateY: 0 }
              }
              style={{
                backgroundImage:
                  'radial-gradient(circle at 0% 50%, rgba(23,36,58,0.8) 0%, rgba(16,27,45,0.98) 100%)'
              }}
            >
              {/* Inner Double Gold Border */}
              <div className="absolute inset-3 sm:inset-4 border-t border-b border-r border-[#B08A45]/60 pointer-events-none" />
              <div className="absolute inset-4 sm:inset-5 border-t border-b border-r border-[#B08A45]/30 pointer-events-none" />

              {/* Corner Floral Line Art */}
              <div className="absolute top-4 right-4 pointer-events-none opacity-80">
                <BotanicalCorner className="w-16 h-16 text-[#C7A76A]" position="top-right" />
              </div>
              <div className="absolute bottom-4 right-4 pointer-events-none opacity-80">
                <BotanicalCorner className="w-16 h-16 text-[#C7A76A]" position="bottom-right" />
              </div>

              {/* Belly Band Right Half */}
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-16 bg-[#132035] border-t border-b border-[#B08A45]/80 flex items-center justify-start pl-2 overflow-hidden shadow-md">
                <div className="w-full h-full opacity-30 flex items-center justify-start">
                  <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#B08A45]" />
                </div>
              </div>

              {/* Texture & paper gleam */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(255,255,255,0.04)_0%,transparent_60%)] pointer-events-none" />
            </motion.div>

            {/* CENTRAL MONOGRAM WAX SEAL */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
              animate={
                animating
                  ? {
                      scale: 1.15,
                      opacity: 0,
                      y: '-60%',
                      transition: { duration: 1.2, ease: 'easeOut' }
                    }
                  : { scale: [1, 1.03, 1] }
              }
              transition={
                !animating
                  ? { repeat: Infinity, duration: 3.5, ease: 'easeInOut' }
                  : undefined
              }
            >
              <MonogramSeal size={96} initials="K N" interactive />
              
              {/* Pulsing ring around seal */}
              {!animating && (
                <div className="absolute inset-0 rounded-full border border-[#C7A76A]/40 animate-ping opacity-75 pointer-events-none" />
              )}
            </motion.div>

            {/* TAP TO OPEN INSTRUCTION BADGE */}
            {!animating && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-max text-center z-30"
              >
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#101B2D]/90 border border-[#B08A45] shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
                  <span className="w-2 h-2 rounded-full bg-[#C7A76A] animate-pulse" />
                  <span className="text-[#F3EBDD] text-xs font-sans-refined uppercase tracking-[0.2em]">
                    {content.opening.tapToOpen}
                  </span>
                </div>
                <p className="text-[11px] text-[#D9C9AA]/70 font-serif-luxury mt-1.5 italic">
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
