import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { useLanguage } from '../context/LanguageContext'
import { BotanicalCorner, LotusFlourish } from './BotanicalOrnaments'

/**
 * Reusable Left/Right Royal Palace Door Panel
 * Renders half of the arched Shiv-Parvati artwork framed inside a deep
 * Royal Sapphire & Quicksand Gold luxury palace door.
 */
const PalaceDoorPanel = ({ side, animating }) => {
  const isLeft = side === 'left'

  return (
    <motion.div
      className={`absolute top-0 ${isLeft ? 'left-0 origin-left sm:rounded-l-2xl border-l-[3px]' : 'right-0 origin-right sm:rounded-r-2xl border-r-[3px]'} w-1/2 h-full z-20 preserve-3d overflow-hidden bg-[#060E24] border-t-[3px] border-b-[3px] border-[#0B1839]`}
      animate={
        animating
          ? {
              rotateY: isLeft ? -110 : 110,
              opacity: [1, 1, 0],
              boxShadow: isLeft ? '30px 0 70px rgba(0,0,0,0.8)' : '-30px 0 70px rgba(0,0,0,0.8)',
              transition: {
                rotateY: { duration: 1.9, ease: [0.22, 0.05, 0.15, 1] },
                opacity: { duration: 1.75, times: [0, 0.35, 1], ease: 'easeOut' },
                boxShadow: { duration: 1.6, ease: 'easeOut' }
              }
            }
          : { rotateY: 0, opacity: 1 }
      }
    >
      {/* 1. Deep Royal Sapphire & Midnight Velvet Door Foundation */}
      <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_center,#183570_0%,#0B1839_58%,#040A1C_100%)]">
        {/* Subtle Celestial Mandala Watermark spanning both doors */}
        <img
          src="/assets/AnimationPattern1.png"
          alt=""
          aria-hidden="true"
          className={`absolute top-1/2 -translate-y-1/2 ${isLeft ? 'left-0' : 'right-0'} w-[200%] max-w-none aspect-square object-contain opacity-[0.13] pointer-events-none select-none`}
        />

        {/* Double Metallic Quicksand Gold Door Molding Frames */}
        <div
          className={`absolute top-2.5 bottom-2.5 ${
            isLeft ? 'left-2.5 right-0 border-l rounded-tl-xl rounded-bl-xl' : 'right-2.5 left-0 border-r rounded-tr-xl rounded-br-xl'
          } border-t border-b border-[#E0C58F]/75 pointer-events-none`}
        />
        <div
          className={`absolute top-4 bottom-4 ${
            isLeft ? 'left-4 right-0 border-l rounded-tl-lg rounded-bl-lg' : 'right-4 left-0 border-r rounded-tr-lg rounded-br-lg'
          } border-t border-b border-[#E0C58F]/30 pointer-events-none`}
        />

        {/* Ornate Gold Corner Botanical Filigrees */}
        <div
          className={`absolute top-3.5 ${isLeft ? 'left-3.5' : 'right-3.5'} w-11 h-11 sm:w-14 sm:h-14 text-[#E0C58F]/60 pointer-events-none`}
        >
          <BotanicalCorner position={isLeft ? 'top-left' : 'top-right'} className="w-full h-full" />
        </div>
        <div
          className={`absolute bottom-3.5 ${isLeft ? 'left-3.5' : 'right-3.5'} w-11 h-11 sm:w-14 sm:h-14 text-[#E0C58F]/60 pointer-events-none`}
        >
          <BotanicalCorner position={isLeft ? 'bottom-left' : 'bottom-right'} className="w-full h-full" />
        </div>

        {/* 2. ROYAL PALACE ARCHED SHIV-PARVATI SACRED DOOR SANCTUARY */}
        <div
          className={`absolute top-[17.5%] sm:top-[16%] bottom-[21.5%] sm:bottom-[20%] ${
            isLeft ? 'left-0' : 'right-0'
          } w-[200%] pointer-events-none flex justify-center`}
        >
          <div className="relative w-[84%] sm:w-[66%] h-full rounded-t-[240px] rounded-b-2xl overflow-hidden border border-[#E0C58F]/75 bg-[radial-gradient(ellipse_at_center,rgba(24,53,112,0.68)_0%,rgba(11,24,57,0.92)_68%,rgba(4,10,28,0.98)_100%)] shadow-[0_14px_48px_rgba(0,0,0,0.88),inset_0_0_36px_rgba(224,197,143,0.22)]">
            {/* Radiant Golden Diya & Sapphire Halo Behind Clasped Hands */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(224,197,143,0.34)_0%,rgba(60,80,112,0.32)_42%,transparent_76%)] pointer-events-none" />

            {/* Transparent Cutout: Shiva & Parvati's Sacred Holding Hands */}
            <img
              src="/assets/ShivParvatiHoldingHands.png"
              alt={isLeft ? 'Sacred Shiv Parvati Holding Hands Door Left' : 'Sacred Shiv Parvati Holding Hands Door Right'}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-[50%_38%] filter contrast-[1.06] saturate-[1.16] drop-shadow-[0_14px_26px_rgba(0,0,0,0.9)]"
            />

            {/* Soft Top & Bottom Royal Velvet Vignette Inside Arch */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#040A1C]/35 via-transparent to-[#040A1C]/55 pointer-events-none" />

            {/* Inner Gold & Pearl Hairline Arch Trim */}
            <div className="absolute inset-1.5 rounded-t-[232px] rounded-b-xl border border-[#F5F0E9]/35 pointer-events-none" />
          </div>
        </div>

        {/* 3. Ambient 3D Hinge & Seam Depth Shading */}
        <div
          className={`absolute inset-0 ${
            isLeft ? 'bg-gradient-to-r from-[#040A1C]/45 via-transparent to-black/20' : 'bg-gradient-to-l from-[#040A1C]/45 via-transparent to-black/20'
          } pointer-events-none`}
        />

        {/* Subtle Glossy Lacquer Finish Overlay */}
        <div
          className={`absolute inset-0 ${
            isLeft
              ? 'bg-[linear-gradient(125deg,rgba(255,255,255,0.07)_0%,transparent_35%,rgba(224,197,143,0.05)_55%,transparent_80%)]'
              : 'bg-[linear-gradient(235deg,rgba(255,255,255,0.07)_0%,transparent_35%,rgba(224,197,143,0.05)_55%,transparent_80%)]'
          } pointer-events-none`}
        />

        {/* Subtle depth vignette as panels angle open */}
        <motion.div
          className="absolute inset-0 bg-[#040A1C] pointer-events-none"
          initial={{ opacity: 0 }}
          animate={animating ? { opacity: 0.28 } : { opacity: 0 }}
          transition={{ duration: 2.6, ease: 'easeIn' }}
        />
      </div>
    </motion.div>
  )
}

