import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

// Elegant Royal Filigree Corner Bracket for Acrylic Card
const AcrylicFiligreeCorner = ({ className = '', position = 'top-right' }) => {
  const transform = {
    'top-right': '',
    'bottom-left': 'rotate(180deg)',
    'top-left': 'scaleX(-1)',
    'bottom-right': 'scaleY(-1)',
  }[position] || ''

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={{ transform }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M95 5 C68 5, 48 14, 34 28 C20 42, 12 64, 5 95"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M95 5 L95 24 M95 5 L76 5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M84 16 C64 18, 46 29, 34 42 C22 55, 14 74, 8 86"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 3"
        strokeLinecap="round"
      />
      <circle cx="95" cy="5" r="2.5" fill="currentColor" />
      <circle cx="76" cy="5" r="1.5" fill="currentColor" />
      <circle cx="95" cy="24" r="1.5" fill="currentColor" />
      <path
        d="M62 24 C70 19, 78 22, 80 30 C82 38, 74 44, 66 40 C58 36, 60 26, 62 24 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path
        d="M24 62 C19 70, 22 78, 30 80 C38 82, 44 74, 40 66 C36 58, 26 60, 24 62 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path
        d="M48 44 C53 40, 58 43, 57 49 C55 54, 49 56, 45 52 C41 48, 44 43, 48 44 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.25"
      />
    </svg>
  )
}

// Symmetrical Royal Filigree Flourish Divider
const AcrylicFlourishDivider = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 20"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 10 H88 M152 10 H230"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="10" cy="10" r="1.8" fill="currentColor" />
    <circle cx="230" cy="10" r="1.8" fill="currentColor" />
    <path
      d="M94 10 C104 5, 112 6, 120 10 C128 6, 136 5, 146 10 C136 15, 128 14, 120 10 C112 14, 104 15, 94 10 Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="currentColor"
      fillOpacity="0.3"
    />
    <circle cx="120" cy="10" r="2" fill="currentColor" />
  </svg>
)

