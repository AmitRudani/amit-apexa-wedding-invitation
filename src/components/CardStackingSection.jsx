import React, { useRef, useState, useCallback } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { Clock, MapPin, ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish } from './BotanicalOrnaments'

// ---------------------------------------------------------------------------
// Continuous Scroll Physics (Zero Lag, Direct 1:1 Scroll Response)
// ---------------------------------------------------------------------------

/**
 * Maps continuous scroll progress p in [0.0, 1.0] to continuous card step in [0.0, 6.0].
 * Uses continuous S-curve easing on each interval so that cards linger gracefully at
 * center stage, but NEVER freeze. Every pixel of scroll gives instant physical feedback.
 */
function scrollProgressToStep(p) {
  const clamped = Math.max(0, Math.min(1, p))
  const totalSteps = 6
  const raw = clamped * totalSteps
  const base = Math.floor(raw)
  const frac = raw - base

  // S-curve easing blended with linear so motion is smooth and responsive
  const smooth = frac * frac * (3 - 2 * frac)
  const blended = 0.72 * smooth + 0.28 * frac

  return Math.min(6, base + blended)
}

/**
 * Continuous physical kinematics for any card given current step (0 to 6) and card index.
 * 100% GPU composited (translateY, scale, opacity, visibility).
 * Includes offscreen visibility culling to drastically reduce mobile GPU draw calls.
 */
function cardTransform(step, index) {
  const delta = step - index

  if (delta <= -1.1) {
    // Waiting below viewport - culled completely from GPU rasterization
    return { y: '115%', scale: 0.94, opacity: 0, visibility: 'hidden', pointerEvents: 'none' }
  } else if (delta < 0) {
    // Rising from below into center stage
    const u = -delta
    return {
      y: `${u * 115}%`,
      scale: 0.94 + (1 - u) * 0.06,
      opacity: Math.max(0, 1 - u),
      visibility: 'visible',
      pointerEvents: 'none'
    }
  } else if (delta === 0) {
    // Center stage active card
    return { y: '0%', scale: 1.0, opacity: 1.0, visibility: 'visible', pointerEvents: 'auto' }
  } else if (delta <= 1.0) {
    // Tucking into first level of top stack (subtle upward shift so top deckle edge is visible)
    return {
      y: `${delta * -3.5}%`,
      scale: 1.0 - delta * 0.035,
      opacity: 1.0 - delta * 0.22,
      visibility: 'visible',
      pointerEvents: 'none'
    }
  } else if (delta <= 3.2) {
    // Stepping further up in the top stack
    const depth = delta - 1.0
    return {
      y: `${-3.5 - depth * 2.2}%`,
      scale: Math.max(0.86, 0.965 - depth * 0.025),
      opacity: Math.max(0.2, 0.78 - depth * 0.14),
      visibility: 'visible',
      pointerEvents: 'none'
    }
  } else {
    // Deeply tucked behind on-stage cards - culled from GPU
    return {
      y: '-9%',
      scale: 0.82,
      opacity: 0,
      visibility: 'hidden',
      pointerEvents: 'none'
    }
  }
}

// ---------------------------------------------------------------------------
// Ornate Custom SVG Icons for the Emblem Discs
// ---------------------------------------------------------------------------