export const EnvelopeOpening = ({ isOpen, onOpen, onSkip }) => {
  const { content, isGujarati, isBrideSide, guestName } = useLanguage()
  const firstPartner = isBrideSide ? content.couple.bride : content.couple.groom
  const secondPartner = isBrideSide ? content.couple.groom : content.couple.bride
  const [animating, setAnimating] = useState(false)
  const [fullyOpened, setFullyOpened] = useState(isOpen)
  const soundPlayedRef = useRef(false)
  const doorAudioCtxRef = useRef(null)

  const stopDoorSound = () => {
    if (doorAudioCtxRef.current) {
      doorAudioCtxRef.current.close().catch(() => {})
      doorAudioCtxRef.current = null
    }
  }

  // Stop door sound effect immediately if user switches tabs or puts device to sleep
  useEffect(() => {
    const handleVisibilityOrHide = () => {
      if (document.hidden) {
        stopDoorSound()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityOrHide)
    window.addEventListener('pagehide', stopDoorSound)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityOrHide)
      window.removeEventListener('pagehide', stopDoorSound)
      stopDoorSound()
    }
  }, [])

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
    if (soundPlayedRef.current || document.hidden) return
    soundPlayedRef.current = true
    try {
      stopDoorSound()
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioCtx()
      doorAudioCtxRef.current = ctx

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
      }, 850)

      // Third wave as doors clear and Hero title unveils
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
      }, 1700)
    } catch (e) {
      console.log('Confetti triggered', e)
    }
  }

  const handleOpenClick = () => {
    if (animating || fullyOpened) return
    setAnimating(true)
    playDoorSound()
    triggerGoldPetals()

    // Clear doors cleanly at 1.9s right before the Hero text unveils
    setTimeout(() => {
      setFullyOpened(true)
      onOpen()
    }, 1900)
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
          exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeOut' } }}
          className={`fixed inset-0 w-full h-[100svh] max-h-[100svh] z-50 overflow-hidden select-none flex items-center justify-center p-0 sm:p-6 md:p-8 touch-none overscroll-none ${
            animating ? 'pointer-events-none' : ''
          }`}
          style={{ perspective: 2200 }}
        >
          {/* Ambient Backdrop Behind Doors (Fades out smoothly before Hero text begins animating) */}
          <motion.div
            className="absolute inset-0 pointer-events-none bg-[#0c1833]"
            animate={animating ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(60,80,112,0.3)_0%,rgba(11,24,57,0.98)_75%)]"
            animate={animating ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />

          {/* LUXURY INVITATION FOLIO STAGE
              - Mobile (<sm): Full-screen immersive edge-to-edge experience (fit to dynamic viewport)
              - PC (sm+): Elegant, portrait-proportioned luxury wedding folio card (max-w-[540px])
          */}
          <motion.div
            animate={
              animating
                ? { scale: 1.15, transition: { duration: 1.85, ease: [0.22, 1, 0.36, 1] } }
                : { scale: 1 }
            }
            className="relative w-full h-full max-h-[100svh] sm:max-w-[500px] md:max-w-[540px] sm:h-[88vh] sm:max-h-[780px] sm:min-h-[580px] preserve-3d cursor-pointer"
            onClick={handleOpenClick}
          >
            {/* Ambient Drop Shadow behind folio on PC */}
            <motion.div
              className="absolute inset-0 sm:rounded-2xl shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_60px_rgba(11,24,57,0.6)] pointer-events-none"
              animate={animating ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.9 }}
            />

            {/* 1 & 2. LEFT & RIGHT ROYAL PALACE DOOR PANELS */}
            <PalaceDoorPanel side="left" animating={animating} />
            <PalaceDoorPanel side="right" animating={animating} />

            {/* 3. TOP ROYAL HEADER OVERLAY (Safely below mobile Navbar, fades on open) */}
            {!animating && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="absolute top-16 sm:top-7 inset-x-0 flex flex-col items-center text-center z-30 pointer-events-none px-6"
              >
                <LotusFlourish className="w-8 h-4 sm:w-10 sm:h-5 text-[#E0C58F] mb-1 opacity-90" />
                <span className="text-[9.5px] sm:text-[11px] font-royal tracking-[0.28em] text-[#E0C58F] uppercase font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                  {content.invitation.ganeshMantra || '|| SHREE GANESHAY NAMAH ||'}
                </span>
                <p className="text-lg sm:text-2xl font-royal tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F5F0E9] to-[#E0C58F] mt-1 drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
                  {firstPartner} <span className="font-script text-2xl sm:text-3xl text-[#E0C58F] px-0.5">&amp;</span> {secondPartner}
                </p>
              </motion.div>
            )}

            {/* 5. CENTRAL PULSING HALO AURA OVER CLASPED HANDS */}
            <div className="absolute inset-x-0 top-[44.5%] sm:top-[44%] -translate-y-1/2 flex items-center justify-center z-30 pointer-events-none">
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
                {!animating && (
                  <>
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#E0C58F]/50 animate-ping opacity-40 pointer-events-none" />
                    <div className="absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-[#F5F0E9]/45 shadow-[0_0_28px_rgba(224,197,143,0.55)] pointer-events-none" />
                  </>
                )}
              </motion.div>
            </div>

            {/* 6. PERSONALIZED DOOR GREETING & TAP TO OPEN INSTRUCTION BADGE */}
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
          </motion.div>
        </motion.div>

      )}
    </AnimatePresence>
  )
}
