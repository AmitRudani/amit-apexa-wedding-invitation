import React, { useRef, useState, useEffect, useId } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { KapText } from './KapText'

/**
 * Precision Lathe-Turned Brushed Champagne-Brass Finial Knob
 * Smooth 3D metallic cylindrical reflections without cartoon outlines.
 */
const ScrollFinial = ({ side = 'left' }) => {
  const uid = useId().replace(/:/g, '')
  const brassBodyId = `brassBody-${side}-${uid}`
  const brassFlangeId = `brassFlange-${side}-${uid}`
  const grooveShadowId = `grooveShadow-${side}-${uid}`

  return (
    <svg
      viewBox="0 0 76 58"
      className={`w-9 h-[44px] sm:w-[52px] sm:h-[54px] shrink-0 select-none ${side === 'right' ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={brassBodyId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#634B22" />
          <stop offset="12%" stopColor="#B8985B" />
          <stop offset="26%" stopColor="#FFF6E0" />
          <stop offset="42%" stopColor="#DEC187" />
          <stop offset="68%" stopColor="#A58344" />
          <stop offset="88%" stopColor="#6D5224" />
          <stop offset="100%" stopColor="#3B2B10" />
        </linearGradient>

        <linearGradient id={brassFlangeId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5A431D" />
          <stop offset="10%" stopColor="#C4A364" />
          <stop offset="24%" stopColor="#FFFBF0" />
          <stop offset="40%" stopColor="#E3C892" />
          <stop offset="70%" stopColor="#AA8849" />
          <stop offset="90%" stopColor="#694E22" />
          <stop offset="100%" stopColor="#38280E" />
        </linearGradient>

        <linearGradient id={grooveShadowId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A1D08" />
          <stop offset="30%" stopColor="#7C602D" />
          <stop offset="75%" stopColor="#4A3614" />
          <stop offset="100%" stopColor="#211606" />
        </linearGradient>
      </defs>

      {/* Outer Smooth Turned Tip */}
      <path
        d="M17 21.5 C9.5 22, 3.5 25, 3.5 29 C3.5 33, 9.5 36, 17 36.5 Z"
        fill={`url(#${brassBodyId})`}
      />
      {/* Specular Ridge on Tip */}
      <path
        d="M6.5 27.2 C9.5 25.8, 12.8 25.4, 15.8 25.4"
        fill="none"
        stroke="rgba(255,253,246,0.62)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Recessed Machined Collar Groove & Step Ring */}
      <rect x="16.5" y="19.5" width="2.5" height="19" rx="0.8" fill={`url(#${grooveShadowId})`} />
      <rect x="18.8" y="17" width="4" height="24" rx="1.6" fill={`url(#${brassBodyId})`} />
      <rect x="22.6" y="18.5" width="1.6" height="21" fill={`url(#${grooveShadowId})`} />

      {/* Lathe-Turned Bell Shoulder */}
      <path
        d="M24 14.5 C31.5 9.5, 42.5 9.8, 48.5 14 L48.5 44 C42.5 48.2, 31.5 48.5, 24 43.5 Z"
        fill={`url(#${brassBodyId})`}
      />
      {/* Subtle Turned Contour Specular Sheen */}
      <path
        d="M26.5 18.8 C33 16, 41 16, 46.5 18"
        fill="none"
        stroke="rgba(255,252,242,0.55)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Deep Neck Groove Before End-Cap */}
      <rect x="48" y="10" width="3.5" height="38" rx="0.8" fill={`url(#${grooveShadowId})`} />

      {/* Solid Brushed Brass Cylindrical End-Cap Collar */}
      <rect x="51" y="4" width="16.5" height="50" rx="4.2" fill={`url(#${brassFlangeId})`} />
      {/* Subtle Turned Bevel Lines Across Cap */}
      <line x1="54.2" y1="6.5" x2="54.2" y2="51.5" stroke="rgba(255,252,244,0.42)" strokeWidth="0.8" />
      <line x1="64.5" y1="6.5" x2="64.5" y2="51.5" stroke="rgba(56,40,14,0.35)" strokeWidth="0.9" />

      {/* Dark Hollow Roll Cavity Shadow & Brass Clasp Lip */}
      <rect x="67.5" y="7" width="4.8" height="44" rx="0.8" fill={`url(#${grooveShadowId})`} />
      <rect x="72" y="8.2" width="4" height="41.6" rx="0.6" fill={`url(#${brassFlangeId})`} />
    </svg>
  )
}

/**
 * Photorealistic Rolled Cotton-Silk Scroll Cylinder
 * Subtle perspective taper + satin cylindrical highlights + clean brushed brass cuffs.
 */
const ScrollRoller = ({ className = '', position = 'top' }) => {
  const uid = useId().replace(/:/g, '')
  const tubeGradId = `scrollTube-${position}-${uid}`
  const cuffGradId = `scrollCuff-${position}-${uid}`

  return (
    <div className={`relative w-full flex items-center justify-center z-30 pointer-events-none select-none ${className}`}>
      <div className="w-full flex items-center drop-shadow-[0_14px_24px_rgba(3,8,24,0.72)]">
        <ScrollFinial side="left" />

        <div className="relative flex-1 h-[32px] sm:h-[39px] -mx-[2px] z-10 overflow-hidden">
          <svg
            viewBox="0 0 360 36"
            preserveAspectRatio="none"
            className="w-full h-full block"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={tubeGradId} x1="180" y1="0" x2="180" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#9C876C" />
                <stop offset="8%" stopColor="#E4DACB" />
                <stop offset="24%" stopColor="#FFFDF9" />
                <stop offset="48%" stopColor="#F5F0E8" />
                <stop offset="80%" stopColor="#E0D6C8" />
                <stop offset="93%" stopColor="#B8A388" />
                <stop offset="100%" stopColor="#6D5A43" />
              </linearGradient>

              <linearGradient id={cuffGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6B5125" />
                <stop offset="22%" stopColor="#FFF5DD" />
                <stop offset="52%" stopColor="#D5B576" />
                <stop offset="86%" stopColor="#8A6A32" />
                <stop offset="100%" stopColor="#463313" />
              </linearGradient>
            </defs>

            {/* Tapered Rolled Paper Cylinder */}
            <path
              d="M0 0 C130 1.4, 230 1.4, 360 0 V36 C230 34.6, 130 34.6, 0 36 V0 Z"
              fill={`url(#${tubeGradId})`}
            />

            {/* Rolled Paper Edge Lip */}
            <path
              d={
                position === 'top'
                  ? 'M0 34.4 C130 33.0, 230 33.0, 360 34.4'
                  : 'M0 1.6 C130 3.0, 230 3.0, 360 1.6'
              }
              fill="none"
              stroke="rgba(122, 98, 62, 0.34)"
              strokeWidth="0.55"
            />

            {/* Minimal Brushed Gold Banding Strips Inside Cylinder Ends */}
            <rect x="6" y="0" width="2.2" height="36" fill={`url(#${cuffGradId})`} opacity="0.88" />
            <rect x="10" y="0" width="0.7" height="36" fill={`url(#${cuffGradId})`} opacity="0.65" />
            <rect x="351.8" y="0" width="2.2" height="36" fill={`url(#${cuffGradId})`} opacity="0.88" />
            <rect x="349.3" y="0" width="0.7" height="36" fill={`url(#${cuffGradId})`} opacity="0.65" />
          </svg>
        </div>

        <ScrollFinial side="right" />
      </div>
    </div>
  )
}

/**
 * Fine Foil-Stamped Monoline Architectural Border & Stepped Palace Corner Frame
 */
const FoilArchitecturalFrame = () => (
  <div
    className="absolute inset-x-2.5 sm:inset-x-4 top-4 bottom-4 sm:top-5 sm:bottom-5 pointer-events-none select-none z-10"
    aria-hidden="true"
  >
    {/* Outer Hairline Gold Frame */}
    <div className="absolute inset-0 border border-[#B8985B]/55" />
    {/* Inner Inset Hairline Frame */}
    <div className="absolute inset-[5px] sm:inset-[6px] border border-[#B8985B]/30" />

    {/* Precision Stepped Corner Accents */}
    {[
      'top-0 left-0',
      'top-0 right-0 -scale-x-100',
      'bottom-0 left-0 -scale-y-100',
      'bottom-0 right-0 -scale-x-100 -scale-y-100'
    ].map((posClass, idx) => (
      <svg
        key={idx}
        viewBox="0 0 28 28"
        className={`absolute ${posClass} w-5 h-5 sm:w-6 sm:h-6`}
      >
        <path
          d="M0 14 H6 V6 H14 V0"
          fill="none"
          stroke="#B59352"
          strokeWidth="1.15"
          strokeOpacity="0.78"
        />
        <rect x="3.5" y="3.5" width="2" height="2" fill="#B59352" fillOpacity="0.72" />
      </svg>
    ))}
  </div>
)

/**
 * Understated Foil-Stamped Monoline Botanical & Mandala Seal Flourish
 * Thin single-weight engraved gold linework resembling hot-foil stamping on cotton cardstock.
 */
const FoilEngravedFlourish = () => {
  const uid = useId().replace(/:/g, '')
  const foilGradId = `foilStampGold-${uid}`

  return (
    <svg
      viewBox="0 0 320 44"
      className="w-52 sm:w-68 h-auto mx-auto select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={foilGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(166, 134, 74, 0.25)" />
          <stop offset="25%" stopColor="#B89656" />
          <stop offset="50%" stopColor="#9A793D" />
          <stop offset="75%" stopColor="#B89656" />
          <stop offset="100%" stopColor="rgba(166, 134, 74, 0.25)" />
        </linearGradient>
      </defs>

      {/* Tapered Symmetrical Engraved Hairlines */}
      <line x1="20" y1="22" x2="124" y2="22" stroke={`url(#${foilGradId})`} strokeWidth="0.9" />
      <line x1="196" y1="22" x2="300" y2="22" stroke={`url(#${foilGradId})`} strokeWidth="0.9" />

      {/* Delicate Flanked Scroll Petals */}
      <g fill="none" stroke="#AD8A4A" strokeWidth="0.95" strokeLinecap="round" strokeOpacity="0.85">
        <path d="M124 22 C131 15, 139 14, 144 22 C139 30, 131 29, 124 22 Z" />
        <path d="M196 22 C189 15, 181 14, 176 22 C181 30, 189 29, 196 22 Z" />
        <path d="M110 22 C115 18, 119 18, 124 22" />
        <path d="M210 22 C205 18, 201 18, 196 22" />
      </g>

      {/* Center Minimal Monoline Lotus Seal */}
      <g fill="none" stroke="#9A793D" strokeWidth="1" strokeLinejoin="round">
        <path d="M160 6 C165 13, 165 23, 160 31 C155 23, 155 13, 160 6 Z" />
        <path d="M160 30 C152 25, 148 18, 150 11 C155 15, 158 22, 160 30 Z" />
        <path d="M160 30 C168 25, 172 18, 170 11 C165 15, 162 22, 160 30 Z" />
        <path d="M148 31 Q160 36 172 31" strokeWidth="0.85" />
      </g>

      <circle cx="160" cy="36" r="1.4" fill="#A88647" />
      <circle cx="134" cy="22" r="1.1" fill="#A88647" />
      <circle cx="186" cy="22" r="1.1" fill="#A88647" />
    </svg>
  )
}

/**
 * Fine Tactile Matte Cotton Paper Fiber Overlay using Subtle SVG Turbulence
 */
const CottonPaperGrain = () => {
  const uid = useId().replace(/:/g, '')
  const filterId = `cottonGrain-${uid}`

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.045] mix-blend-multiply"
      aria-hidden="true"
    >
      <filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  )
}

/**
 * Single Unified Royal Scroll Card that unrolls smoothly on scroll
 */
const RoyalScrollCard = ({
  salutation,
  letterIntro,
  leftPartner,
  centerRelation,
  rightPartner,
  letterOutro,
  isGujarati
}) => {
  const cardRef = useRef(null)
  const innerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [measuredHeight, setMeasuredHeight] = useState(420)

  useEffect(() => {
    const el = innerRef.current
    if (!el) return
    const updateHeight = () => {
      const h = el.scrollHeight
      if (h > 0) setMeasuredHeight(h)
    }
    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    observer.observe(el)
    return () => observer.disconnect()
  }, [salutation, letterIntro, leftPartner, centerRelation, rightPartner, letterOutro, isGujarati])

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 88%', 'start 26%']
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.65
  })

  const sheetHeight = useTransform(smoothProgress, [0, 1], [0, measuredHeight])
  const contentOpacity = useTransform(smoothProgress, [0, 0.25, 0.65], [0.25, 0.9, 1])
  const contentY = useTransform(smoothProgress, [0, 1], [-22, 0])

  return (
    <div ref={cardRef} className="relative w-full max-w-[380px] xs:max-w-[425px] sm:max-w-[620px] md:max-w-[680px] mx-auto flex flex-col items-center">
      {/* 1. Top Photorealistic Rolled Cylinder */}
      <ScrollRoller position="top" className="z-30" />

      {/* 2. Unrolling Cotton Cardstock Sheet */}
      <motion.div
        style={{
          height: shouldReduceMotion ? measuredHeight : sheetHeight
        }}
        className="relative w-[calc(100%-82px)] sm:w-[calc(100%-118px)] overflow-hidden z-20 -my-2 sm:-my-2.5 shadow-[0_26px_60px_rgba(2,6,20,0.82)]"
      >
        <div
          ref={innerRef}
          className="relative w-full px-5 xs:px-7 sm:px-14 pt-11 pb-8 sm:pt-14 sm:pb-11 text-center"
          style={{
            background:
              'linear-gradient(180deg, #EFE7DB 0%, #F7F3EC 8%, #FAF7F2 18%, #FCFBF8 50%, #FAF7F2 82%, #F7F3EC 92%, #EFE7DB 100%)',
            boxShadow: 'inset 0 0 28px rgba(139, 114, 78, 0.10)'
          }}
        >
          {/* Matte Uncoated Cotton Paper Fiber Texture */}
          <CottonPaperGrain />

          {/* Clean Crisp Paper Edge Thickness */}
          <div className="absolute inset-y-0 left-0 w-px bg-[#B99E72]/55 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-px bg-[#B99E72]/55 pointer-events-none" />

          {/* Realistic Cylindrical Ambient Shadows Beneath Upper & Lower Rolls */}
          <div
            className="absolute inset-x-0 top-0 h-8 pointer-events-none z-20"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,24,57,0.18) 0%, rgba(11,24,57,0.06) 50%, rgba(11,24,57,0) 100%)'
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-8 pointer-events-none z-20"
            style={{
              background:
                'linear-gradient(0deg, rgba(11,24,57,0.16) 0%, rgba(11,24,57,0.05) 50%, rgba(11,24,57,0) 100%)'
            }}
          />

          {/* Architectural Double-Hairline Foil Frame & Stepped Corners */}
          <FoilArchitecturalFrame />

          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: contentOpacity, y: contentY }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* 1. Classic Left-Aligned Salutation + Subtle Rule */}
            {salutation && (
              <div className="w-full flex items-end gap-2.5 sm:gap-3.5 mb-5 sm:mb-7 text-left">
                <span
                  className={`shrink-0 text-[13.5px] xs:text-[14.5px] sm:text-[17px] font-semibold text-[#18294A] leading-none ${
                    isGujarati ? 'font-gujarati' : 'font-serif-luxury italic'
                  }`}
                >
                  {salutation}
                </span>
                <span className="flex-1 h-[0.75px] bg-[#A8894F]/55 mb-[2px]" aria-hidden="true" />
              </div>
            )}

            {/* 2. Opening Blessing & Parents Intro */}
            {letterIntro && (
              <p
                className={`max-w-lg sm:max-w-xl text-[12px] xs:text-[13px] sm:text-[15.5px] text-[#22355C] leading-[1.85] sm:leading-[1.95] ${
                  isGujarati ? 'font-gujarati font-medium' : 'font-serif-luxury font-medium'
                }`}
              >
                {letterIntro}
              </p>
            )}

            {/* 3. Editorial Couple Centerpiece Row (Refined Letterpress Lockup) */}
            {(leftPartner || rightPartner) && (
              <div className="my-5 sm:my-7 w-full flex items-center justify-center gap-2 xs:gap-3.5 sm:gap-7">
                <h3
                  className={`text-[18px] xs:text-[21px] sm:text-[34px] md:text-[38px] font-bold tracking-[0.03em] sm:tracking-[0.04em] text-[#0B1839] leading-none whitespace-nowrap ${
                    isGujarati ? 'font-gujarati' : 'font-royal'
                  }`}
                >
                  <KapText text={leftPartner} />
                </h3>

                {/* Understated Editorial Relation Divider */}
                <div className="flex flex-col items-center justify-center shrink-0 px-0.5 sm:px-2">
                  <span className="w-5 sm:w-8 h-[0.75px] bg-[#B89656]/70 mb-1 sm:mb-1.5" />
                  <span
                    className={`text-[9px] xs:text-[10px] sm:text-[11.5px] font-semibold tracking-[0.14em] sm:tracking-[0.2em] text-[#8E6F38] whitespace-nowrap ${
                      isGujarati ? 'font-gujarati tracking-normal' : 'font-sans-refined uppercase'
                    }`}
                  >
                    {centerRelation}
                  </span>
                  <span className="w-5 sm:w-8 h-[0.75px] bg-[#B89656]/70 mt-1 sm:mt-1.5" />
                </div>

                <h3
                  className={`text-[18px] xs:text-[21px] sm:text-[34px] md:text-[38px] font-bold tracking-[0.03em] sm:tracking-[0.04em] text-[#0B1839] leading-none whitespace-nowrap ${
                    isGujarati ? 'font-gujarati' : 'font-royal'
                  }`}
                >
                  <KapText text={rightPartner} />
                </h3>
              </div>
            )}

            {/* 4. Closing Family Details, Muhurat Date & Warm Invitation */}
            {letterOutro && (
              <p
                className={`max-w-lg sm:max-w-xl text-[12px] xs:text-[13px] sm:text-[15.5px] text-[#22355C] leading-[1.85] sm:leading-[1.95] ${
                  isGujarati ? 'font-gujarati font-medium' : 'font-serif-luxury font-medium'
                }`}
              >
                {letterOutro}
              </p>
            )}

            {/* Bottom Monoline Engraved Foil Flourish */}
            <div className="mt-6 sm:mt-7 w-full">
              <FoilEngravedFlourish />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* 3. Bottom Photorealistic Rolled Cylinder */}
      <ScrollRoller position="bottom" className="z-30" />
    </div>
  )
}

/**
 * ArchedCardSection (Section 3: Unified Unrolling Royal Scroll)
 * Renders a tactile cotton-vellum scroll with brushed champagne-brass hardware.
 */
export const ArchedCardSection = () => {
  const { content, isGujarati } = useLanguage()
  const cardData = content.archedCard || {}

  return (
    <section
      id="arched-invitation"
      className="relative w-full py-14 sm:py-22 px-2.5 sm:px-6 overflow-x-clip select-none bg-transparent"
      aria-label="Unrolling Royal Wedding Scroll"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <RoyalScrollCard
          salutation={cardData.letterSalutation}
          letterIntro={cardData.letterIntro}
          leftPartner={cardData.leftPartner}
          centerRelation={cardData.centerRelation}
          rightPartner={cardData.rightPartner}
          letterOutro={cardData.letterOutro}
          isGujarati={isGujarati}
        />
      </div>
    </section>
  )
}

export default ArchedCardSection
