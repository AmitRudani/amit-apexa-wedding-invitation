import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring, AnimatePresence } from 'framer-motion'
import { Sparkles, ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish, OrnateDivider } from './BotanicalOrnaments'

// 15 strictly monotonic keyframe checkpoints within [0.0, 1.0]
// Smoothly spaced with generous plateaus for reading each sacred vow:
// Phase 1 (0.00 -> 0.08): First flute animates upward from bottom to center.
// Phase 2 (0.08 -> 0.16): Flute 0 settles, flanking flutes emerge at ±36vw (Vow 1 reading plateau).
// Phase 3 (0.16 -> 0.90): 6 smooth right-to-left transitions for Vows 2 -> 7.
// Phase 4 (0.90 -> 1.00): Settle and unpin into Our Story.
const P_POINTS = [
  0.0, 0.08, 0.16,
  0.25, 0.29,
  0.38, 0.42,
  0.51, 0.55,
  0.64, 0.68,
  0.77, 0.81,
  0.90, 1.0
]

// Conveyor multiplier steps for each transition (advancing right-to-left)
const X_MULTS = [
  0, 0, 0,
  -1, -1,
  -2, -2,
  -3, -3,
  -4, -4,
  -5, -5,
  -6, -6
]

/**
 * Single Flute Artwork.
 * All dynamic visual properties (scale, rotate, haloOpacity, sparklesOpacity)
 * are driven continuously by scroll transforms for zero-lag physical realism.
 * Optimized with responsive proportions for mobile displays.
 */