const LotusIcon = ({ className = 'w-8 h-8 sm:w-10 sm:h-10' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2C12 7 7 12 2 12C7 12 12 17 12 22C12 17 17 12 22 12C17 12 12 7 12 2Z" fill="currentColor" fillOpacity="0.14" />
    <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.25" />
    <path d="M12 5v14M5 12h14" strokeWidth="0.8" opacity="0.6" />
  </svg>
)

const FlameIcon = ({ className = 'w-8 h-8 sm:w-10 sm:h-10' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2c-.5 2.5-2 4-2 6 0 1.7 1.3 3 3 3s3-1.3 3-3c0-2-1.5-3.5-2-6z" fill="currentColor" fillOpacity="0.2" />
    <path d="M7 14c0 3 2.5 6 5 6s5-3 5-6c0-2-1-3.5-2.5-4.5" />
    <circle cx="12" cy="16" r="1.5" fill="currentColor" />
  </svg>
)

const SwastikIcon = ({ className = 'w-8 h-8 sm:w-10 sm:h-10' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="9" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
    <path d="M12 4v16M4 12h16" />
    <path d="M12 4h6M20 12v6M12 20H6M4 12V6" />
    <circle cx="8" cy="8" r="1" fill="currentColor" />
    <circle cx="16" cy="8" r="1" fill="currentColor" />
    <circle cx="16" cy="16" r="1" fill="currentColor" />
    <circle cx="8" cy="16" r="1" fill="currentColor" />
  </svg>
)

const RingsIcon = ({ className = 'w-8 h-8 sm:w-10 sm:h-10' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="9" cy="13" r="5" fill="currentColor" fillOpacity="0.14" />
    <circle cx="15" cy="11" r="5" fill="currentColor" fillOpacity="0.14" />
    <path d="M14 6l1-2 1.5 1-0.8 1.8" strokeWidth="1.2" />
    <circle cx="15.5" cy="4.5" r="1" fill="currentColor" />
  </svg>
)

const StarFlourish = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor" fillOpacity="0.18" />
  </svg>
)

const MandalaIcon = ({ className = 'w-8 h-8 sm:w-10 sm:h-10' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13" />
    <circle cx="12" cy="12" r="4.5" fill="currentColor" fillOpacity="0.18" />
  </svg>
)

const PendantIcon = ({ className = 'w-8 h-8 sm:w-10 sm:h-10' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 3h12M12 3v5M7 8h10l-2 7H9L7 8zM12 15v6M10 21h4" fill="currentColor" fillOpacity="0.14" />
  </svg>
)

const BouquetIcon = ({ className = 'w-8 h-8 sm:w-10 sm:h-10' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" fillOpacity="0.14" />
    <path d="M12 7v6M9 10h6" />
  </svg>
)

const renderEmblemIcon = (key) => {
  switch (key) {
    case 'flame': return <FlameIcon />
    case 'swastik': return <SwastikIcon />
    case 'rings': return <RingsIcon />
    case 'mandala': return <MandalaIcon />
    case 'pendant': return <PendantIcon />
    case 'bouquet': return <BouquetIcon />
    case 'lotus':
    default:
      return <LotusIcon />
  }
}

// ---------------------------------------------------------------------------
// Bilingual Content Datasets
// ---------------------------------------------------------------------------

const CELEBRATIONS = [
  {
    number: '01',
    roman: 'I',
    badgeEn: 'Celebration I',
    badgeGu: 'ઉત્સવ ૧',
    titleEn: 'Mehndi Night',
    titleGu: 'મહેંદી ઉત્સવ',
    timeEn: 'Friday • 8:00 PM',
    timeGu: 'શુક્રવાર • રાત્રે ૮:૦૦',
    venueEn: 'The Royal Garden',
    venueGu: 'ધ રોયલ ગાર્ડન',
    descEn: 'Adorning hands with delicate henna artwork, flute melodies, and evening festivities.',
    descGu: 'મેંદીના સુંદર રંગો અને મધુર સંગીત સાથેનો ભવ્ય ઉત્સવ.',
    icon: 'lotus'
  },
  {
    number: '02',
    roman: 'II',
    badgeEn: 'Celebration II',
    badgeGu: 'ઉત્સવ ૨',
    titleEn: 'Barat Ceremony',
    titleGu: 'જાન આગમન',
    timeEn: 'Sunday • 7:30 PM',
    timeGu: 'રવિવાર • સાંજે ૭:૩૦',
    venueEn: 'Pearl Continental',
    venueGu: 'પર્લ કોન્ટિનેન્ટલ',
    descEn: 'Grand royal procession welcoming groom with festive beats, dhol, and joy.',
    descGu: 'ઢોલ-નગારા અને ઉત્સાહ સાથે વરરાજાનું શાહી સ્વાગત.',
    icon: 'flame'
  },
  {
    number: '03',
    roman: 'III',
    badgeEn: 'Celebration III',
    badgeGu: 'ઉત્સવ ૩',
    titleEn: 'Reception',
    titleGu: 'સ્વાગત સમારોહ',
    timeEn: 'Monday • 8:30 PM',
    timeGu: 'સોમવાર • રાત્રે ૮:૩૦',
    venueEn: 'Grand Palace Hall',
    venueGu: 'ગ્રાન્ડ પેલેસ હોલ',
    descEn: 'An evening of royal banqueting, toasts, and welcoming the newlyweds.',
    descGu: 'નવદંપતીનું અભિવાદન અને ભવ્ય સત્કાર સમારોહ.',
    icon: 'swastik'
  },
  {
    number: '04',
    roman: 'IV',
    badgeEn: 'Celebration IV',
    badgeGu: 'ઉત્સવ ૪',
    titleEn: 'Wedding Ceremony',
    titleGu: 'શુભ વિવાહ મુહૂર્ત',
    timeEn: 'Tuesday • 7:00 PM',
    timeGu: 'મંગળવાર • સાંજે ૭:૦૦',
    venueEn: 'Royal Ballroom',
    venueGu: 'રોયલ બૉલરૂમ',
    descEn: 'Sacred union solemnized with ancient Vedic chants, vermilion, and holy pheras.',
    descGu: 'વૈદિક મંત્રોચ્ચાર અને સાત ફેરા સાથે પવિત્ર લગ્નગ્રંથિ.',
    icon: 'rings'
  },
  {
    number: '05',
    roman: 'V',
    badgeEn: 'Celebration V',
    badgeGu: 'ઉત્સવ ૫',
    titleEn: 'Family Dinner',
    titleGu: 'કૌટુંબિક ભોજન સમારોહ',
    timeEn: 'Wednesday • 8:00 PM',
    timeGu: 'બુધવાર • રાત્રે ૮:૦૦',
    venueEn: 'The Grand Garden',
    venueGu: 'ધ ગ્રાન્ડ ગાર્ડન',
    descEn: 'An intimate culinary gathering celebrating togetherness with close family.',
    descGu: 'સ્નેહીજનો સાથેનું આનંદમય કૌટુંબિક ભોજન.',
    icon: 'mandala'
  },
  {
    number: '06',
    roman: 'VI',
    badgeEn: 'Celebration VI',
    badgeGu: 'ઉત્સવ ૬',
    titleEn: 'Celebration Night',
    titleGu: 'ઉત્સવ રજની / સંગીત',
    timeEn: 'Thursday • 9:00 PM',
    timeGu: 'ગુરુવાર • રાત્રે ૯:૦૦',
    venueEn: 'Imperial Hall',
    venueGu: 'ઇમ્પિરિયલ હોલ',
    descEn: 'Spectacular musical performances and dancing the night away under crystal chandeliers.',
    descGu: 'સંગીત, નૃત્ય અને ઉલ્લાસથી ભરપૂર યાદગાર રાત.',
    icon: 'pendant'
  },
  {
    number: '07',
    roman: 'VII',
    badgeEn: 'Celebration VII',
    badgeGu: 'ઉત્સવ ૭',
    titleEn: 'Farewell Brunch',
    titleGu: 'વિદાય સત્કાર',
    timeEn: 'Friday • 11:00 AM',
    timeGu: 'શુક્રવાર • સવારે ૧૧:૦૦',
    venueEn: 'The Royal Garden',
    venueGu: 'ધ રોયલ ગાર્ડન',
    descEn: 'Parting moments, heartfelt gratitude, and final warm embraces with blessings.',
    descGu: 'આભારવિધિ અને સ્નેહપૂર્ણ વિદાયની મંગળ ક્ષણો.',
    icon: 'bouquet'
  }
]

// ---------------------------------------------------------------------------
// Single Stack Card Component (Driven 100% Continuously by Scroll Progress)
// ---------------------------------------------------------------------------

const SingleStackCard = React.memo(
  ({ index, stepMotionValue, isActive, isGujarati }) => {
    // 100% GPU-accelerated continuous scroll transforms
    const y = useTransform(stepMotionValue, (s) => cardTransform(s, index).y)
    const scale = useTransform(stepMotionValue, (s) => cardTransform(s, index).scale)
    const opacity = useTransform(stepMotionValue, (s) => cardTransform(s, index).opacity)
    const visibility = useTransform(stepMotionValue, (s) => cardTransform(s, index).visibility)

    const celItem = CELEBRATIONS[index]

    return (
      <motion.article
        style={{
          y,
          scale,
          opacity,
          visibility,
          zIndex: 10 + index,
          pointerEvents: isActive ? 'auto' : 'none'
        }}
        className={`absolute inset-0 w-full h-full flex items-center justify-center select-none ${
          isActive
            ? 'filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]'
            : 'filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)]'
        }`}
      >
        {/* Authentic Handmade Deckle-Edge Cotton Paper Card Background */}
        <div className="relative w-full h-full flex flex-col justify-between overflow-visible">
          <img
            src="/assets/exact_deckle_card.png"
            alt="Exact Handmade Deckle Edge Invitation Card"
            className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
            draggable={false}
          />

          {/* Active Card Subtle Gold Foil Rim Line inside deckle border */}
          {isActive && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[8px] border border-[#B88D4E]/25"
            />
          )}

          {/* Luxury Stationery Content (Matching user reference layout) */}
          <div className="relative z-10 w-full h-full px-5 sm:px-8 py-5 sm:py-7 flex flex-col justify-between items-center text-center">
            
            {/* Top: Sacred Blessing & Eyebrow Ordinal */}
            <div className="flex flex-col items-center gap-0.5 shrink-0 pt-0.5">
              <span className="text-[10px] sm:text-[11px] font-royal tracking-[0.25em] text-[#8F6A37] uppercase font-semibold">
                ॥ શ્રી ગણેશાય નમઃ ॥
              </span>
              <div className="flex items-center gap-1.5 text-[#9C7A4A] text-[9px] sm:text-[10px] font-serif-luxury tracking-[0.25em] uppercase font-medium mt-0.5">
                <span>{isGujarati ? celItem.badgeGu : celItem.badgeEn}</span>
                <span className="text-[#8F6A37]/50">•</span>
                <span className="font-serif italic text-[#755020]">
                  {isGujarati ? `ઉત્સવ ${celItem.roman}` : `Ceremony ${celItem.roman}`}
                </span>
              </div>
            </div>

            {/* Upper-Middle: Opulent Calligraphy Ceremony Title & Gujarati Subtitle */}
            <div className="flex flex-col items-center my-auto px-1 w-full">
              <h3 className="font-script text-3xl sm:text-4xl md:text-[42px] text-[#724B1A] font-normal leading-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
                {celItem.titleEn}
              </h3>
              <p className="font-royal text-xs sm:text-sm md:text-[15px] text-[#461A1D] font-medium tracking-wide mt-0.5">
                ({celItem.titleGu})
              </p>

              {/* Ceremony Embossed Gold Seal */}
              <div className="my-2 sm:my-2.5 w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-full bg-gradient-to-br from-[#FFFDF9] via-[#EAE1D2] to-[#D5C4AD] border border-[#B88D4E]/80 flex items-center justify-center relative text-[#8F6A37] shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_4px_10px_rgba(80,50,20,0.15)]">
                <div className="absolute inset-1 rounded-full border border-dashed border-[#B88D4E]/40 pointer-events-none" />
                {renderEmblemIcon(celItem.icon)}
              </div>

              {/* Editorial Hairlines with Time (Exact match to reference image) */}
              <div className="w-full flex items-center justify-center my-1 sm:my-1.5 max-w-[240px] sm:max-w-[280px]">
                <div className="flex-1 border-t border-[#A37E4C]/45" />
                <span className="px-2 text-[10px] sm:text-[11px] font-serif-luxury tracking-[0.16em] text-[#5A3816] uppercase font-semibold shrink-0">
                  {isGujarati ? celItem.timeGu : celItem.timeEn}
                </span>
                <div className="flex-1 border-t border-[#A37E4C]/45" />
              </div>

              {/* Venue in Quotes */}
              <p className="font-serif-luxury text-xs sm:text-sm text-[#4D2E12] font-semibold tracking-wide mt-0.5">
                "{isGujarati ? celItem.venueGu : celItem.venueEn}"
              </p>

              {/* Intimate Letterpress Description */}
              <p className="text-[10px] sm:text-[11px] md:text-xs text-[#523B28] font-serif-luxury italic leading-snug mt-1 line-clamp-2 max-w-[260px] sm:max-w-[290px]">
                "{isGujarati ? celItem.descGu : celItem.descEn}"
              </p>
            </div>

            {/* Bottom: Family Blessings & Royal Welcome (Matching reference image bottom columns) */}
            <div className="w-full flex items-center justify-between pt-1 border-t border-[#A37E4C]/25 text-[9px] sm:text-[10px] text-[#8F6A37] font-serif-luxury tracking-wider px-1 shrink-0">
              <div className="text-left leading-tight">
                <p className="font-medium text-[#755020]">{isGujarati ? 'આશીર્વાદ' : 'With Blessings'}</p>
                <p className="text-[8px] sm:text-[9px] text-[#8F6A37]/80">{isGujarati ? 'વડીલોના' : 'Elders & Family'}</p>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#B88D4E]/40" />
              <div className="text-right leading-tight">
                <p className="font-medium text-[#755020]">{isGujarati ? 'સાદર આમંત્રણ' : 'Warm Welcome'}</p>
                <p className="text-[8px] sm:text-[9px] text-[#8F6A37]/80">{isGujarati ? 'રુડાણી પરિવાર' : 'Rudani Family'}</p>
              </div>
            </div>

          </div>
        </div>
      </motion.article>
    )
  },
  (prev, next) =>
    prev.index === next.index &&
    prev.isActive === next.isActive &&
    prev.isGujarati === next.isGujarati
)

// ---------------------------------------------------------------------------
// Isolated Bottom Navigation Indicator (Prevents Unneeded Card Re-renders)
// ---------------------------------------------------------------------------

const BottomNavIndicator = React.memo(({ activeStep, totalSteps = 7, onDotClick, isGujarati }) => {
  return (
    <div className="w-full max-w-md flex flex-col items-center gap-2 z-20 shrink-0 pb-1 pointer-events-auto">
      {/* Step dots with active step counter */}
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-mono text-[#D8C4AC] font-semibold">
          0{activeStep + 1} / 0{totalSteps}
        </span>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onDotClick(idx)}
              aria-label={`Jump to celebration ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                activeStep === idx
                  ? 'w-7 bg-[#D8C4AC] shadow-[0_0_8px_#D8C4AC]'
                  : 'w-1.5 bg-[#D8C4AC]/30 hover:bg-[#D8C4AC]/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Gentle Animated Scroll Indicator */}
      <div className="flex items-center gap-1.5 text-[10px] text-[#D8C4AC]/75 uppercase tracking-[0.22em] font-serif-luxury">
        <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#D8C4AC]" />
        <span>
          {isGujarati
            ? 'નીચે સ્ક્રોલ કરીને ઉત્સવો જુઓ'
            : 'Scroll To Unveil Celebrations'}
        </span>
      </div>
    </div>
  )
})

// ---------------------------------------------------------------------------
// Main CardStackingSection Component (Pure Scroll-Driven Experience)
// ---------------------------------------------------------------------------

export const CardStackingSection = () => {
  const { isGujarati } = useLanguage()
  const containerRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)

  // Direct 1:1 window scroll tracking through the responsive track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Direct, zero-latency continuous step derived without laggy spring filters
  const stepMotionValue = useTransform(scrollYProgress, scrollProgressToStep)

  // Track discrete active step (0 to 6) only when step actually changes
  useMotionValueEvent(stepMotionValue, 'change', (s) => {
    const rounded = Math.max(0, Math.min(6, Math.round(s)))
    setActiveStep((prev) => (prev !== rounded ? rounded : prev))
  })

  // Smooth scroll jump when clicking progress dots
  const handleDotClick = useCallback((targetIndex) => {
    if (!containerRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const currentScrollY = window.scrollY || document.documentElement.scrollTop
    const containerTop = containerRect.top + currentScrollY
    const totalScrollable = containerRef.current.offsetHeight - window.innerHeight
    const targetP = targetIndex / 6
    const targetY = containerTop + targetP * totalScrollable
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }, [])

  return (
    <section
      ref={containerRef}
      id="celebrations-stack"
      className="relative w-full h-[460svh] sm:h-[560vh] md:h-[660vh] bg-transparent"
      aria-label="Wedding Celebrations Stacking Deck"
    >
      {/* Sticky Pinned Viewport Stage (Using 100svh on mobile to eliminate address-bar resize jank) */}
      <div className="sticky top-0 left-0 w-full h-[100svh] sm:h-screen flex flex-col items-center justify-between py-4 sm:py-6 md:py-7 px-3 sm:px-6 overflow-hidden select-none bg-transparent">

        {/* Section Header */}
        <div className="w-full max-w-2xl flex flex-col items-center text-center z-20 shrink-0">
          <LotusFlourish className="w-6 h-5 text-[#C8A49F] mx-auto mb-1 opacity-80" />

          <span className="text-[10px] sm:text-xs font-serif-luxury tracking-[0.35em] text-[#D8C4AC] uppercase font-medium">
            {isGujarati ? '— ✦ શાહી વિવાહ ઉત્સવ ✦ —' : '— ✦ THE ROYAL ITINERARY ✦ —'}
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-royal text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F4E2BB] to-[#D8C4AC] tracking-wide mt-1">
            {isGujarati ? 'શુભ વિવાહ ઉત્સવો' : 'Wedding Celebrations'}
          </h2>

          <p className="text-xs sm:text-sm text-[#D8C4AC]/85 font-serif-luxury italic max-w-md mt-1 leading-relaxed">
            {isGujarati
              ? 'સાત યાદગાર ક્ષણો અને ઉત્સવોમાં આપનું હાર્દિક સ્વાગત છે'
              : 'Join us across seven curated evening experiences and intimate gatherings.'}
          </p>
        </div>

        {/* 7-Card Stacking Deck Stage (Continuous 100% Scroll-Driven Motion) */}
        <div className="relative w-full max-w-[340px] xs:max-w-[370px] sm:max-w-[400px] md:max-w-[430px] h-[450px] xs:h-[480px] sm:h-[520px] md:h-[560px] max-h-[58svh] sm:max-h-[62svh] aspect-[760/1145] flex items-center justify-center my-auto z-10 px-2 sm:px-0">
          {[0, 1, 2, 3, 4, 5, 6].map((cardIdx) => (
            <SingleStackCard
              key={cardIdx}
              index={cardIdx}
              stepMotionValue={stepMotionValue}
              isActive={activeStep === cardIdx}
              isGujarati={isGujarati}
            />
          ))}
        </div>

        {/* Bottom Interactive Navigation & Scroll Hint */}
        <BottomNavIndicator
          activeStep={activeStep}
          totalSteps={7}
          onDotClick={handleDotClick}
          isGujarati={isGujarati}
        />

      </div>
    </section>
  )
}
