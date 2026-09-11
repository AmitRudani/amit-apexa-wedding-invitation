import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish, OrnateDivider } from './BotanicalOrnaments'

export const SacredVowsSection = () => {
  const { content, isGujarati } = useLanguage()
  const vowsData = content.sacredVows || {
    watermark: 'SAPTAPADI',
    subtitle: 'THE SEVEN SACRED PILLARS OF ETERNAL UNION',
    heading: 'The Seven Sacred Vows',
    fluteTitle: 'Divine Blessings of Lord Krishna',
    items: []
  }

  const items = vowsData.items || []
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const timerRef = useRef(null)

  // Auto-advance through the 7 vows every 6.5 seconds when not hovered
  useEffect(() => {
    if (isPaused || items.length === 0) return

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length)
    }, 6500)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isPaused, items.length])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length)
  }

  const currentItem = items[activeIndex] || {
    number: '01',
    sanskrit: 'Prathama Vachan',
    title: 'Nourishment & Harmony',
    description: 'Together, we shall nurture our home with health, pure devotion, and mutual respect.'
  }

  return (
    <section
      id="vows"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-screen w-full flex flex-col justify-center items-center py-24 sm:py-32 px-4 sm:px-6 lg:px-12 overflow-hidden bg-[#140204] select-none"
    >
      {/* 1. AMBIENT BACKGROUND GLOWS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep Royal Wine Radial Atmosphere */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full bg-[#4D0E13]/40 blur-[140px]" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#C8A49F]/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#D8C4AC]/8 blur-[120px]" />

        {/* Ambient Floating Gold Dust Sparkle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-25 mix-blend-screen">
          <img
            src="/assets/AnimationPattern3.png"
            alt="Gold Stardust Ambience"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* 2. GIANT WATERMARK TYPOGRAPHY (Momento Legal Style) */}
      <span
        aria-hidden="true"
        className="absolute bottom-[3%] left-0 w-full text-center uppercase whitespace-nowrap pointer-events-none font-royal select-none tracking-[0.3em] sm:tracking-[0.45em] text-[#D8C4AC]/[0.05] text-[18vw] sm:text-[14vw] leading-none z-0"
      >
        {vowsData.watermark || 'SAPTAPADI'}
      </span>

      {/* 3. SECTION HEADER */}
      <div className="relative z-20 text-center max-w-3xl mx-auto mb-10 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-1.5"
        >
          <LotusFlourish className="w-12 h-6 text-[#D8C4AC]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[10px] sm:text-xs uppercase tracking-[0.32em] text-[#C8A49F] font-sans-refined font-semibold mb-2"
        >
          {vowsData.subtitle}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl font-royal text-[#EEE4DA] tracking-wider font-normal"
        >
          {vowsData.heading}
        </motion.h2>

        <div className="flex justify-center mt-3">
          <OrnateDivider className="max-w-xs" />
        </div>
      </div>

      {/* 4. MAIN INTERACTIVE SHOWCASE: LORD KRISHNA FLUTE & 7 AREAS */}
      <div className="relative z-20 w-full max-w-6xl mx-auto min-h-[460px] sm:min-h-[520px] flex items-center justify-center">
        {/* DESKTOP VIEW (md+): Left Area, Center Lord Krishna Flute, Right Area */}
        <div className="hidden md:flex w-full items-center justify-between relative">
          {/* LEFT SIDE: Vow Title & Number */}
          <div className="w-[33%] text-right pr-8 lg:pr-14 flex flex-col items-end justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`left-${activeIndex}`}
                initial={{ opacity: 0, x: -35 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                {/* Step Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2A0609]/90 border border-[#D8C4AC]/40 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#C8A49F] animate-pulse" />
                  <span className="text-[11px] uppercase tracking-[0.25em] font-sans-refined text-[#D8C4AC] font-semibold">
                    {currentItem.number} • {currentItem.sanskrit}
                  </span>
                </div>

                {/* Vow Title */}
                <h3 className="text-3xl lg:text-4xl xl:text-5xl font-royal text-[#EEE4DA] tracking-wide leading-tight">
                  {currentItem.title}
                </h3>

                <p className="text-xs uppercase tracking-[0.25em] font-sans-refined text-[#C8A49F]/80">
                  SACRED VOW {activeIndex + 1} OF {items.length}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CENTER: LORD KRISHNA FLUTE (Replacing Momento Legal's Pillar) */}
          <div className="relative w-[34%] flex items-center justify-center pointer-events-none">
            {/* Celestial Aura Ring behind Krishna's Flute */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 65, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[300px] h-[300px] lg:w-[380px] lg:h-[380px] opacity-35"
            >
              <img
                src="/assets/AnimationPattern2.png"
                alt="Divine Aura"
                className="w-full h-full object-contain filter drop-shadow-[0_0_20px_rgba(216,196,172,0.45)]"
              />
            </motion.div>

            {/* Glowing Golden Radial Halo behind Peacock Feather */}
            <div className="absolute top-[15%] w-48 h-48 rounded-full bg-gradient-to-br from-[#D8C4AC]/20 via-[#4D0E13]/30 to-transparent blur-2xl pointer-events-none" />

            {/* Lord Krishna's Flute with Peacock Feather */}
            <motion.div
              animate={{
                y: [-10, 10, -10],
                rotate: [-6, -2, -6]
              }}
              transition={{
                duration: 6.0,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="relative z-10 w-[240px] lg:w-[280px] xl:w-[320px] filter drop-shadow-[0_15px_40px_rgba(0,0,0,0.85)] drop-shadow-[0_0_25px_rgba(216,196,172,0.35)]"
            >
              <img
                src="/assets/lord_krishna_flute.png"
                alt="Lord Krishna Flute with Mor Pankh"
                className="w-full h-auto object-contain transform origin-center"
              />
            </motion.div>

            {/* Subtle Divine Shimmer Particle */}
            <motion.div
              animate={{ opacity: [0.3, 0.8, 0.3], scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 right-8 flex items-center gap-1 text-[#D8C4AC] text-xs font-serif-luxury italic opacity-80"
            >
              <Sparkles className="w-4 h-4 text-[#C8A49F]" />
            </motion.div>
          </div>

          {/* RIGHT SIDE: Sacred Statement & Vow Meaning */}
          <div className="w-[33%] text-left pl-8 lg:pl-14 flex flex-col items-start justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`right-${activeIndex}`}
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 25 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4 max-w-sm"
              >
                {/* Philosophical Quote Bar */}
                <div className="w-8 h-0.5 bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F]" />

                {/* Vow Description */}
                <p className="text-base lg:text-lg font-serif-luxury italic text-[#EEE4DA]/90 leading-relaxed">
                  "{currentItem.description}"
                </p>

                {/* Fine Sanskrit blessing note */}
                <div className="pt-2 text-xs font-sans-refined uppercase tracking-[0.2em] text-[#D8C4AC]/70">
                  ॥ ॐ श्री कृष्णાય નમઃ ॥
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* MOBILE VIEW (< md): Vertical Stack with Flute Anchor & Card */}
        <div className="md:hidden w-full flex flex-col items-center text-center space-y-6">
          {/* Centered Lord Krishna Flute */}
          <div className="relative w-48 h-56 flex items-center justify-center">
            {/* Ambient Aura */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="absolute w-44 h-44 opacity-30"
            >
              <img
                src="/assets/AnimationPattern2.png"
                alt="Divine Aura Mobile"
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Flute */}
            <motion.div
              animate={{ y: [-6, 6, -6], rotate: [-6, -3, -6] }}
              transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
              className="w-40 filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)] drop-shadow-[0_0_20px_rgba(216,196,172,0.3)]"
            >
              <img
                src="/assets/lord_krishna_flute.png"
                alt="Lord Krishna Flute"
                className="w-full h-auto object-contain"
              />
            </motion.div>
          </div>

          {/* Vow Content Card */}
          <div className="w-full px-2 max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={`mob-${activeIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="p-6 rounded-2xl bg-[#2A0609]/80 border border-[#D8C4AC]/40 shadow-[0_15px_40px_rgba(0,0,0,0.7)] backdrop-blur-md space-y-3"
              >
                <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#140204]/80 border border-[#D8C4AC]/30 text-[10px] uppercase tracking-widest font-sans-refined text-[#C8A49F]">
                  <span>{currentItem.number} • {currentItem.sanskrit}</span>
                </div>

                <h3 className="text-2xl font-royal text-[#EEE4DA] tracking-wider">
                  {currentItem.title}
                </h3>

                <p className="text-sm font-serif-luxury italic text-[#EEE4DA]/85 leading-relaxed">
                  "{currentItem.description}"
                </p>

                <p className="text-[10px] uppercase tracking-widest font-sans-refined text-[#D8C4AC]/60 pt-1">
                  Vow {activeIndex + 1} of {items.length}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 5. INTERACTIVE STEPPER CONTROLS (Pill selector 01 to 07 & Arrows) */}
      <div className="relative z-30 mt-10 sm:mt-14 flex flex-col items-center gap-4">
        {/* Step Indicator Buttons (01 to 07) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 p-1.5 rounded-full bg-[#1A0306]/90 border border-[#D8C4AC]/40 shadow-[0_6px_25px_rgba(0,0,0,0.8)] backdrop-blur-md">
          {/* Previous Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous Vow"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#D8C4AC] hover:text-[#EEE4DA] hover:bg-[#4D0E13]/60 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* 7 Vow Number Buttons */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative px-2.5 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-sans-refined tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#4D0E13] text-[#EEE4DA] border border-[#D8C4AC] shadow-[0_0_12px_rgba(216,196,172,0.4)] font-semibold'
                      : 'text-[#D8C4AC]/60 hover:text-[#EEE4DA] hover:bg-white/5'
                  }`}
                >
                  <span>{item.number}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C8A49F]"
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            aria-label="Next Vow"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#D8C4AC] hover:text-[#EEE4DA] hover:bg-[#4D0E13]/60 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Playback hint */}
        <p className="text-[10px] sm:text-[11px] font-sans-refined uppercase tracking-[0.2em] text-[#D8C4AC]/50">
          {isPaused ? 'Auto-play paused • Click to explore' : 'Cycle through the 7 sacred vows'}
        </p>
      </div>
    </section>
  )
}
