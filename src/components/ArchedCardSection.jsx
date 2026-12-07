import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import { LotusFlourish } from './BotanicalOrnaments'
import { Sparkles, Calendar, MapPin, Clock } from 'lucide-react'

/**
 * ArchedCardSection - Interactive Scroll-Driven Arched Cards Convergence
 *
 * Uses background_1.0 (ivory arch in default, white arch in blue theme),
 * background_1.1 (burgundy arch in default, royal blue arch in blue theme),
 * and background_1.2 (ribbon bow - burgundy in default, royal blue in blue theme).
 * As the user scrolls into this section from Section 2 (HeroInvitation), the cards glide in
 * from both sides, assemble into background_1, dock the velvet ribbon bow, and reveal
 * elegant customizable wedding text information.
 *
 * Once assembled, all elements lock permanently in place so scrolling further down
 * NEVER hides or removes the text, velvet ribbon bow, or header badge.
 */
export const ArchedCardSection = () => {
  const { content, isGujarati } = useLanguage()
  const { isColorways } = useTheme()
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  // Scroll progress: spans from when section enters viewport ('start end')
  // to when the section is completely visible on screen ('end 100%').
  // Using 'end 100%' prevents the browser from using the CSS ViewTimeline 'entry' range,
  // which prematurely deactivates animations once scrolled past the entry point.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end 100%']
  })

  // 1. Left Burgundy Arch (background_1.1) Entry Kinematics
  // Increased initial separation distance (-22%), smoothly converges across the scroll period
  const burgX = useTransform(scrollYProgress, [0.0, 0.85], shouldReduceMotion ? ['0%', '0%'] : ['-22%', '0%'], { clamp: true })
  const burgRotate = useTransform(scrollYProgress, [0.0, 0.85], shouldReduceMotion ? [0, 0] : [-2.8, 0], { clamp: true })
  const burgOpacity = useTransform(scrollYProgress, [0.0, 0.35], [0.75, 1.0], { clamp: true })
  const burgScale = useTransform(scrollYProgress, [0.0, 0.85], [0.95, 1.0], { clamp: true })

  // 2. Right Ivory Arch (background_1.0) Entry Kinematics
  // Increased initial separation distance (+22%), smoothly converges across the scroll period
  const ivoryX = useTransform(scrollYProgress, [0.0, 0.85], shouldReduceMotion ? ['0%', '0%'] : ['22%', '0%'], { clamp: true })
  const ivoryRotate = useTransform(scrollYProgress, [0.0, 0.85], shouldReduceMotion ? [0, 0] : [2.8, 0], { clamp: true })
  const ivoryOpacity = useTransform(scrollYProgress, [0.0, 0.35], [0.80, 1.0], { clamp: true })
  const ivoryScale = useTransform(scrollYProgress, [0.0, 0.85], [0.95, 1.0], { clamp: true })

  // 3. Velvet Ribbon Bow (background_1.2) Docking Kinematics
  // Floats down gracefully and docks right at apex as cards assemble
  const bowY = useTransform(scrollYProgress, [0.10, 0.85], shouldReduceMotion ? ['0%', '0%'] : ['-55%', '0%'], { clamp: true })
  const bowScale = useTransform(scrollYProgress, [0.10, 0.85], [0.72, 1.0], { clamp: true })
  const bowOpacity = useTransform(scrollYProgress, [0.10, 0.40], [0, 1], { clamp: true })
  const bowRotate = useTransform(scrollYProgress, [0.10, 0.85], shouldReduceMotion ? [0, 0] : [-8, 0], { clamp: true })

  // 4. Text Information Reveal
  // Fades and rises onto ivory card face, completing as section reaches full visibility
  const textOpacity = useTransform(scrollYProgress, [0.30, 0.85], [0, 1], { clamp: true })
  const textY = useTransform(scrollYProgress, [0.30, 0.85], [26, 0], { clamp: true })
  const textScale = useTransform(scrollYProgress, [0.30, 0.85], [0.96, 1.0], { clamp: true })

  const cardData = content.archedCard || {
    shloka: '॥ ॐ श्री गणेशાય नमः ॥',
    eyebrow: 'A ROYAL INVITATION',
    title: 'Amit & Aditi',
    subtitle: 'Together with their families',
    description: 'Joyfully invite you to celebrate the joyous union of love, laughter, and happily ever after as they begin their sacred journey.',
    date: 'Sunday, May 25, 2025',
    time: '06:16 PM Onwards',
    venue: 'Shri Ram Mandir ni Vadi, Majevadi',
    footer: 'CELEBRATION OF LOVE & TRADITION'
  }

  return (
    <section
      ref={containerRef}
      id="arched-invitation"
      className="relative w-full min-h-[100svh] sm:min-h-screen py-10 sm:py-14 md:py-16 flex flex-col items-center justify-center px-3 sm:px-6 overflow-hidden select-none bg-transparent"
      aria-label="Interactive Arched Wedding Invitation Section"
    >
      {/* Ambient Royal Blue Glow Backdrop for Blue Theme */}
      {isColorways && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
          <div className="w-[600px] h-[750px] rounded-full bg-[radial-gradient(circle,rgba(17,34,80,0.45)_0%,rgba(11,24,57,0.2)_50%,transparent_75%)] blur-2xl opacity-80" />
        </div>
      )}

      {/* Subtle Ambient Section Header */}
      <motion.div
        style={{ opacity: burgOpacity }}
        className="w-full max-w-lg text-center mb-2 sm:mb-3 shrink-0 z-10 pointer-events-none"
      >
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full backdrop-blur-md shadow-sm border ${
          isColorways
            ? 'bg-[#112250]/70 border-[#E0C58F]/35'
            : 'bg-[#3B0A0E]/60 border-[#D8C4AC]/25'
        }`}>
          <Sparkles className={`w-3 h-3 ${isColorways ? 'text-[#E0C58F]' : 'text-[#D8C4AC]'}`} />
          <span className={`text-[9px] sm:text-[10px] font-serif-luxury tracking-[0.3em] uppercase font-medium ${
            isColorways ? 'text-[#E0C58F]' : 'text-[#D8C4AC]'
          }`}>
            {isGujarati ? 'શાહી મંગલ આમંત્રણ' : 'ROYAL CEREMONY INVITATION'}
          </span>
        </div>
      </motion.div>

        {/* Master Assembling Arched Card Stage (Significantly Enlarged) */}
        <div className="relative w-full max-w-[360px] xs:max-w-[400px] sm:max-w-[460px] md:max-w-[520px] lg:max-w-[560px] aspect-[9/16] max-h-[78svh] sm:max-h-[82svh] md:max-h-[85svh] flex items-center justify-center my-auto z-20">
          
          {/* Layer 1: Left Arched Card (Royal Blue in Blue Theme, Velvet Burgundy in Default) */}
          <motion.div
            style={{
              x: burgX,
              rotate: burgRotate,
              opacity: burgOpacity,
              scale: burgScale
            }}
            className="absolute left-0 top-0 w-[92%] h-full z-10 pointer-events-none select-none"
          >
            <img
              src={isColorways ? "/assets/background_1.1_blue.png?v=3" : "/assets/background_1.1.png?v=2"}
              alt={isColorways ? "Arched Royal Blue Card" : "Arched Velvet Burgundy Card"}
              className="w-full h-full object-fill filter drop-shadow-[0_18px_36px_rgba(0,0,0,0.7)]"
              draggable={false}
            />
          </motion.div>

          {/* Layer 2: Right Arched Card - First Background (White in Blue Theme, Warm Ivory in Default) */}
          <motion.div
            style={{
              x: ivoryX,
              rotate: ivoryRotate,
              opacity: ivoryOpacity,
              scale: ivoryScale
            }}
            className="absolute right-0 top-[1.2%] w-[91.5%] h-[98.8%] z-20 pointer-events-none select-none"
          >
            <img
              src={isColorways ? "/assets/background_1.0_white.png?v=3" : "/assets/background_1.0.png"}
              alt={isColorways ? "Arched White Invitation Card" : "Arched Ivory Invitation Card"}
              className="w-full h-full object-fill filter drop-shadow-[0_14px_30px_rgba(0,0,0,0.5)]"
              draggable={false}
            />
          </motion.div>

          {/* Layer 3: Velvet Ribbon Bow - Fastened at Top-Left Arch Apex (Royal Blue in Blue Theme, Burgundy in Default) */}
          <motion.div
            style={{
              y: bowY,
              scale: bowScale,
              opacity: bowOpacity,
              rotate: bowRotate
            }}
            className="absolute left-[7%] top-[0.6%] w-[34%] z-30 pointer-events-none select-none"
          >
            <img
              src={isColorways ? "/assets/background_1.2_blue.png?v=3" : "/assets/background_1.2.png?v=2"}
              alt={isColorways ? "Royal Blue Velvet Ribbon Bow" : "Velvet Ribbon Bow"}
              className="w-full h-auto object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.65)]"
              draggable={false}
            />
          </motion.div>

          {/* Layer 4: Elegant Wedding Typography & Content Overlay (Mounted on White/Ivory Arch) */}
          <motion.div
            style={{
              x: ivoryX, // Sticks in sync with the front card during glide
              opacity: textOpacity,
              y: textY,
              scale: textScale
            }}
            className="absolute right-0 top-[1.2%] w-[91.5%] h-[98.8%] z-25 flex flex-col justify-between items-center text-center px-4 sm:px-8 md:px-10 pt-10 sm:pt-14 md:pt-18 pb-6 sm:pb-8 md:pb-10 pointer-events-auto select-none"
          >
            {/* Top Header: Sacred Shloka & Eyebrow */}
            <div className="flex flex-col items-center gap-0.5 shrink-0 pt-1">
              <span className={`text-[10px] sm:text-xs md:text-sm font-royal tracking-[0.25em] font-semibold drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] ${
                isColorways ? 'text-[#8F6A37]' : 'text-[#8F6A37]'
              }`}>
                {cardData.shloka}
              </span>

              <span className={`text-[9px] sm:text-[10px] md:text-xs font-serif-luxury tracking-[0.3em] uppercase font-bold mt-0.5 ${
                isColorways ? 'text-[#755020]' : 'text-[#755020]'
              }`}>
                {cardData.eyebrow}
              </span>
            </div>

            {/* Middle: Couple Names, Subtitle & Poetic Message */}
            <div className="flex flex-col items-center justify-center my-auto px-1 w-full">
              
              {/* Couple Grand Title in Royal Navy Blue / Burgundy Calligraphy */}
              <h3 className={`font-script text-3xl xs:text-4xl sm:text-5xl md:text-[54px] font-normal leading-tight tracking-wide drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)] ${
                isColorways ? 'text-[#0B1839]' : 'text-[#4D0E13]'
              }`}>
                {cardData.title}
              </h3>

              {/* Subtitle */}
              <p className={`text-xs sm:text-sm md:text-[15px] font-royal font-medium tracking-wider mt-0.5 sm:mt-1 ${
                isColorways ? 'text-[#1E3A6E]' : 'text-[#704616]'
              }`}>
                {cardData.subtitle}
              </p>

              {/* Delicate Lotus Flourish Divider */}
              <div className="flex items-center justify-center gap-2 w-full my-1.5 sm:my-2.5">
                <div className={`h-px w-8 sm:w-16 bg-gradient-to-r from-transparent ${
                  isColorways ? 'to-[#B88D4E]/70' : 'to-[#B88D4E]/60'
                }`} />
                <LotusFlourish className="w-4 h-4 sm:w-6 sm:h-6 text-[#8F6A37]" />
                <div className={`h-px w-8 sm:w-16 bg-gradient-to-l from-transparent ${
                  isColorways ? 'to-[#B88D4E]/70' : 'to-[#B88D4E]/60'
                }`} />
              </div>

              {/* Poetic Invitation Description */}
              <p className={`text-[10.5px] xs:text-[11.5px] sm:text-xs md:text-sm font-serif-luxury italic leading-relaxed max-w-[260px] xs:max-w-[300px] sm:max-w-[360px] ${
                isColorways ? 'text-[#3C5070]' : 'text-[#4A3222]'
              }`}>
                "{cardData.description}"
              </p>
            </div>

            {/* Bottom: Date, Muhurat & Venue Details */}
            <div className={`shrink-0 flex flex-col items-center gap-1.5 pt-2 border-t w-full max-w-[260px] sm:max-w-[320px] ${
              isColorways ? 'border-[#B88D4E]/35' : 'border-[#B88D4E]/25'
            }`}>
              
              {/* Date & Time Row */}
              <div className={`flex items-center justify-center gap-2 text-[9.5px] sm:text-xs md:text-sm font-serif-luxury font-semibold tracking-wide ${
                isColorways ? 'text-[#0B1839]' : 'text-[#4D2E12]'
              }`}>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#8F6A37]" />
                  <span>{cardData.date}</span>
                </div>
                <span className="text-[#8F6A37]/50">•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#8F6A37]" />
                  <span>{cardData.time}</span>
                </div>
              </div>

              {/* Venue Row */}
              <div className={`flex items-center gap-1 text-[9.5px] sm:text-xs md:text-sm font-serif-luxury font-medium ${
                isColorways ? 'text-[#1E3A6E]' : 'text-[#5A3816]'
              }`}>
                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#8F6A37]" />
                <span>{cardData.venue}</span>
              </div>

              {/* Bottom Tagline */}
              <span className={`text-[8.5px] sm:text-[9.5px] md:text-[10px] tracking-[0.22em] font-serif-luxury uppercase font-semibold pt-0.5 ${
                isColorways ? 'text-[#8F6A37]' : 'text-[#8F6A37]/90'
              }`}>
                {cardData.footer}
              </span>

            </div>

          </motion.div>

        </div>

    </section>
  )
}
