import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { OvalCameoSeal } from './OvalCameoSeal'
import { useLanguage } from '../context/LanguageContext'

export const EnvelopeOpening = ({ isOpen, onOpen, onSkip }) => {
  const { content } = useLanguage()
  const [animating, setAnimating] = useState(false)
  const [fullyOpened, setFullyOpened] = useState(isOpen)
  const soundPlayedRef = useRef(false)

  // Ensure fullyOpened syncs whenever isOpen prop changes
  React.useEffect(() => {
    setFullyOpened(isOpen)
    if (!isOpen) {
      setAnimating(false)
      soundPlayedRef.current = false
    }
  }, [isOpen])

  // Paper rustle audio synthesis via Web Audio
  const playPaperSound = () => {
    if (soundPlayedRef.current) return
    soundPlayedRef.current = true
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioCtx()

      // Pink noise filtered to sound like luxury heavy cardstock / wooden door opening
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
      filter.frequency.setValueAtTime(420, ctx.currentTime)
      filter.Q.setValueAtTime(0.8, ctx.currentTime)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.001, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.3)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8)

      whiteNoise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      whiteNoise.start(ctx.currentTime)
    } catch {
      // Browser autoplay fallback
    }
  }

  // Floating gold dust and subtle rose petals
  const triggerGoldPetals = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 80,
        origin: { y: 0.52 },
        colors: ['#C7A76A', '#B08A45', '#FAF5EE', '#E3D5C1'],
        ticks: 240,
        gravity: 0.55,
        scalar: 0.9,
        shapes: ['circle']
      })

      setTimeout(() => {
        confetti({
          particleCount: 30,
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070D17]/95 backdrop-blur-2xl p-4 sm:p-6 overflow-hidden select-none"
          style={{ perspective: 1400 }}
        >
          {/* Subtle Ambient Background Lighting */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(234,220,203,0.14)_0%,rgba(7,13,23,0.92)_70%)]" />

          {/* Skip Intro Button */}
          <button
            onClick={onSkip}
            className="absolute top-6 right-6 z-40 px-4 py-1.5 rounded-full border border-[#B08A45]/40 text-[#D9C9AA] text-xs font-sans-refined uppercase tracking-widest hover:text-[#F3EBDD] hover:border-[#B08A45] hover:bg-[#101B2D]/70 transition-all duration-300"
          >
            {content.opening.skipIntro}
          </button>

          {/* THE PHYSICAL DOUBLE DOOR CONTAINER */}
          <motion.div
            className="relative w-full max-w-[420px] h-[82vh] max-h-[720px] min-h-[500px] rounded-2xl shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9),0_0_35px_rgba(176,138,69,0.22)] preserve-3d cursor-pointer overflow-hidden border border-[#B08A45]/50 bg-[#101B2D]"
            onClick={handleOpenClick}
            whileHover={!animating ? { scale: 1.012 } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* INNER CARD PREVIEW (Revealed as doors open) */}
            <div className="absolute inset-0 rounded-2xl paper-ivory border-2 border-[#B08A45]/60 flex flex-col items-center justify-center p-6 text-center shadow-inner overflow-hidden">
              <div className="w-12 h-12 mb-3 opacity-80">
                <OvalCameoSeal width={48} height={66} interactive={false} />
              </div>
              <p className="text-[#B08A45] text-xs uppercase tracking-[0.25em] font-serif-luxury font-bold">
                || SHREE GANESHAY NAMAH ||
              </p>
              <h2 className="text-3xl text-[#101B2D] font-royal my-3 tracking-widest">
                {content.couple.bride} & {content.couple.groom}
              </h2>
              <p className="text-xs text-[#40372D]/80 font-serif-luxury italic max-w-xs">
                {content.invitation.invitationText}
              </p>
              <div className="mt-4 px-3 py-1 rounded-full border border-[#B08A45]/40 text-[10px] uppercase tracking-widest font-sans-refined text-[#B08A45]">
                {content.eventDetails.day} • {content.eventDetails.date} {content.eventDetails.monthYear}
              </div>
            </div>

            {/* LEFT DOOR PANEL */}
            <motion.div
              className="absolute top-0 left-0 w-1/2 h-full z-20 origin-left preserve-3d overflow-hidden rounded-l-2xl border-t border-b border-l border-[#C8B6A1] shadow-[5px_0_25px_rgba(0,0,0,0.4)]"
              style={{
                backgroundColor: '#EDE3D6',
                backgroundImage:
                  'radial-gradient(circle at 10% 20%, #FAF5EE 0%, #EDE3D6 60%, #DFD0BD 100%)'
              }}
              animate={
                animating
                  ? {
                      rotateY: -115,
                      boxShadow: '25px 0 50px rgba(0,0,0,0.7)',
                      transition: { duration: 1.95, ease: [0.25, 1, 0.5, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Embossed Floral Lace Texture: Upper Half (Matching Reference Photo) */}
              <div className="absolute top-0 left-0 w-[115%] h-[55%] pointer-events-none opacity-95">
                <img
                  src="/assets/door_lace_left.png"
                  alt="Floral Lace Left"
                  className="w-full h-full object-cover object-left-top filter drop-shadow-[1px_2px_4px_rgba(100,80,60,0.25)]"
                />
              </div>

              {/* Embossed Floral Lace Texture: Lower Half (Flipped Cascade for Continuous Flow) */}
              <div className="absolute bottom-0 left-0 w-[115%] h-[55%] pointer-events-none opacity-90 scale-y-[-1]">
                <img
                  src="/assets/door_lace_left.png"
                  alt="Floral Lace Left Lower"
                  className="w-full h-full object-cover object-left-top filter drop-shadow-[1px_2px_4px_rgba(100,80,60,0.2)]"
                />
              </div>

              {/* Subtle Paper Fiber / Silk Shading */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/10 pointer-events-none" />

              {/* Architectural Moulding Beading Strip on Right Edge of Left Door */}
              <div className="absolute top-0 right-0 bottom-0 w-[5px] bg-gradient-to-r from-[#DFD0BD] via-[#FAF5EE] to-[#C4B19A] border-l border-[#BFAF9C] shadow-[1px_0_3px_rgba(0,0,0,0.25)]" />
              <div className="absolute top-0 right-[6px] bottom-0 w-[1px] bg-[#FFFFFF]/60" />
            </motion.div>

            {/* RIGHT DOOR PANEL */}
            <motion.div
              className="absolute top-0 right-0 w-1/2 h-full z-20 origin-right preserve-3d overflow-hidden rounded-r-2xl border-t border-b border-r border-[#C8B6A1] shadow-[-5px_0_25px_rgba(0,0,0,0.4)]"
              style={{
                backgroundColor: '#EDE3D6',
                backgroundImage:
                  'radial-gradient(circle at 90% 20%, #FAF5EE 0%, #EDE3D6 60%, #DFD0BD 100%)'
              }}
              animate={
                animating
                  ? {
                      rotateY: 115,
                      boxShadow: '-25px 0 50px rgba(0,0,0,0.7)',
                      transition: { duration: 1.95, ease: [0.25, 1, 0.5, 1] }
                    }
                  : { rotateY: 0 }
              }
            >
              {/* Embossed Floral Lace Texture: Upper Half (Matching Reference Photo) */}
              <div className="absolute top-0 right-0 w-[115%] h-[55%] pointer-events-none opacity-95">
                <img
                  src="/assets/door_lace_right.png"
                  alt="Floral Lace Right"
                  className="w-full h-full object-cover object-right-top filter drop-shadow-[-1px_2px_4px_rgba(100,80,60,0.25)]"
                />
              </div>

              {/* Embossed Floral Lace Texture: Lower Half (Flipped Cascade for Continuous Flow) */}
              <div className="absolute bottom-0 right-0 w-[115%] h-[55%] pointer-events-none opacity-90 scale-y-[-1]">
                <img
                  src="/assets/door_lace_right.png"
                  alt="Floral Lace Right Lower"
                  className="w-full h-full object-cover object-right-top filter drop-shadow-[-1px_2px_4px_rgba(100,80,60,0.2)]"
                />
              </div>

              {/* Subtle Paper Fiber / Silk Shading */}
              <div className="absolute inset-0 bg-gradient-to-l from-black/5 via-transparent to-black/10 pointer-events-none" />

              {/* Architectural Moulding Beading Strip on Left Edge of Right Door */}
              <div className="absolute top-0 left-0 bottom-0 w-[5px] bg-gradient-to-l from-[#DFD0BD] via-[#FAF5EE] to-[#C4B19A] border-r border-[#BFAF9C] shadow-[-1px_0_3px_rgba(0,0,0,0.25)]" />
              <div className="absolute top-0 left-[6px] bottom-0 w-[1px] bg-[#FFFFFF]/60" />
            </motion.div>

            {/* CENTRAL OVAL CAMEO MEDALLION (Locks the two doors at the center seam) */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
              animate={
                animating
                  ? {
                      scale: 1.15,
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
              <OvalCameoSeal width={82} height={112} initials="K N" interactive />

              {/* Subtle Pulsing Halo Glow around Cameo */}
              {!animating && (
                <div className="absolute inset-0 rounded-[50%] border-2 border-[#C7A76A]/40 animate-ping opacity-60 pointer-events-none" />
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
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#101B2D]/90 border border-[#B08A45] shadow-[0_4px_25px_rgba(0,0,0,0.6)] backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#C7A76A] animate-pulse" />
                  <span className="text-[#F3EBDD] text-xs font-sans-refined uppercase tracking-[0.22em] font-semibold">
                    {content.opening.tapToOpen}
                  </span>
                </div>
                <p className="text-[11px] text-[#FAF5EE] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] font-serif-luxury mt-1 italic">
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