const FluteArtwork = ({ scale, rotate, haloOpacity, sparklesOpacity }) => {
  return (
    <div className="relative flex items-center justify-center pointer-events-none select-none">
      {/* Radial Golden Halo behind Peacock Feather */}
      <motion.div
        style={{ opacity: haloOpacity }}
        className="absolute top-[8%] w-32 h-32 sm:w-48 sm:h-48 rounded-full pointer-events-none bg-gradient-to-br from-[#D8C4AC]/30 via-[#4D0E13]/35 to-transparent blur-xl sm:blur-2xl"
      />

      {/* Flute Image with continuous scroll-driven scale, 3D rotation, and gentle floating hover */}
      <motion.div
        style={{
          scale,
          rotate
        }}
        className="relative z-10 w-[160px] sm:w-[220px] lg:w-[320px] xl:w-[350px] flex items-center justify-center filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.95)] will-change-transform"
      >
        <motion.div
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full flex items-center justify-center"
        >
          <img
            src="/assets/lord_krishna_flute.png"
            alt="Lord Krishna Divine Flute"
            className="w-full h-auto object-contain transform origin-center -translate-x-[4.5%]"
          />
        </motion.div>
      </motion.div>

      {/* Sparkles particle accent for the active flute */}
      {sparklesOpacity && (
        <motion.div
          style={{ opacity: sparklesOpacity }}
          className="absolute -top-3 right-2 sm:-top-4 sm:right-4 flex items-center gap-1 text-[#D8C4AC] text-xs font-serif-luxury italic pointer-events-none"
        >
          <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[#C8A49F]" />
        </motion.div>
      )}
    </div>
  )
}

/**
 * Individual Station on the Conveyor Track.
 * Computes stationOffset continuously:
 * 0 = center stage, 1 = flanking right (+36vw), -1 = flanking left (-36vw).
 * All scale, opacity, rotation, and vertical positions are mathematically bound
 * to scroll progress with ZERO lag.
 */
const FluteStation = ({
  idx,
  trackMultiplier,
  smoothProgress,
  flute0_Y,
  spacingVw
}) => {
  // Continuous station offset relative to center (0 = center)
  const stationOffset = useTransform(trackMultiplier, (m) => idx + m)

  // Continuous, 100% scroll-driven scale: NO TIMERS, ZERO LAG
  const fluteScale = useTransform(
    stationOffset,
    [-1.6, -1.0, 0, 1.0, 1.6],
    [0.65, 0.80, 1.05, 0.80, 0.65]
  )

  // Continuous, 100% scroll-driven opacity
  const baseOpacity = useTransform(
    stationOffset,
    [-1.5, -1.0, 0, 1.0, 1.5],
    [0.0, 0.55, 1.0, 0.55, 0.0]
  )

  // For Flute 0, blend with Phase 1 vertical rise
  const finalOpacity = useTransform(
    [baseOpacity, smoothProgress],
    ([op, p]) => {
      if (idx === 0 && p < 0.08) {
        return Math.min(1, Math.max(0, p / 0.06)) * op
      }
      return op
    }
  )

  // Continuous 3D perspective rotation (-6deg on left, 0 in center, +6deg on right)
  const fluteRotate = useTransform(
    stationOffset,
    [-1, 0, 1],
    [-6, 0, 6]
  )

  // Continuous golden halo opacity
  const haloOpacity = useTransform(
    stationOffset,
    [-1, 0, 1],
    [0.3, 1.0, 0.3]
  )

  // Sparkles bloom continuously when flute is near center
  const sparklesOpacity = useTransform(
    stationOffset,
    [-0.35, 0, 0.35],
    [0, 1, 0]
  )

  // Vertical position: Flute 0 rises in Phase 1; all flutes dip 2vh when flanking for depth
  const stationY = useTransform(
    [stationOffset, smoothProgress, flute0_Y],
    ([offset, p, f0Y]) => {
      if (idx === 0 && p < 0.16) {
        return f0Y
      }
      const dist = Math.min(1, Math.abs(offset))
      return `${dist * 2}vh`
    }
  )

  return (
    <div
      style={{
        position: 'absolute',
        left: `${idx * spacingVw}vw`,
        top: 0,
        width: 0,
        height: 0
      }}
      className="flex items-center justify-center pointer-events-none"
    >
      <motion.div
        style={{
          y: stationY,
          opacity: finalOpacity
        }}
        className="flex items-center justify-center pointer-events-none"
      >
        <FluteArtwork
          scale={fluteScale}
          rotate={fluteRotate}
          haloOpacity={haloOpacity}
          sparklesOpacity={sparklesOpacity}
        />
      </motion.div>
    </div>
  )
}

/**
 * Main Sacred Vows Section.
 * Implements silky-smooth Momento Legal scrollytelling interaction:
 * 1. Pinned viewport on entry.
 * 2. Flute 1 animates upward from bottom to dead-center.
 * 3. Flute 1 settles slightly downward while 2 side flutes animate into position on both sides.
 * 4. As user continues scrolling, consecutive right-to-left carousel moves advance each flute into dead-center.
 * 5. Perfectly fitted to phone viewports (100dvh safe, zero overflow, responsive layout).
 */
export const SacredVowsSection = () => {
  const { content } = useLanguage()
  const containerRef = useRef(null)

  const vowsData = content.sacredVows || {
    subtitle: 'THE SEVEN SACRED PILLARS OF ETERNAL UNION',
    heading: 'The Seven Sacred Vows',
    fluteTitle: 'Divine Blessings of Lord Krishna',
    items: []
  }

  const items = vowsData.items && vowsData.items.length > 0 ? vowsData.items : [
    { number: '01', sanskrit: 'Prathama Vachan', title: 'Nourishment & Harmony', description: 'Together, we shall nurture our home with health, pure devotion, and mutual respect, sharing life’s sweetest provisions.' },
    { number: '02', sanskrit: 'Dvitiya Vachan', title: 'Strength & Resilience', description: 'Together, we shall stand as each other\'s unwavering pillar of courage, through every joy and every challenge of life.' },
    { number: '03', sanskrit: 'Tritiya Vachan', title: 'Prosperity & Righteousness', description: 'Together, we shall earn with integrity, share our fortune in charity, and cultivate spiritual and worldly abundance.' },
    { number: '04', sanskrit: 'Chaturtha Vachan', title: 'Family & Mutual Trust', description: 'Together, we shall honor our elders, bring warmth and peace to our loved ones, and uphold lifelong trust.' },
    { number: '05', sanskrit: 'Panchama Vachan', title: 'Wisdom & Compassion', description: 'Together, we shall walk the noble path with gentle hearts, guiding future generations with kindness and virtue.' },
    { number: '06', sanskrit: 'Shashtha Vachan', title: 'Lifelong Companionship', description: 'Together, we shall cherish every season of life side by side, finding happiness in each other\'s eternal friendship.' },
    { number: '07', sanskrit: 'Saptama Vachan', title: 'Eternal Union & Soul Bond', description: 'Together, we complete our sacred journey as two souls united in divine love, timeless devotion, and everlasting harmony.' }
  ]

  // Track raw scroll through the 700vh pinned track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Smooth spring physics for silky-smooth motion on mouse wheel, trackpad, and touch
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    mass: 0.12,
    restDelta: 0.0001
  })

  // Active step state (0 to 6) for card text updates
  const [activeStep, setActiveStep] = useState(0)

  // Derive activeStep from smoothProgress for synchronized card cross-fading
  useMotionValueEvent(smoothProgress, 'change', (p) => {
    let step = 0
    if (p < 0.205) step = 0
    else if (p < 0.335) step = 1
    else if (p < 0.465) step = 2
    else if (p < 0.595) step = 3
    else if (p < 0.725) step = 4
    else if (p < 0.855) step = 5
    else step = 6

    setActiveStep(step)
  })

  // Continuous conveyor track station multiplier (0 to -6)
  const trackMultiplier = useTransform(smoothProgress, P_POINTS, X_MULTS)

  // Phase 1: First flute rises from bottom to center (smoothProgress: 0.00 -> 0.08)
  // Phase 2: Dips gently to 2.5vh (0.08 -> 0.16)
  const flute0_Y = useTransform(
    smoothProgress,
    [0.0, 0.08, 0.16],
    ['65vh', '0vh', '2.5vh']
  )

  // Phase 2: Decorative Left Flute slides in from -50vw to -36vw, then fades as Flute 0 takes over left position
  const sideFluteLeftXIntro = useTransform(
    smoothProgress,
    [0.08, 0.16],
    ['-50vw', '-36vw']
  )
  const sideFlutesRevealOpacity = useTransform(
    smoothProgress,
    [0.0, 0.08, 0.16, 0.20, 0.25],
    [0, 0, 0.55, 0.55, 0]
  )

  // Phase 3: Conveyor horizontal shift moving right-to-left
  // Desktop station spacing = 36vw, Mobile station spacing = 70vw
  const conveyorTrackXDesktop = useTransform(
    trackMultiplier,
    (m) => `${m * 36}vw`
  )
  const conveyorTrackXMobile = useTransform(
    trackMultiplier,
    (m) => `${m * 70}vw`
  )

  const currentItem = items[activeStep] || items[0]

  return (
    <section
      id="vows"
      ref={containerRef}
      className="relative h-[700svh] sm:h-[700vh] bg-transparent"
    >
      {/* STICKY FULL-SCREEN VIEWPORT — STRICTLY FITTED TO 100svh ON ALL PHONES */}
      <div className="sticky top-0 h-[100svh] sm:h-screen max-h-[100svh] sm:max-h-screen w-full overflow-hidden flex flex-col justify-between items-center py-2 sm:py-6 lg:py-8 px-3 sm:px-6 lg:px-12 select-none z-20">
        

        {/* 2. SECTION HEADER — COMPACT & SCALED FOR PHONES */}
        <div className="relative z-20 text-center max-w-3xl mx-auto pt-0.5 sm:pt-2 px-2 shrink-0">
          <div className="flex justify-center mb-0.5 sm:mb-1">
            <LotusFlourish className="w-7 h-3.5 sm:w-10 sm:h-5 text-[#D8C4AC]" />
          </div>

          <p className="text-[9px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.32em] text-[#C8A49F] font-sans-refined font-semibold mb-0.5 sm:mb-1">
            {vowsData.subtitle}
          </p>

          <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-royal text-[#EEE4DA] tracking-wider font-normal leading-tight">
            {vowsData.heading}
          </h2>

          <div className="hidden sm:flex justify-center mt-1.5">
            <OrnateDivider className="max-w-xs scale-90" />
          </div>
        </div>

        {/* 3. MAIN INTERACTIVE VIEWPORT — NATURALLY FILLS REMAINING VERTICAL SPACE */}
        <div className="relative z-20 w-full max-w-7xl mx-auto flex-1 min-h-0 flex items-center justify-center my-1 sm:my-auto">
          
          {/* ================= DESKTOP VIEW (md+) ================= */}
          <div className="hidden md:flex w-full h-full items-center justify-between relative px-2 lg:px-6 xl:px-8">
            
            {/* LEFT COLUMN: Active Vow Title & Sanskrit Badge */}
            <div className="w-[30%] xl:w-[28%] text-left flex flex-col items-start justify-center z-30 select-text">
              <div className="w-full p-6 lg:p-7 rounded-2xl bg-gradient-to-b from-[#2A0609]/90 via-[#1A0306]/90 to-[#140204]/95 border border-[#D8C4AC]/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-md relative overflow-hidden">
                {/* Subtle royal corner glow */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-[#D8C4AC]/15 to-transparent pointer-events-none" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`left-vow-${activeStep}`}
                    initial={{ opacity: 0, y: 14, filter: 'blur(3px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(3px)' }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3.5 relative z-10"
                  >
                    {/* Sanskrit Step Pill with jewel beacon */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/40 shadow-inner">
                      <span className="w-2 h-2 rounded-full bg-[#C8A49F] animate-pulse" />
                      <span className="text-[11px] uppercase tracking-[0.25em] font-sans-refined text-[#D8C4AC] font-semibold">
                        {currentItem.number} • {currentItem.sanskrit}
                      </span>
                    </div>

                    {/* Grand Royal Vow Title */}
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-royal text-[#EEE4DA] tracking-wide leading-tight drop-shadow-md">
                      {currentItem.title}
                    </h3>

                    {/* Progress divider & indicator */}
                    <div className="flex items-center gap-2.5 pt-1">
                      <div className="h-0.5 flex-1 bg-gradient-to-r from-[#D8C4AC]/40 via-[#C8A49F]/30 to-transparent" />
                      <span className="text-[10px] uppercase tracking-[0.25em] font-sans-refined font-semibold text-[#C8A49F]">
                        SACRED VOW {activeStep + 1} OF {items.length}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* CENTER COLUMN: THE 3D FLUTE CONVEYOR STAGE */}
            <div className="relative w-[40%] xl:w-[44%] h-full flex items-center justify-center overflow-visible z-20">
              
              {/* Phase 2: Decorative Left Flute (Appears on left as center flute dips in Phase 2) */}
              <div className="absolute left-1/2 top-1/2 w-0 h-0 flex items-center justify-center pointer-events-none z-10">
                <motion.div
                  style={{
                    x: sideFluteLeftXIntro,
                    opacity: sideFlutesRevealOpacity
                  }}
                  className="flex items-center justify-center"
                >
                  <FluteArtwork scale={0.80} rotate={-6} haloOpacity={0.3} />
                </motion.div>
              </div>

              {/* Flute Conveyor Track: Translates right-to-left by 36vw per step */}
              <motion.div
                style={{ x: conveyorTrackXDesktop }}
                className="absolute left-1/2 top-1/2 w-0 h-0 flex items-center justify-center pointer-events-none"
              >
                {items.map((item, idx) => (
                  <FluteStation
                    key={idx}
                    idx={idx}
                    trackMultiplier={trackMultiplier}
                    smoothProgress={smoothProgress}
                    flute0_Y={flute0_Y}
                    spacingVw={36}
                  />
                ))}
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Active Vow Sacred Commitment */}
            <div className="w-[30%] xl:w-[28%] text-left flex flex-col items-start justify-center z-30 select-text">
              <div className="w-full p-6 lg:p-7 rounded-2xl bg-gradient-to-b from-[#2A0609]/90 via-[#1A0306]/90 to-[#140204]/95 border border-[#D8C4AC]/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-md relative overflow-hidden">
                {/* Subtle royal corner glow */}
                <div className="absolute top-0 left-0 w-28 h-28 bg-gradient-to-br from-[#D8C4AC]/15 to-transparent pointer-events-none" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`right-vow-${activeStep}`}
                    initial={{ opacity: 0, y: 14, filter: 'blur(3px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(3px)' }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4 relative z-10"
                  >
                    <div className="flex items-center gap-2 text-[#C8A49F]">
                      <Sparkles className="w-4 h-4 text-[#D8C4AC]" />
                      <span className="text-[10px] uppercase tracking-[0.25em] font-sans-refined font-semibold text-[#D8C4AC]/90">
                        SACRED COMMITMENT
                      </span>
                    </div>

                    <p className="text-base lg:text-lg font-serif-luxury italic text-[#EEE4DA]/90 leading-relaxed">
                      "{currentItem.description}"
                    </p>

                    <div className="pt-2 border-t border-[#D8C4AC]/15 flex items-center justify-between text-xs font-sans-refined uppercase tracking-[0.2em] text-[#D8C4AC]/80">
                      <span>॥ ॐ શ્રી કૃષ્ણાય નમઃ ॥</span>
                      <span className="text-[10px] text-[#C8A49F]">SAPTAPADI</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

          </div>

          {/* ================= MOBILE VIEW (< md) — BALANCED TO PHONE HEIGHT ================= */}
          <div className="md:hidden flex flex-col items-center text-center justify-around w-full h-full max-w-xs sm:max-w-sm mx-auto px-2 py-0.5 pointer-events-auto">
            
            {/* Top: Vow Title & Sanskrit Badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`mob-top-${activeStep}`}
                initial={{ opacity: 0, y: -6, filter: 'blur(2px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 6, filter: 'blur(2px)' }}
                transition={{ duration: 0.28 }}
                className="space-y-0.5 shrink-0"
              >
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/30 text-[9px] sm:text-[10px] uppercase tracking-widest font-sans-refined text-[#D8C4AC]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8A49F] animate-pulse" />
                  <span>{currentItem.number} • {currentItem.sanskrit}</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-royal text-[#EEE4DA] tracking-wider leading-tight">
                  {currentItem.title}
                </h3>
              </motion.div>
            </AnimatePresence>

            {/* Center: Flute Conveyor for Mobile */}
            <div className="relative w-full h-32 sm:h-40 flex items-center justify-center overflow-visible my-auto">
              <motion.div
                style={{ x: conveyorTrackXMobile }}
                className="absolute left-1/2 top-1/2 w-0 h-0 flex items-center justify-center pointer-events-none"
              >
                {items.map((item, idx) => (
                  <FluteStation
                    key={idx}
                    idx={idx}
                    trackMultiplier={trackMultiplier}
                    smoothProgress={smoothProgress}
                    flute0_Y={flute0_Y}
                    spacingVw={70}
                  />
                ))}
              </motion.div>
            </div>

            {/* Bottom: Description Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`mob-bottom-${activeStep}`}
                initial={{ opacity: 0, y: 8, filter: 'blur(2px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(2px)' }}
                transition={{ duration: 0.28 }}
                className="w-full p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#2A0609]/90 to-[#140204]/95 border border-[#D8C4AC]/35 shadow-[0_10px_25px_rgba(0,0,0,0.8)] backdrop-blur-md space-y-1 shrink-0"
              >
                <p className="text-[11px] sm:text-sm font-serif-luxury italic text-[#EEE4DA]/90 leading-relaxed line-clamp-3">
                  "{currentItem.description}"
                </p>
                <div className="flex items-center justify-between text-[8px] sm:text-[10px] font-sans-refined uppercase tracking-widest text-[#D8C4AC]/70 pt-1 border-t border-white/5">
                  <span>VOW {activeStep + 1} OF {items.length}</span>
                  <span>॥ ॐ શ્રી કૃષ્ણાય નમઃ ॥</span>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

        </div>

        {/* 4. MINIMALIST TINY SCROLL / PROGRESS BAR */}
        <div className="relative z-30 flex flex-col items-center gap-1 pb-1 sm:pb-3 shrink-0">
          {/* Tiny Progress Bar */}
          <div
            onClick={(e) => {
              if (!containerRef.current) return
              const rect = e.currentTarget.getBoundingClientRect()
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
              const containerTop = containerRef.current.offsetTop
              const totalScroll = containerRef.current.offsetHeight - window.innerHeight
              window.scrollTo({
                top: containerTop + ratio * totalScroll,
                behavior: 'smooth'
              })
            }}
            title="Scroll progress through Sacred Vows"
            className="w-36 sm:w-56 h-1 sm:h-1.5 rounded-full bg-white/10 border border-[#D8C4AC]/25 overflow-hidden shadow-inner backdrop-blur-sm cursor-pointer relative"
          >
            <motion.div
              style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#D8C4AC] via-[#C8A49F] to-[#EEE4DA] rounded-full shadow-[0_0_8px_rgba(216,196,172,0.6)]"
            />
          </div>

          {/* Minimalist Scroll Hint */}
          <div className="flex items-center gap-1 text-[8px] sm:text-[10px] font-sans-refined uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#D8C4AC]/60 select-none">
            <span>Scroll to explore vows</span>
            <ChevronDown className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#C8A49F] animate-bounce" />
          </div>
        </div>

      </div>
    </section>
  )
}
