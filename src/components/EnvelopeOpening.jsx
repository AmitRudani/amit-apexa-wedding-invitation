import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { OvalCameoSeal } from './OvalCameoSeal'
import { useLanguage } from '../context/LanguageContext'

export const EnvelopeOpening = ({ isOpen, onOpen, onSkip }) => {
  const { content } = useLanguage()
  const [animating, setAnimating] = useState(false)
  const [fullyOpened, setFullyOpened] = useState(isOpen)
  // Allow toggling door theme between 'ivory' and 'navy'
  const [doorTheme, setDoorTheme] = useState('ivory')
  const soundPlayedRef = useRef(false)

  // Synchronize state when isOpen prop changes
  useEffect(() => {
    setFullyOpened(isOpen)
    if (!isOpen) {
      setAnimating(false)
      soundPlayedRef.current = false
    }
  }, [isOpen])

  // Realistic paper rustle / wooden door sound via Web Audio API
  const playPaperSound = () => {
    if (soundPlayedRef.current) return
    soundPlayedRef.current = true
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioCtx()

      const bufferSize = ctx.sampleRate * 2.0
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
      filter.frequency.setValueAtTime(400, ctx.currentTime)
      filter.Q.setValueAtTime(0.85, ctx.currentTime)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.001, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.3)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8)

      whiteNoise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      whiteNoise.start(ctx.currentTime)
    } catch {
      // Browser autoplay policy fallback
    }
  }

  // Floating gold sparkles and soft rose petals
  const triggerGoldPetals = () => {
    try {
      confetti({
        particleCount: 55,
        spread: 85,
        origin: { y: 0.5 },
        colors: ['#C7A76A', '#B08A45', '#FAF5EE', '#E3D5C1', '#D4BA7B'],
        ticks: 240,
        gravity: 0.55,
        scalar: 0.95,
        shapes: ['circle']
      })

      setTimeout(() => {
        confetti({
          particleCount: 35,
          spread: 100,
          origin: { y: 0.45 },
          colors: ['#8C253B', '#B8324F', '#C7A76A', '#FAF5EE'],
          ticks: 280,
          gravity: 0.45,
          scalar: 1.15,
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

    setTimeout(() => {
      setFullyOpened(true)
      onOpen()
    }, 2100)
  }

  const doorImageSrc =
    doorTheme === 'ivory'
      ? '/assets/embossed_ivory_gold.jpg'
      : '/assets/embossed_navy_gold.jpg'

  if (fullyOpened && !animating) {
    return null
  }

  return (
    <AnimatePresence>
      {!fullyOpened && (
        <motion.div
          key="envelope-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.85, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070D17]/95 backdrop-blur-2xl p-3 sm:p-6 overflow-hidden select-none"
          style={{ perspective: 1400 }}
        >
          {/* Ambient Lighting Gradient */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(234,220,203,0.14)_0%,rgba(7,13,23,0.92)_70%)]" />

          {/* Top Controls: Door Theme Switcher (Ivory Gold / Navy Gold) + Skip Intro */}
          <div className="absolute top-5 right-5 z-40 flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                setDoorTheme((t) => (t === 'ivory' ? 'navy' : 'ivory'))
              }}
              className="px-3.5 py-1.5 rounded-full border border-[#B08A45]/60 bg-[#101B2D]/80 hover:bg-[#17243A] text-[#F3EBDD] text-xs font-sans-refined uppercase tracking-widest transition-all duration-300 shadow-md cursor-pointer flex items-center gap-2"
              title="Switch Door Theme"
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-[#B08A45]"
                style={{ backgroundColor: doorTheme === 'ivory' ? '#F3EBDD' : '#101B2D' }}
              />
              <span className="hidden sm:inline">
                {doorTheme === 'ivory' ? 'Ivory Gold' : 'Royal Navy'}
              </span>
            </button>

            {/* Skip Intro Button */}
            <button
              onClick={onSkip}
              className="px-4 py-1.5 rounded-full border border-[#B08A45]/40 text-[#D9C9AA] text-xs font-sans-refined uppercase tracking-widest hover:text-[#F3EBDD] hover:border-[#B08A45] hover:bg-[#101B2D]/70 transition-all duration-300 shadow-md cursor-pointer"
            >
              {content.opening.skipIntro}
            </button>
          </div>

          {/* THE PHYSICAL DOUBLE DOOR CONTAINER */}
          <motion.div
            className="relative w-full max-w-[420px] h-[82vh] max-h-[720px] min-h-[500px] rounded-2xl shadow-[0_35px_100px_-15px_rgba(0,0,0,0.95),0_0_40px_rgba(176,138,69,0.3)] preserve-3d cursor-pointer overflow-hidden border-2 border-[#B08A45] bg-[#101B2D]"
            onClick={handleOpenClick}
            whileHover={!animating ? { scale: 1.012 } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* INNER CARD PREVIEW (Revealed inside as doors swing open) */}
            <div className="absolute inset-0 rounded-2xl paper-ivory border-2 border-[#B08A45]/60 flex flex-col items-center justify-center p-6 text-center shadow-inner overflow-hidden">
              <div className="w-12 h-12 mb-3 opacity-90">
                <OvalCameoSeal width={48} height={66} interactive={false} />
              </div>
              <p className="text-[#B08A45] text-xs uppercase tracking-[0.25em] font-serif-luxury font-bold">
                || SHREE GANESHAY NAMAH ||
              </p>
              <h2 className="text-3xl text-[#101B2D] font-royal my-3 tracking-widest font-semibold">
                {content.couple.bride} & {content.couple.groom}
              </h2>
              <p className="text-xs text-[#40372D]/80 font-serif-luxury italic max-w-xs leading-relaxed">
                {content.invitation.invitationText}
              </p>
              <div className="mt-4 px-3 py-1 rounded-full border border-[#B08A45]/40 text-[10px] uppercase tracking-widest font-sans-refined text-[#B08A45] font-semibold">
                {content.eventDetails.day} • {content.eventDetails.date} {content.eventDetails.monthYear}
              </div>
            </div>

            {/* LEFT DOOR PANEL (With Left Half of 3D Embossed Floral Damask Pattern) */}
            <motion.div
              className="absolute top-0 left-0 w-1/2 h-full z-20 origin-left preserve-3d overflow-hidden rounded-l-2xl border-t border-b border-l border-[#B08A45]/70 shadow-[6px_0_25px_rgba(0,0,0,0.5)]"
              animate={
                animating
                  ? {
                      rotateY: -115,
                      boxShadow: '30px 0 60px rgba(0,0,0,0.8)',
                      transition: { duration: 1.95, ease: [0.25, 1, 0.5, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Full-bleed 3D Embossed Floral Pattern (Left Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#EDE3D6]">
                <img
                  src={doorImageSrc}
                  alt="3D Embossed Floral Door Pattern Left"
                  className="absolute top-0 left-0 w-[200%] h-full max-w-none object-cover object-left filter contrast-[1.04] brightness-[1.02]"
                />
                
                {/* 3D Paper Curvature & Depth Shadow */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/25 pointer-events-none" />

                {/* Outer Inlay Gold Borders */}
                <div className="absolute inset-2 sm:inset-3 border-t border-b border-l border-[#B08A45]/60 pointer-events-none" />
                <div className="absolute inset-3 sm:inset-4 border-t border-b border-l border-[#B08A45]/30 pointer-events-none" />
              </div>

              {/* Raised Architectural Moulding Beading Strip on Right Edge of Left Door */}
              <div className="absolute top-0 right-0 bottom-0 w-[6px] bg-gradient-to-r from-[#C7A76A]/40 via-[#FAF5EE] to-[#8E7348] border-l border-[#B08A45] shadow-[2px_0_4px_rgba(0,0,0,0.35)] z-10" />
              <div className="absolute top-0 right-[7px] bottom-0 w-[1px] bg-[#FFFFFF]/80 z-10" />
            </motion.div>

            {/* RIGHT DOOR PANEL (With Right Half of 3D Embossed Floral Damask Pattern) */}
            <motion.div
              className="absolute top-0 right-0 w-1/2 h-full z-20 origin-right preserve-3d overflow-hidden rounded-r-2xl border-t border-b border-r border-[#B08A45]/70 shadow-[-6px_0_25px_rgba(0,0,0,0.5)]"
              animate={
                animating
                  ? {
                      rotateY: 115,
                      boxShadow: '-30px 0 60px rgba(0,0,0,0.8)',
                      transition: { duration: 1.95, ease: [0.25, 1, 0.5, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Full-bleed 3D Embossed Floral Pattern (Right Half) */}
              <div className="absolute inset-0 overflow-hidden bg-[#EDE3D6]">
                <img
                  src={doorImageSrc}
                  alt="3D Embossed Floral Door Pattern Right"
                  className="absolute top-0 right-0 w-[200%] h-full max-w-none object-cover object-right filter contrast-[1.04] brightness-[1.02]"
                />
                
                {/* 3D Paper Curvature & Depth Shadow */}
                <div className="absolute inset-0 bg-gradient-to-l from-black/15 via-transparent to-black/25 pointer-events-none" />

                {/* Outer Inlay Gold Borders */}
                <div className="absolute inset-2 sm:inset-3 border-t border-b border-r border-[#B08A45]/60 pointer-events-none" />
                <div className="absolute inset-3 sm:inset-4 border-t border-b border-r border-[#B08A45]/30 pointer-events-none" />
              </div>

              {/* Raised Architectural Moulding Beading Strip on Left Edge of Right Door */}
              <div className="absolute top-0 left-0 bottom-0 w-[6px] bg-gradient-to-l from-[#C7A76A]/40 via-[#FAF5EE] to-[#8E7348] border-r border-[#B08A45] shadow-[-2px_0_4px_rgba(0,0,0,0.35)] z-10" />
              <div className="absolute top-0 left-[7px] bottom-0 w-[1px] bg-[#FFFFFF]/80 z-10" />
            </motion.div>

            {/* CENTRAL OVAL CAMEO MEDALLION SEAL (Centered exactly over the split line) */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
              animate={
                animating
                  ? {
                      scale: 1.18,
                      opacity: 0,
                      y: '-65%',
                      transition: { duration: 1.1, ease: 'easeOut' }
                    }
                  : { scale: [1, 1.025, 1] }
              }
              transition={
                !animating
                  ? { repeat: Infinity, duration: 3.2, ease: 'easeInOut' }
                  : undefined
              }
            >
              <OvalCameoSeal width={88} height={120} initials="K N" interactive />

              {/* Pulsing Halo Glow around Cameo */}
              {!animating && (
                <div className="absolute inset-0 rounded-[50%] border-2 border-[#C7A76A]/50 animate-ping opacity-60 pointer-events-none" />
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
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#101B2D]/92 border border-[#B08A45] shadow-[0_4px_25px_rgba(0,0,0,0.7)] backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#C7A76A] animate-pulse" />
                  <span className="text-[#F3EBDD] text-xs font-sans-refined uppercase tracking-[0.22em] font-semibold">
                    {content.opening.tapToOpen}
                  </span>
                </div>
                <p className="text-[11px] text-[#FAF5EE] drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] font-serif-luxury mt-1 italic">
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
