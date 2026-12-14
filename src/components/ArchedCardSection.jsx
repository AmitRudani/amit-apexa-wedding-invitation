import React, { useRef, useState, useEffect, useId } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { KapText } from './KapText'

/**
 * 3D Lathe-Turned Domed Gold Finial & Rounded Clasp Collar
 * Inspired by knob 3.svg & knob-left 1.svg, harmonized in Champagne Quicksand Gold.
 */
const ScrollFinial = ({ side = 'left' }) => {
  const uid = useId().replace(/:/g, '')
  const goldGradId = `royalFinialGold-${side}-${uid}`
  const collarGradId = `royalCollarGold-${side}-${uid}`
  const recessGradId = `royalFinialRecess-${side}-${uid}`
  const highlightGradId = `royalFinialSpec-${side}-${uid}`

  return (
    <svg
      viewBox="0 0 74 60"
      className={`w-10 h-9 sm:w-[54px] sm:h-12 shrink-0 select-none ${side === 'right' ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#856630" />
          <stop offset="14%" stopColor="#D7B97F" />
          <stop offset="28%" stopColor="#FFF8E9" />
          <stop offset="48%" stopColor="#E0C58F" />
          <stop offset="74%" stopColor="#B89758" />
          <stop offset="92%" stopColor="#83642E" />
          <stop offset="100%" stopColor="#5E461C" />
        </linearGradient>

        <linearGradient id={collarGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7A5D28" />
          <stop offset="12%" stopColor="#D4B477" />
          <stop offset="26%" stopColor="#FFFDF5" />
          <stop offset="44%" stopColor="#E5CB96" />
          <stop offset="72%" stopColor="#BA9858" />
          <stop offset="90%" stopColor="#866730" />
          <stop offset="100%" stopColor="#5A4219" />
        </linearGradient>

        <linearGradient id={recessGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4E3914" />
          <stop offset="32%" stopColor="#9C7B40" />
          <stop offset="72%" stopColor="#6D5322" />
          <stop offset="100%" stopColor="#3E2C0D" />
        </linearGradient>

        <linearGradient id={highlightGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
          <stop offset="45%" stopColor="rgba(255,255,255,0.82)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.35)" />
        </linearGradient>
      </defs>

      {/* 1. Outer Rounded Dome Knob Tip */}
      <path
        d="M21 21 C12 21.5, 4 24.5, 4 30 C4 35.5, 12 38.5, 21 39 Z"
        fill={`url(#${goldGradId})`}
      />
      <path
        d="M8 27.5 C12 25.5, 16 25, 19.5 25"
        fill="none"
        stroke="rgba(255, 253, 245, 0.72)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* 2. Stepped Neck Groove & Tiered Bead Ring */}
      <rect x="20" y="19" width="3" height="22" rx="1.2" fill={`url(#${recessGradId})`} />
      <rect x="22.5" y="15.5" width="4.5" height="29" rx="2.2" fill={`url(#${goldGradId})`} />

      {/* 3. Sculpted Bell Urn Shoulder */}
      <path
        d="M26.5 14 C33 9.5, 42 10, 47.5 14 L47.5 46 C42 50, 33 50.5, 26.5 46 Z"
        fill={`url(#${goldGradId})`}
      />
      <path
        d="M29 19.5 C34 17.5, 41 17.5, 45 19"
        fill="none"
        stroke={`url(#${highlightGradId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* 4. Deep Turned Collar Groove */}
      <rect x="46.5" y="8" width="4" height="44" rx="1.4" fill={`url(#${recessGradId})`} />

      {/* 5. Tall Rounded Cylindrical Gold End-Collar Clasping Scroll Tube */}
      <rect
        x="50"
        y="3"
        width="17"
        height="54"
        rx="5.5"
        fill={`url(#${collarGradId})`}
        stroke="#7A5C27"
        strokeWidth="0.7"
      />
      {/* Left/Right Vertical Chased Rim Highlights on Collar */}
      <line x1="53.5" y1="6" x2="53.5" y2="54" stroke="rgba(255,253,245,0.52)" strokeWidth="1" />
      <line x1="63.5" y1="6" x2="63.5" y2="54" stroke="rgba(102,75,26,0.38)" strokeWidth="1" />

      {/* Inner Clasp Ring Shadow where Scroll Cylinder Enters */}
      <rect x="67" y="6" width="5" height="48" rx="1.2" fill={`url(#${recessGradId})`} />
      <rect x="70.5" y="7" width="3.5" height="46" rx="1" fill={`url(#${collarGradId})`} />
    </svg>
  )
}

/**
 * 3D Perspective-Curved Swan-Wing Silk & Champagne Gold Scroll Roller Bar
 * Built from the tapered concave silhouette of roll-top1.svg + turned finials.
 */
const ScrollRoller = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '')
  const tubeGradId = `scrollTubeGrad-${uid}`

  return (
    <div className={`relative w-full flex items-center justify-center z-30 pointer-events-none select-none ${className}`}>
      <div className="w-full flex items-center drop-shadow-[0_14px_24px_rgba(2,6,20,0.78)]">
        <ScrollFinial side="left" />

        {/* Perspective-Tapered Cylindrical Roll Body (inspired by roll-top1.svg) */}
        <div className="relative flex-1 h-9 sm:h-[44px] -mx-1 z-10">
          <svg
            viewBox="0 0 329 31"
            preserveAspectRatio="none"
            className="w-full h-full block overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={tubeGradId} x1="164.5" y1="0" x2="164.5" y2="31" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#B89B67" />
                <stop offset="10%" stopColor="#EDE2D4" />
                <stop offset="24%" stopColor="#FFFFFF" />
                <stop offset="52%" stopColor="#F5F0E9" />
                <stop offset="82%" stopColor="#DFD2C5" />
                <stop offset="94%" stopColor="#C4A877" />
                <stop offset="100%" stopColor="#8F713B" />
              </linearGradient>
            </defs>

            {/* Tapered Cylinder Surface */}
            <path
              d="M0 0 C127.993 3.4 197.898 3.1 329 0 V31 C199.583 27.9 127.713 27.9 0 31 V0 Z"
              fill={`url(#${tubeGradId})`}
            />

            {/* Top & Bottom Fine Champagne Gold Trim Lines Following Curve */}
            <path
              d="M0 2.2 C127.993 5.4 197.898 5.1 329 2.2"
              fill="none"
              stroke="rgba(200, 169, 107, 0.72)"
              strokeWidth="0.65"
            />
            <path
              d="M0 28.4 C127.713 25.5 199.583 25.5 329 28.4"
              fill="none"
              stroke="rgba(148, 116, 59, 0.55)"
              strokeWidth="0.65"
            />
          </svg>
        </div>

        <ScrollFinial side="right" />
      </div>
    </div>
  )
}

/**
 * Repeating Vertical Rosette & Double-Hairline Champagne Gold Margin Trim
 */
const VerticalRosetteMargin = ({ side = 'left' }) => {
  const uid = useId().replace(/:/g, '')
  const patternId = `rosetteBorder-${side}-${uid}`

  return (
    <div
      className={`absolute top-0 bottom-0 ${
        side === 'left' ? 'left-2 sm:left-3.5' : 'right-2 sm:right-3.5'
      } w-3.5 sm:w-4 pointer-events-none select-none overflow-hidden`}
      aria-hidden="true"
    >
      <svg className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
            {/* Outer & Inner Fine Gold Framing Rules */}
            <line x1="1.5" y1="0" x2="1.5" y2="16" stroke="#C5A568" strokeWidth="1" strokeOpacity="0.78" />
            <line x1="14.5" y1="0" x2="14.5" y2="16" stroke="#C5A568" strokeWidth="1" strokeOpacity="0.78" />
            {/* 4-Petal Royal Diamond Rosette */}
            <path
              d="M8 2.2 L9.5 6.5 L13.8 8 L9.5 9.5 L8 13.8 L6.5 9.5 L2.2 8 L6.5 6.5 Z"
              fill="#B89656"
              fillOpacity="0.82"
            />
            <circle cx="8" cy="8" r="1.1" fill="#F5F0E9" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  )
}

/**
 * Rich Sculpted Multi-Layered Lotus & Acanthus Gold Vine Scroll Divider
 * Styled in Champagne Quicksand Gold & Sapphire Pearl to harmonize with theme colors.
 */
const LotusScrollDivider = () => (
  <svg viewBox="0 0 420 74" className="w-60 sm:w-80 h-auto mx-auto select-none" aria-hidden="true">
    <defs>
      <linearGradient id="vineGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9D7D41" />
        <stop offset="25%" stopColor="#E0C58F" />
        <stop offset="50%" stopColor="#C29F5D" />
        <stop offset="75%" stopColor="#E0C58F" />
        <stop offset="100%" stopColor="#9D7D41" />
      </linearGradient>
      <linearGradient id="petalOuterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F4F7FB" />
        <stop offset="55%" stopColor="#A9BCD8" />
        <stop offset="100%" stopColor="#3C5070" />
      </linearGradient>
      <linearGradient id="petalInnerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="58%" stopColor="#D8E2F0" />
        <stop offset="100%" stopColor="#6E87AC" />
      </linearGradient>
      <linearGradient id="leafSapphireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8AA2C4" />
        <stop offset="100%" stopColor="#3C5070" />
      </linearGradient>
    </defs>

    {/* Left & Right Sculpted Acanthus Vines (Symmetric Pair) */}
    {[1, -1].map((dir) => (
      <g key={dir} transform={dir === -1 ? 'translate(420, 0) scale(-1, 1)' : undefined}>
        {/* Primary Sweeping Vine Branch */}
        <path
          d="M174 44 C154 44, 144 26, 122 26 C100 26, 92 48, 68 44 C48 40, 34 26, 14 37 C22 46, 36 48, 52 44"
          fill="none"
          stroke="url(#vineGoldGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Upper Secondary Spiral Curl */}
        <path
          d="M148 34 C140 20, 124 14, 112 20 C104 24, 108 34, 118 33"
          fill="none"
          stroke="url(#vineGoldGrad)"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Lower Spiral Flourish */}
        <path
          d="M114 40 C104 56, 82 58, 74 48 C68 41, 76 33, 85 37"
          fill="none"
          stroke="url(#vineGoldGrad)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Outer Tip Scroll */}
        <path
          d="M54 36 C46 24, 30 22, 24 30"
          fill="none"
          stroke="url(#vineGoldGrad)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Sculpted Sapphire Leaves Tucked Inside Vines */}
        <g fill="url(#leafSapphireGrad)" stroke="#9A7A3E" strokeWidth="0.6">
          <path d="M158 39 C152 29, 140 28, 138 35 C144 38, 152 40, 158 39 Z" />
          <path d="M128 24 C122 14, 108 14, 104 21 C112 23, 120 25, 128 24 Z" />
          <path d="M98 46 C91 56, 77 56, 74 49 C82 47, 90 46, 98 46 Z" />
          <path d="M62 34 C56 24, 42 23, 39 30 C46 33, 54 35, 62 34 Z" />
        </g>

        {/* Gold Terminal Leaf & Pearl Finials */}
        <path d="M14 37 C8 34, 4 37, 8 41 C12 43, 16 40, 14 37 Z" fill="#D5B678" stroke="#8C6D34" strokeWidth="0.6" />
        <circle cx="118" cy="33" r="2.2" fill="#E0C58F" stroke="#8C6D34" strokeWidth="0.6" />
        <circle cx="85" cy="37" r="2.1" fill="#E0C58F" stroke="#8C6D34" strokeWidth="0.6" />
      </g>
    ))}

    {/* Center Sacred Multi-Layered Blooming Lotus */}
    <g stroke="#96773E" strokeWidth="0.85">
      {/* Outermost Lower Sepals / Base Calyx */}
      <path d="M210 53 C190 52, 173 43, 171 34 C183 36, 196 43, 210 53 Z" fill="url(#petalOuterGrad)" />
      <path d="M210 53 C230 52, 247 43, 249 34 C237 36, 224 43, 210 53 Z" fill="url(#petalOuterGrad)" />

      {/* Mid-Outer Petals */}
      <path d="M210 51 C191 45, 180 28, 184 18 C194 23, 203 36, 210 51 Z" fill="url(#petalOuterGrad)" />
      <path d="M210 51 C229 45, 240 28, 236 18 C226 23, 217 36, 210 51 Z" fill="url(#petalOuterGrad)" />

      {/* Inner Layer Petals */}
      <path d="M210 50 C197 41, 193 22, 198 11 C204 19, 208 35, 210 50 Z" fill="url(#petalInnerGrad)" />
      <path d="M210 50 C223 41, 227 22, 222 11 C216 19, 212 35, 210 50 Z" fill="url(#petalInnerGrad)" />

      {/* Supreme Upright Central Petal */}
      <path d="M210 50 C202 36, 202 17, 210 7 C218 17, 218 36, 210 50 Z" fill="#FFFFFF" />

      {/* Delicate Center Petal Vein & Gold Stamen Pedestal */}
      <line x1="210" y1="14" x2="210" y2="44" stroke="rgba(150, 119, 62, 0.35)" strokeWidth="0.7" />
      <path d="M196 54 Q210 61 224 54 Q210 50 196 54 Z" fill="#D4B579" stroke="#856630" strokeWidth="0.8" />
    </g>
  </svg>
)

/**
 * Ceremonial Gathbandhan / Shubh-Lagna Sweeping Gold Ribbon Motif
 * cradling the "ના શુભ લગ્ન" / "Weds" label between the couple's names.
 */
const ShubhLagnaEmblem = ({ label, isGujarati }) => {
  const uid = useId().replace(/:/g, '')
  const ribbonGoldId = `gathbandhanGold-${uid}`

  return (
    <div className="relative flex flex-col items-center justify-center w-[82px] xs:w-[94px] sm:w-[126px] shrink-0 select-none">
      {/* Curved Label Seated Inside the Sweeping Crest */}
      {label && (
        <span
          className={`relative z-10 -mb-2.5 sm:-mb-3.5 text-[9.5px] xs:text-[10.5px] sm:text-[12.5px] font-bold text-[#8A692F] tracking-wide whitespace-nowrap ${
            isGujarati ? 'font-gujarati' : 'font-royal uppercase'
          }`}
        >
          {label}
        </span>
      )}

      <svg viewBox="0 0 120 74" className="w-full h-auto" aria-hidden="true">
        <defs>
          <linearGradient id={ribbonGoldId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9E7C3E" />
            <stop offset="30%" stopColor="#E6CC96" />
            <stop offset="50%" stopColor="#FFF6DF" />
            <stop offset="72%" stopColor="#C9A561" />
            <stop offset="100%" stopColor="#85652C" />
          </linearGradient>
        </defs>

        {/* Left & Right Sweeping Ceremonial Shawl Cradle Arms */}
        <path
          d="M10 12 C28 32, 46 38, 60 39 C74 38, 92 32, 110 12 C94 26, 76 31, 60 32 C44 31, 26 26, 10 12 Z"
          fill={`url(#${ribbonGoldId})`}
          stroke="#7C5E28"
          strokeWidth="0.7"
        />
        <path
          d="M16 20 C33 36, 48 41, 60 42 C72 41, 87 36, 104 20 C89 31, 74 35, 60 36 C46 35, 31 31, 16 20 Z"
          fill="rgba(255, 250, 236, 0.72)"
          stroke="#A88647"
          strokeWidth="0.6"
        />

        {/* Flowing Crossed Gathbandhan Tails Beneath Knot */}
        <path
          d="M55 41 C45 50, 38 58, 35 68 C44 64, 52 54, 60 44 C68 54, 76 64, 85 68 C82 58, 75 50, 65 41 Z"
          fill={`url(#${ribbonGoldId})`}
          stroke="#7C5E28"
          strokeWidth="0.7"
        />

        {/* Delicate Stitched Thread Stripes Along Tails */}
        <path
          d="M56 44 C49 52, 43 58, 40 64"
          fill="none"
          stroke="rgba(11, 24, 57, 0.28)"
          strokeWidth="0.7"
          strokeDasharray="1.8 1.4"
        />
        <path
          d="M64 44 C71 52, 77 58, 80 64"
          fill="none"
          stroke="rgba(11, 24, 57, 0.28)"
          strokeWidth="0.7"
          strokeDasharray="1.8 1.4"
        />

        {/* Center Sacred Knot Pearl / Kalash Flame */}
        <path
          d="M60 31 C56 36, 55 41, 60 45 C65 41, 64 36, 60 31 Z"
          fill="#3C5070"
          stroke="#C8AA70"
          strokeWidth="0.9"
        />
        <circle cx="60" cy="39" r="2.2" fill="#FFF8E8" stroke="#8C6D34" strokeWidth="0.6" />
      </svg>
    </div>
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
  const contentY = useTransform(smoothProgress, [0, 1], [-24, 0])

  return (
    <div ref={cardRef} className="relative w-full max-w-[375px] xs:max-w-[420px] sm:max-w-[610px] md:max-w-[680px] mx-auto flex flex-col items-center">
      {/* 1. Top Perspective-Curved Scroll Roller */}
      <ScrollRoller className="z-30" />

      {/* 2. Unrolling Swan-Wing Parchment Body */}
      <motion.div
        style={{
          height: shouldReduceMotion ? measuredHeight : sheetHeight
        }}
        className="relative w-[88%] sm:w-[86%] overflow-hidden z-20 -my-[4px] border-x border-[#B89758]/45 shadow-[0_22px_50px_rgba(2,6,20,0.78)]"
      >
        <div
          ref={innerRef}
          className="relative w-full px-6 xs:px-7 sm:px-14 pt-8 pb-6 sm:pt-10 sm:pb-8 text-center"
          style={{
            background:
              'linear-gradient(180deg, #CFC0B4 0%, #EFE8DF 5%, #F7F3EC 14%, #FAF7F2 50%, #F7F3EC 86%, #EFE8DF 95%, #CFC0B4 100%)'
          }}
        >
          {/* Soft Radial Paper Glow & Faint Silk Weave Texture */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(ellipse at 50% 48%, rgba(255,255,255,0.68) 0%, rgba(245,240,233,0.12) 64%, rgba(217,203,194,0.28) 100%), repeating-linear-gradient(0deg, rgba(168,134,73,0.03) 0px, rgba(168,134,73,0.03) 1px, transparent 1px, transparent 4px)'
            }}
          />

          {/* Left & Right Repeating Royal Diamond-Rosette Gold Margin Trim */}
          <VerticalRosetteMargin side="left" />
          <VerticalRosetteMargin side="right" />

          {/* Top & Bottom Cylindrical Under-Roll Depth Shadows */}
          <div className="absolute inset-x-0 top-0 h-7 bg-gradient-to-b from-[#0B1839]/22 via-[#0B1839]/06 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#0B1839]/20 via-[#0B1839]/06 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#0B1839]/10 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-[#0B1839]/10 to-transparent pointer-events-none" />

          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: contentOpacity, y: contentY }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* 1. Traditional Left-Aligned Kankotri Salutation + Horizontal Rule Line */}
            {salutation && (
              <div className="w-full flex items-end gap-2 sm:gap-3 mb-4 sm:mb-6 text-left">
                <span
                  className={`shrink-0 text-[13.5px] xs:text-[14.5px] sm:text-[17px] font-bold text-[#0B1839] leading-none ${
                    isGujarati ? 'font-gujarati' : 'font-serif-luxury'
                  }`}
                >
                  {salutation}
                </span>
                <span className="flex-1 h-px bg-[#8F7038]/65 mb-[2px]" aria-hidden="true" />
              </div>
            )}

            {/* 2. Opening Auspicious Blessing & Groom/Bride Parents Intro */}
            {letterIntro && (
              <p
                className={`max-w-lg sm:max-w-xl text-[11.5px] xs:text-[12.5px] sm:text-[15px] text-[#172D63] leading-[1.85] sm:leading-[1.95] ${
                  isGujarati ? 'font-gujarati font-medium' : 'font-serif-luxury font-semibold'
                }`}
              >
                {letterIntro}
              </p>
            )}

            {/* 3. Centerpiece Horizontal Couple Names & Shubh-Lagna Motif */}
            {(leftPartner || rightPartner) && (
              <div className="my-4 sm:my-6 w-full flex items-center justify-center gap-1.5 xs:gap-2.5 sm:gap-5">
                <h3
                  className={`text-[19px] xs:text-[22px] sm:text-[32px] md:text-[36px] font-bold text-[#0B1839] leading-none whitespace-nowrap ${
                    isGujarati ? 'font-gujarati' : 'font-royal'
                  }`}
                >
                  <KapText text={leftPartner} />
                </h3>

                <ShubhLagnaEmblem label={centerRelation} isGujarati={isGujarati} />

                <h3
                  className={`text-[19px] xs:text-[22px] sm:text-[32px] md:text-[36px] font-bold text-[#0B1839] leading-none whitespace-nowrap ${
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
                className={`max-w-lg sm:max-w-xl text-[11.5px] xs:text-[12.5px] sm:text-[15px] text-[#172D63] leading-[1.85] sm:leading-[1.95] ${
                  isGujarati ? 'font-gujarati font-medium' : 'font-serif-luxury font-semibold'
                }`}
              >
                {letterOutro}
              </p>
            )}

            {/* Bottom Sculpted Multi-Layered Lotus & Acanthus Scroll Divider */}
            <div className="mt-5 sm:mt-6 w-full">
              <LotusScrollDivider />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* 3. Bottom Perspective-Curved Scroll Roller */}
      <ScrollRoller className="z-30" />
    </div>
  )
}

/**
 * ArchedCardSection (Section 3: Unified Unrolling Royal Scroll)
 * Renders a single royal scroll unrolling smoothly to reveal the formal Kankotri invitation letter.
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
