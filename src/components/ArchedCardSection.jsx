import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish } from './BotanicalOrnaments'
import { Sparkles, Calendar, MapPin, Clock } from 'lucide-react'

/**
 * ArchedCardSection - Interactive Scroll-Driven Arched Cards Convergence
 *
 * Uses background_1.0 (ivory arch), background_1.1 (burgundy arch), and background_1.2 (ribbon bow).
 * As the user scrolls into this section from Section 2 (HeroInvitation), the cards glide in
 * from both sides, assemble into background_1, dock the velvet ribbon bow, and reveal
 * elegant customizable wedding text information.
 */
export const ArchedCardSection = () => {
  const { content, isGujarati } = useLanguage()
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  // 1:1 scroll progress: begins as section enters from bottom of viewport ('start end')
  // and reaches 1.0 when the card is centered in the viewport ('center center')
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center']
  })

  // 1. Left Burgundy Arch (background_1.1) Entry Kinematics
  // Glides in smoothly as the card rises, completing by 70% progress (well before center)
  const burgX = useTransform(scrollYProgress, [0.05, 0.70], shouldReduceMotion ? ['0%', '0%'] : ['-8%', '0%'])
  const burgRotate = useTransform(scrollYProgress, [0.05, 0.70], shouldReduceMotion ? [0, 0] : [-1.2, 0])
  const burgOpacity = useTransform(scrollYProgress, [0.05, 0.45], [0.88, 1.0])
  const burgScale = useTransform(scrollYProgress, [0.05, 0.70], [0.985, 1.0])

  // 2. Right Ivory Arch (background_1.0) Entry Kinematics
  // Glides in smoothly as the card rises, completing by 70% progress (well before center)
  const ivoryX = useTransform(scrollYProgress, [0.05, 0.70], shouldReduceMotion ? ['0%', '0%'] : ['8%', '0%'])
  const ivoryRotate = useTransform(scrollYProgress, [0.05, 0.70], shouldReduceMotion ? [0, 0] : [1.2, 0])
  const ivoryOpacity = useTransform(scrollYProgress, [0.05, 0.45], [0.92, 1.0])
  const ivoryScale = useTransform(scrollYProgress, [0.05, 0.70], [0.985, 1.0])

  // 3. Velvet Ribbon Bow (background_1.2) Docking Kinematics
  // Drops down and docks at the arch apex (completes by 75% progress)
  const bowY = useTransform(scrollYProgress, [0.25, 0.75], shouldReduceMotion ? ['0%', '0%'] : ['-35%', '0%'])
  const bowScale = useTransform(scrollYProgress, [0.25, 0.75], [0.8, 1.0])
  const bowOpacity = useTransform(scrollYProgress, [0.20, 0.60], [0, 1])
  const bowRotate = useTransform(scrollYProgress, [0.25, 0.75], shouldReduceMotion ? [0, 0] : [-6, 0])

  // 4. Text Information Reveal
  // Fades and rises onto ivory card face (completes by 85% progress)
  const textOpacity = useTransform(scrollYProgress, [0.45, 0.85], [0, 1])
  const textY = useTransform(scrollYProgress, [0.45, 0.85], [16, 0])
  const textScale = useTransform(scrollYProgress, [0.45, 0.85], [0.98, 1.0])

  const cardData = content.archedCard || {
    shloka: '॥ ॐ श्री गणेशाय नमः ॥',
    eyebrow: 'A ROYAL INVITATION',
    title: 'Amit & Aditi',
    subtitle: 'Together with their families',
    description: 'Joyfully invite you to celebrate the joyous union of love, laughter, and happily ever after as they begin their sacred journey.',
    date: 'Sunday, May 25, 2025',
    time: '06:16 PM Onwards',
    venue: 'The Grand Taj, Jaipur',
    footer: 'CELEBRATION OF LOVE & TRADITION'
  }

  return (
    <section
      ref={containerRef}
      id="arched-invitation"
      className="relative w-full min-h-[100svh] sm:min-h-screen py-10 sm:py-14 md:py-16 flex flex-col items-center justify-center px-3 sm:px-6 overflow-hidden select-none bg-transparent"
      aria-label="Interactive Arched Wedding Invitation Section"
    >
      {/* Subtle Ambient Section Header */}
      <motion.div
        style={{ opacity: burgOpacity }}
        className="w-full max-w-lg text-center mb-2 sm:mb-3 shrink-0 z-10 pointer-events-none"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B0A0E]/60 border border-[#D8C4AC]/25 backdrop-blur-md shadow-sm">
          <Sparkles className="w-3 h-3 text-[#D8C4AC]" />
          <span className="text-[9px] sm:text-[10px] font-serif-luxury tracking-[0.3em] uppercase text-[#D8C4AC] font-medium">
            {isGujarati ? 'શાહી મંગલ આમંત્રણ' : 'ROYAL CEREMONY INVITATION'}
          </span>
        </div>
      </motion.div>

        {/* Master Assembling Arched Card Stage (Significantly Enlarged) */}
        <div className="relative w-full max-w-[360px] xs:max-w-[400px] sm:max-w-[460px] md:max-w-[520px] lg:max-w-[560px] aspect-[9/16] max-h-[78svh] sm:max-h-[82svh] md:max-h-[85svh] flex items-center justify-center my-auto z-20">
          
          {/* Layer 1: Left Arched Velvet Burgundy Card (background_1.1) */}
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
              src="/assets/background_1.1.png?v=2"
              alt="Arched Velvet Burgundy Card"
              className="w-full h-full object-fill filter drop-shadow-[0_18px_36px_rgba(0,0,0,0.7)]"
              draggable={false}
            />
          </motion.div>

          {/* Layer 2: Right Arched Warm Ivory Card (background_1.0) - Gap decreased by 50% */}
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
              src="/assets/background_1.0.png"
              alt="Arched Ivory Invitation Card"
              className="w-full h-full object-fill filter drop-shadow-[0_14px_30px_rgba(0,0,0,0.5)]"
              draggable={false}
            />
          </motion.div>

          {/* Layer 3: Velvet Ribbon Bow (background_1.2) - Fastened at Top-Left Arch Apex */}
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
              src="/assets/background_1.2.png?v=2"
              alt="Velvet Ribbon Bow"
              className="w-full h-auto object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.65)]"
              draggable={false}
            />
          </motion.div>

          {/* Layer 4: Elegant Wedding Typography & Content Overlay (Mounted on Ivory Arch) */}
          <motion.div
            style={{
              x: ivoryX, // Sticks in sync with the ivory card during glide
              opacity: textOpacity,
              y: textY,
              scale: textScale
            }}
            className="absolute right-0 top-[1.2%] w-[91.5%] h-[98.8%] z-25 flex flex-col justify-between items-center text-center px-4 sm:px-8 md:px-10 pt-10 sm:pt-14 md:pt-18 pb-6 sm:pb-8 md:pb-10 pointer-events-auto select-none"
          >
            {/* Top Header: Sacred Shloka & Eyebrow */}
            <div className="flex flex-col items-center gap-0.5 shrink-0 pt-1">
              <span className="text-[10px] sm:text-xs md:text-sm font-royal tracking-[0.25em] text-[#8F6A37] font-semibold drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
                {cardData.shloka}
              </span>

              <span className="text-[9px] sm:text-[10px] md:text-xs font-serif-luxury tracking-[0.3em] uppercase text-[#755020] font-bold mt-0.5">
                {cardData.eyebrow}
              </span>
            </div>

            {/* Middle: Couple Names, Subtitle & Poetic Message */}
            <div className="flex flex-col items-center justify-center my-auto px-1 w-full">
              
              {/* Couple Grand Title in Burgundy Calligraphy */}
              <h3 className="font-script text-3xl xs:text-4xl sm:text-5xl md:text-[54px] text-[#4D0E13] font-normal leading-tight tracking-wide drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
                {cardData.title}
              </h3>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm md:text-[15px] text-[#704616] font-royal font-medium tracking-wider mt-0.5 sm:mt-1">
                {cardData.subtitle}
              </p>

              {/* Delicate Lotus Flourish Divider */}
              <div className="flex items-center justify-center gap-2 w-full my-1.5 sm:my-2.5">
                <div className="h-px w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#B88D4E]/60" />
                <LotusFlourish className="w-4 h-4 sm:w-6 sm:h-6 text-[#8F6A37]" />
                <div className="h-px w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#B88D4E]/60" />
              </div>

              {/* Poetic Invitation Description */}
              <p className="text-[10.5px] xs:text-[11.5px] sm:text-xs md:text-sm text-[#4A3222] font-serif-luxury italic leading-relaxed max-w-[260px] xs:max-w-[300px] sm:max-w-[360px]">
                "{cardData.description}"
              </p>
            </div>

            {/* Bottom: Date, Muhurat & Venue Details */}
            <div className="shrink-0 flex flex-col items-center gap-1.5 pt-2 border-t border-[#B88D4E]/25 w-full max-w-[260px] sm:max-w-[320px]">
              
              {/* Date & Time Row */}
              <div className="flex items-center justify-center gap-2 text-[9.5px] sm:text-xs md:text-sm font-serif-luxury text-[#4D2E12] font-semibold tracking-wide">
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
              <div className="flex items-center gap-1 text-[9.5px] sm:text-xs md:text-sm font-serif-luxury text-[#5A3816] font-medium">
                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#8F6A37]" />
                <span>{cardData.venue}</span>
              </div>

              {/* Bottom Tagline */}
              <span className="text-[8.5px] sm:text-[9.5px] md:text-[10px] tracking-[0.22em] font-serif-luxury uppercase text-[#8F6A37]/90 font-semibold pt-0.5">
                {cardData.footer}
              </span>

            </div>

          </motion.div>

        </div>

    </section>
  )
}