export const HeroInvitation = () => {
  const { content, isGujarati, isBrideSide } = useLanguage()

  // Format ALL CAPS names to graceful Title Case for cursive calligraphy in English
  const formatCalligraphyName = (name) => {
    if (!name || isGujarati) return name
    return name
      .toLowerCase()
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
  }

  const brideBlock = {
    name: formatCalligraphyName(content.couple.bride),
    father: content.parents.brideFather,
    mother: content.parents.brideMother,
    relationLabel: content.invitation.daughterOf
  }
  const groomBlock = {
    name: formatCalligraphyName(content.couple.groom),
    father: content.parents.groomFather,
    mother: content.parents.groomMother,
    relationLabel: content.invitation.sonOf
  }

  const firstPartner = isBrideSide ? brideBlock : groomBlock
  const secondPartner = isBrideSide ? groomBlock : brideBlock

  return (
    <section
      id="invitation"
      className="relative min-h-[100svh] sm:min-h-screen pt-24 sm:pt-32 pb-24 px-3 sm:px-6 flex items-center justify-center overflow-visible"
    >
      {/* 3D Glossy Acrylic Plaque Container (Enlarged for Extra Breathing Room) */}
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[620px] md:max-w-[660px] lg:max-w-[680px] rounded-[32px] sm:rounded-[42px] acrylic-glass-card p-6 sm:p-12 md:p-14 text-center select-none"
      >
        {/* Lucite Plate Bevelled Edge Thickness Ring */}
        <div className="absolute inset-[3px] rounded-[29px] sm:rounded-[39px] border border-white/25 pointer-events-none acrylic-edge-bevel" />

        {/* Diagonal Specular Gloss Sheen Overlay */}
        <div className="absolute inset-0 rounded-[32px] sm:rounded-[42px] bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent pointer-events-none" />

        {/* Soft Ambient Lucite Backlight Reflections */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-white/[0.06] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-amber-200/[0.05] rounded-full blur-3xl pointer-events-none" />

        {/* ========================================================= */}
        {/* CORNER FLORAL BOUQUETS (Moved Farther Out Towards Corners) */}
        {/* ========================================================= */}

        {/* Top-Left Corner Bouquet: Deep Velvet Burgundy Rose + Blush Rose + Gold Leaves */}
        <div className="absolute -top-14 -left-12 sm:-top-24 sm:-left-24 md:-top-28 md:-left-28 lg:-top-32 lg:-left-32 w-44 sm:w-64 md:w-76 pointer-events-none z-30 select-none">
          <img
            src="/assets/acrylic_floral_tl.png"
            alt="Velvet Burgundy & Blush Rose Floral Arrangement"
            className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]"
            loading="eager"
          />
        </div>

        {/* Bottom-Right Corner Bouquet: Burgundy & Blush Roses + Cascading Gold Foliage */}
        <div className="absolute -bottom-16 -right-12 sm:-bottom-28 sm:-right-24 md:-bottom-32 md:-right-28 lg:-bottom-36 lg:-right-32 w-48 sm:w-72 md:w-84 pointer-events-none z-30 select-none">
          <img
            src="/assets/acrylic_floral_br.png"
            alt="Burgundy Rose & Trailing Gold Foliage Bouquet"
            className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]"
            loading="eager"
          />
        </div>

        {/* ========================================================= */}
        {/* INNER GOLD HAIRLINE INLAY BORDER & FILIGREE CORNERS       */}
        {/* ========================================================= */}
        <div className="absolute inset-5 sm:inset-7 md:inset-8 rounded-[24px] sm:rounded-[32px] border border-[#E5C158]/45 pointer-events-none" />

        {/* Top-Right Filigree Corner Bracket */}
        <div className="absolute top-6 right-6 sm:top-8 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 text-[#E5C158]/85 pointer-events-none z-20">
          <AcrylicFiligreeCorner position="top-right" className="w-full h-full" />
        </div>

        {/* Bottom-Left Filigree Corner Bracket */}
        <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 text-[#E5C158]/85 pointer-events-none z-20">
          <AcrylicFiligreeCorner position="bottom-left" className="w-full h-full" />
        </div>

        {/* ========================================================= */}
        {/* CARD STATIONERY CONTENT                                    */}
        {/* ========================================================= */}
        <div className="relative z-10 pt-3 sm:pt-6 pb-2 px-3 sm:px-6 md:px-8">
          
          {/* ========================================================= */}
          {/* SACRED TRIAD OF THREE DEITIES WITH NAMES                  */}
          {/* Center: Lord Ganesh (Elevated Upwards)                    */}
          {/* Left & Right: Flanking Deities (Positioned Further Down)   */}
          {/* Dynamic names from content.deities (EN & Gujarati)       */}
          {/* ========================================================= */}
          <div className="flex items-start justify-center gap-2 sm:gap-6 md:gap-8 mb-6 sm:mb-8 pt-1 sm:pt-2">
            {/* Left Deity: Maa Momai (Stepped Further Down) */}
            <div className="flex flex-col items-center translate-y-7 sm:translate-y-10 md:translate-y-12 w-28 sm:w-36 text-center transition-transform duration-300">
              <div className="relative mb-1">
                <div className="absolute inset-0 rounded-full bg-amber-300/20 blur-md pointer-events-none" />
                <img
                  src="/assets/god_left.png"
                  alt={content.deities?.left || 'Maa Momai'}
                  className="relative w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain drop-shadow-[0_4px_12px_rgba(229,193,88,0.35)] mx-auto"
                  loading="eager"
                />
              </div>
              <p className="text-[8.5px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] text-[#E2C992] font-serif-luxury font-semibold uppercase leading-tight drop-shadow-sm">
                {content.deities?.left || '|| SHREE MOMAI MAA ||'}
              </p>
            </div>

            {/* Center Deity: Lord Ganesh (Elevated Slightly Upwards) */}
            <div className="flex flex-col items-center z-10 -translate-y-2 sm:-translate-y-4 md:-translate-y-5 w-32 sm:w-44 text-center transition-transform duration-300">
              <div className="relative mb-1">
                <div className="absolute inset-0 rounded-full bg-amber-300/30 blur-lg pointer-events-none" />
                <img
                  src="/assets/god_center.png"
                  alt={content.deities?.center || 'Lord Ganesh'}
                  className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain drop-shadow-[0_5px_18px_rgba(229,193,88,0.5)] mx-auto"
                  loading="eager"
                />
              </div>
              <p className="text-[10px] sm:text-[12px] tracking-[0.22em] sm:tracking-[0.26em] text-[#E5C158] font-serif-luxury font-bold uppercase leading-tight drop-shadow-[0_1px_8px_rgba(229,193,88,0.4)]">
                {content.deities?.center || '|| SHREE GANESHAY NAMAH ||'}
              </p>
            </div>

            {/* Right Deity: Maa Khodiyar (Stepped Further Down) */}
            <div className="flex flex-col items-center translate-y-7 sm:translate-y-10 md:translate-y-12 w-28 sm:w-36 text-center transition-transform duration-300">
              <div className="relative mb-1">
                <div className="absolute inset-0 rounded-full bg-amber-300/20 blur-md pointer-events-none" />
                <img
                  src="/assets/god_right.png"
                  alt={content.deities?.right || 'Maa Khodiyar'}
                  className="relative w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain drop-shadow-[0_4px_12px_rgba(229,193,88,0.35)] mx-auto"
                  loading="eager"
                />
              </div>
              <p className="text-[8.5px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] text-[#E2C992] font-serif-luxury font-semibold uppercase leading-tight drop-shadow-sm">
                {content.deities?.right || '|| SHREE KHODIYAR MAA ||'}
              </p>
            </div>
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-2 my-2 opacity-75">
            <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#E5C158]" />
            <span className="text-[#E5C158] text-[10px]">❖</span>
            <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#E5C158]" />
          </div>

          {/* With the Blessings of our Parents */}
          <p className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.24em] text-[#F3EBDD]/80 font-sans-refined font-medium">
            {content.invitation.blessing}
          </p>

          {/* Parents' Names (Two Columns with Fine Vertical Hairline Divider) */}
          <div className="grid grid-cols-2 gap-2 sm:gap-4 my-2.5 max-w-md mx-auto text-center relative py-1">
            {/* First Side's Parents (Bride on Bride-side URL, Groom on Groom-side URL) */}
            <div className="px-1 sm:px-2">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#FDF8EE] uppercase font-sans-refined">
                {firstPartner.father}
              </p>
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#FDF8EE] uppercase font-sans-refined">
                {firstPartner.mother}
              </p>
            </div>

            {/* Fine Center Hairline Divider */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-8 bg-gradient-to-b from-transparent via-[#E5C158]/70 to-transparent" />

            {/* Second Side's Parents */}
            <div className="px-1 sm:px-2">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#FDF8EE] uppercase font-sans-refined">
                {secondPartner.father}
              </p>
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#FDF8EE] uppercase font-sans-refined">
                {secondPartner.mother}
              </p>
            </div>
          </div>

          {/* Event Occasion Title */}
          <div className="my-3 sm:my-4">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#E5C158]/50" />
              <p className="text-[10.5px] sm:text-[11.5px] tracking-[0.32em] text-[#E2C992] uppercase font-sans-refined font-medium">
                {isGujarati ? 'લગ્ન આમંત્રણ' : 'THE WEDDING CELEBRATION'}
              </p>
              <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#E5C158]/50" />
            </div>
            <div className="flex justify-center mt-1">
              <AcrylicFlourishDivider className="w-24 sm:w-32 h-2.5 text-[#E5C158]/60" />
            </div>
          </div>

          {/* ========================================================= */}
          {/* COUPLE NAMES IN ROMANTIC CURSIVE SCRIPT CALLIGRAPHY      */}
          {/* ========================================================= */}
          <div className="my-2">
            {/* FIRST PARTNER NAME */}
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-script gold-calligraphy-gradient drop-shadow-[0_2px_16px_rgba(229,193,88,0.35)] font-normal leading-tight">
                {firstPartner.name}
              </h1>
              <p className="text-[10px] sm:text-[11px] font-serif-luxury italic text-[#E2C992]/80 mt-0.5">
                {firstPartner.relationLabel} {firstPartner.father} &amp; {firstPartner.mother}
              </p>
            </div>

            {/* Elegant Ampersand (&) */}
            <div className="flex items-center justify-center gap-3 my-1">
              <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#E5C158]/60" />
              <span className="font-script text-2xl sm:text-3xl text-[#E5C158] italic font-normal">
                {content.invitation.and || '&'}
              </span>
              <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#E5C158]/60" />
            </div>

            {/* SECOND PARTNER NAME */}
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-script gold-calligraphy-gradient drop-shadow-[0_2px_16px_rgba(229,193,88,0.35)] font-normal leading-tight">
                {secondPartner.name}
              </h1>
              <p className="text-[10px] sm:text-[11px] font-serif-luxury italic text-[#E2C992]/80 mt-0.5">
                {secondPartner.relationLabel} {secondPartner.father} &amp; {secondPartner.mother}
              </p>
            </div>
          </div>

          {/* Host Invitation Message */}
          <p className="text-[9.5px] sm:text-[10.5px] tracking-[0.2em] text-[#F3EBDD]/85 uppercase font-sans-refined leading-relaxed max-w-sm mx-auto my-4 sm:my-5">
            {content.invitation.invitationText}
          </p>

          {/* ========================================================= */}
          {/* 3-COLUMN MICRO-GRID (Date, Muhurat Time, Venue)          */}
          {/* ========================================================= */}
          <div className="grid grid-cols-3 gap-1 sm:gap-3 text-center border-t border-b border-[#E5C158]/35 py-3.5 my-3 bg-white/[0.02] rounded-xl backdrop-blur-sm">
            {/* Column 1: Date */}
            <div className="flex flex-col items-center justify-center px-1">
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E5C158] mb-1" />
              <span className="text-[8.5px] sm:text-[9.5px] tracking-[0.2em] uppercase font-sans-refined text-[#F3EBDD]/80 font-medium">
                {content.eventDetails.day}
              </span>
              <span className="text-xl sm:text-2xl font-royal font-bold text-[#FFFDF8] my-0.5">
                {content.eventDetails.date}
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-widest uppercase font-sans-refined text-[#F3EBDD]/70">
                {content.eventDetails.monthYear}
              </span>
            </div>

            {/* Column 2: Muhurat Time */}
            <div className="flex flex-col items-center justify-center border-l border-r border-[#E5C158]/30 px-1">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E5C158] mb-1" />
              <span className="text-[8.5px] sm:text-[9.5px] tracking-[0.2em] uppercase font-sans-refined text-[#F3EBDD]/80 font-medium">
                {content.eventDetails.muhurat}
              </span>
              <span className="text-sm sm:text-base font-royal font-bold text-[#FFFDF8] my-0.5">
                {content.eventDetails.time}
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-widest uppercase font-sans-refined text-[#F3EBDD]/70">
                {content.eventDetails.timeSuffix}
              </span>
            </div>

            {/* Column 3: Venue */}
            <div className="flex flex-col items-center justify-center px-1">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E5C158] mb-1" />
              <span className="text-[8.5px] sm:text-[9.5px] tracking-[0.2em] uppercase font-sans-refined text-[#F3EBDD]/80 font-medium">
                {isGujarati ? 'સ્થળ' : 'VENUE'}
              </span>
              <span className="text-[11px] sm:text-xs font-royal font-bold text-[#FFFDF8] my-0.5 leading-tight">
                {content.eventDetails.venue}
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-wider uppercase font-sans-refined text-[#F3EBDD]/70">
                {content.eventDetails.location}
              </span>
            </div>
          </div>

          {/* ========================================================= */}
          {/* FOOTER RECEPTION NOTICE & ORNAMENTAL FLOURISH             */}
          {/* ========================================================= */}
          <div className="text-center mt-3 sm:mt-4">
            <p className="text-[10px] sm:text-[11px] tracking-[0.26em] text-[#E5C158] uppercase font-sans-refined font-semibold drop-shadow-sm">
              {content.invitation.reception}
            </p>
            <div className="flex justify-center mt-1 opacity-80">
              <AcrylicFlourishDivider className="w-24 sm:w-32 h-2.5 text-[#E5C158]" />
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  )
}
export default HeroInvitation
