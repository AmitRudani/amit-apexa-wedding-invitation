import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { KapText } from './KapText'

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
      className="relative min-h-[100svh] sm:min-h-screen pt-24 sm:pt-32 pb-24 px-3 sm:px-6 flex items-center justify-center overflow-x-clip overflow-y-visible"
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

        {/* Soft Ambient Lucite Backlight Reflections (desktop only to avoid mobile blur lag) */}
        <div className="hidden sm:block absolute -top-24 -left-24 w-80 h-80 bg-white/[0.06] rounded-full blur-3xl pointer-events-none" />
        <div className="hidden sm:block absolute -bottom-24 -right-24 w-80 h-80 bg-amber-200/[0.05] rounded-full blur-3xl pointer-events-none" />

        {/* ========================================================= */}
        {/* CORNER FLORAL BOUQUETS (Moved Farther Out Towards Corners) */}
        {/* ========================================================= */}

        {/* Top-Left Corner Bouquet: Deep Velvet Burgundy Rose + Blush Rose + Gold Leaves */}
        <div className="absolute -top-16 -left-9 sm:-top-24 sm:-left-24 md:-top-28 md:-left-28 lg:-top-32 lg:-left-32 w-28 xs:w-32 sm:w-64 md:w-76 pointer-events-none z-20 sm:z-30 select-none">
          <img
            src="/assets/acrylic_floral_tl.png"
            alt="Velvet Burgundy & Blush Rose Floral Arrangement"
            className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Bottom-Right Corner Bouquet: Burgundy & Blush Roses + Cascading Gold Foliage */}
        <div className="absolute -bottom-16 -right-9 sm:-bottom-28 sm:-right-24 md:-bottom-32 md:-right-28 lg:-bottom-36 lg:-right-32 w-32 xs:w-36 sm:w-72 md:w-84 pointer-events-none z-20 sm:z-30 select-none">
          <img
            src="/assets/acrylic_floral_br.png"
            alt="Burgundy Rose & Trailing Gold Foliage Bouquet"
            className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* ========================================================= */}
        {/* INNER GOLD HAIRLINE INLAY BORDER                          */}
        {/* ========================================================= */}
        <div className="absolute inset-5 sm:inset-7 md:inset-8 rounded-[24px] sm:rounded-[32px] border border-[#E5C158]/45 pointer-events-none" />

        {/* ========================================================= */}
        {/* CARD STATIONERY CONTENT                                    */}
        {/* ========================================================= */}
        <div className="relative z-30 pt-7 pb-8 sm:pt-6 sm:pb-2 px-3 sm:px-6 md:px-8">
          
          {/* ========================================================= */}
          {/* SACRED TRIAD OF THREE DEITIES WITH NAMES                  */}
          {/* Groom side: 3 Deity PNGs + Names + Parbat Bapa            */}
          {/* Bride side: Names only (no PNGs, no Parbat Bapa)          */}
          {/* ========================================================= */}
          {isBrideSide ? (
            <div className="flex items-start justify-center gap-1.5 sm:gap-6 md:gap-8 -mx-2 sm:mx-0 mb-6 sm:mb-8 pt-2 sm:pt-3">
              {/* Left Deity Name: Hinglaj Mataji */}
              <div className="flex flex-col items-center translate-y-4 sm:translate-y-5 flex-1 min-w-0 sm:flex-none sm:w-44 text-center">
                <p className="text-[8px] xs:text-[9px] sm:text-[11px] tracking-[0.02em] sm:tracking-[0.2em] whitespace-nowrap text-[#E2C992] font-serif-luxury font-semibold uppercase leading-tight drop-shadow-sm">
                  {content.deities?.left || (isGujarati ? '|| હિંગળાજ માતાજી ||' : '|| HINGLAJ MATAJI ||')}
                </p>
              </div>

              {/* Center Deity Name: Shree Ganeshay Namah (No Parbat Bapa on Bride Side) */}
              <div className="flex flex-col items-center z-10 -translate-y-1 sm:-translate-y-1.5 flex-[1.1] min-w-0 sm:flex-none sm:w-48 text-center">
                <p className="text-[8.5px] xs:text-[9.5px] sm:text-[12.5px] tracking-[0.03em] sm:tracking-[0.26em] whitespace-nowrap text-[#E5C158] font-serif-luxury font-bold uppercase leading-tight drop-shadow-[0_1px_8px_rgba(229,193,88,0.4)]">
                  {content.deities?.center || (isGujarati ? '|| શ્રી ગણેશાય નમઃ ||' : '|| SHREE GANESHAY NAMAH ||')}
                </p>
              </div>

              {/* Right Deity Name: Khodiyar Mataji */}
              <div className="flex flex-col items-center translate-y-4 sm:translate-y-5 flex-1 min-w-0 sm:flex-none sm:w-44 text-center">
                <p className="text-[8px] xs:text-[9px] sm:text-[11px] tracking-[0.02em] sm:tracking-[0.2em] whitespace-nowrap text-[#E2C992] font-serif-luxury font-semibold uppercase leading-tight drop-shadow-sm">
                  {content.deities?.right || (isGujarati ? '|| ખોડિયાર માતાજી ||' : '|| KHODIYAR MATAJI ||')}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-start justify-center gap-1 sm:gap-6 md:gap-8 -mx-2 sm:mx-0 mb-6 sm:mb-8 pt-1 sm:pt-2">
              {/* Left Deity: Maa Momai (Stepped Further Down) */}
              <div className="flex flex-col items-center translate-y-7 sm:translate-y-10 md:translate-y-12 flex-1 min-w-0 sm:flex-none sm:w-36 text-center transition-transform duration-300">
                <div className="relative mb-1">
                  <div className="absolute inset-0 rounded-full bg-amber-300/20 blur-md pointer-events-none" />
                  <img
                    src="/assets/god_left.png"
                    alt={content.deities?.left || 'Maa Momai'}
                    className="relative w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain drop-shadow-[0_4px_12px_rgba(229,193,88,0.35)] mx-auto"
                    loading="eager"
                  />
                </div>
                <p className="text-[7px] xs:text-[8px] sm:text-[10px] tracking-[0.02em] sm:tracking-[0.2em] whitespace-nowrap text-[#E2C992] font-serif-luxury font-semibold uppercase leading-tight drop-shadow-sm">
                  {content.deities?.left || '|| SHREE MOMAI MAA ||'}
                </p>
              </div>

              {/* Center Deity: Lord Ganesh (Elevated Slightly Upwards) */}
              <div className="flex flex-col items-center z-10 -translate-y-2 sm:-translate-y-4 md:-translate-y-5 flex-[1.15] min-w-0 sm:flex-none sm:w-44 text-center transition-transform duration-300">
                <div className="relative mb-1">
                  <div className="absolute inset-0 rounded-full bg-amber-300/30 blur-lg pointer-events-none" />
                  <img
                    src="/assets/Ganpati.png"
                    alt={content.deities?.center || 'Lord Ganesh'}
                    className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain drop-shadow-[0_5px_18px_rgba(229,193,88,0.5)] mx-auto"
                    loading="eager"
                  />
                </div>
                <p className="text-[7.5px] xs:text-[8.5px] sm:text-[12px] tracking-[0.03em] sm:tracking-[0.26em] whitespace-nowrap text-[#E5C158] font-serif-luxury font-bold uppercase leading-tight drop-shadow-[0_1px_8px_rgba(229,193,88,0.4)]">
                  {content.deities?.center || '|| SHREE GANESHAY NAMAH ||'}
                </p>
                {content.deities?.centerSub && (
                  <p className="mt-5 sm:mt-7 md:mt-8 text-[7.5px] xs:text-[8.5px] sm:text-[11px] tracking-[0.04em] sm:tracking-[0.22em] whitespace-nowrap text-[#E2C992] font-serif-luxury font-semibold leading-tight drop-shadow-[0_1px_6px_rgba(229,193,88,0.3)]">
                    {content.deities.centerSub}
                  </p>
                )}
              </div>

              {/* Right Deity: Maa Khodiyar (Stepped Further Down) */}
              <div className="flex flex-col items-center translate-y-7 sm:translate-y-10 md:translate-y-12 flex-1 min-w-0 sm:flex-none sm:w-36 text-center transition-transform duration-300">
                <div className="relative mb-1">
                  <div className="absolute inset-0 rounded-full bg-amber-300/20 blur-md pointer-events-none" />
                  <img
                    src="/assets/god_right.png"
                    alt={content.deities?.right || 'Maa Khodiyar'}
                    className="relative w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain drop-shadow-[0_4px_12px_rgba(229,193,88,0.35)] mx-auto"
                    loading="eager"
                  />
                </div>
                <p className="text-[7px] xs:text-[8px] sm:text-[10px] tracking-[0.02em] sm:tracking-[0.2em] whitespace-nowrap text-[#E2C992] font-serif-luxury font-semibold uppercase leading-tight drop-shadow-sm">
                  {content.deities?.right || '|| SHREE KHODIYAR MAA ||'}
                </p>
              </div>
            </div>
          )}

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

          {/* Parents' Names (Mobile: clean vertical stack; Desktop: Two Columns with Vertical Hairline) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 my-2.5 max-w-md mx-auto text-center relative py-1">
            {/* First Side's Parents (Bride on Bride-side URL, Groom on Groom-side URL) */}
            <div className="px-1 sm:px-2 flex flex-col justify-center space-y-0.5">
              <p className="text-[10px] xs:text-[10.5px] sm:text-[11px] font-semibold tracking-wider text-[#FDF8EE] uppercase font-sans-refined leading-snug">
                {firstPartner.father}
              </p>
              <p className="text-[10px] xs:text-[10.5px] sm:text-[11px] font-semibold tracking-wider text-[#FDF8EE] uppercase font-sans-refined leading-snug">
                {firstPartner.mother}
              </p>
            </div>

            {/* Mobile Horizontal Hairline Divider */}
            <div className="sm:hidden mx-auto w-24 h-px bg-gradient-to-r from-transparent via-[#E5C158]/60 to-transparent" />

            {/* Desktop Vertical Center Hairline Divider */}
            <div className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-8 bg-gradient-to-b from-transparent via-[#E5C158]/70 to-transparent" />

            {/* Second Side's Parents */}
            <div className="px-1 sm:px-2 flex flex-col justify-center space-y-0.5">
              <p className="text-[10px] xs:text-[10.5px] sm:text-[11px] font-semibold tracking-wider text-[#FDF8EE] uppercase font-sans-refined leading-snug">
                {secondPartner.father}
              </p>
              <p className="text-[10px] xs:text-[10.5px] sm:text-[11px] font-semibold tracking-wider text-[#FDF8EE] uppercase font-sans-refined leading-snug">
                {secondPartner.mother}
              </p>
            </div>
          </div>

          {/* Event Occasion Title */}
          <div className="my-3 sm:my-4">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#E5C158]/50" />
              <p className="text-[10.5px] sm:text-[11.5px] tracking-[0.32em] text-[#E2C992] uppercase font-sans-refined font-medium">
                <KapText text={isGujarati ? 'લગ્ન આમંત્રણ' : 'THE WEDDING CELEBRATION'} />
              </p>
              <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#E5C158]/50" />
            </div>
          </div>

          {/* ========================================================= */}
          {/* COUPLE NAMES IN ROMANTIC CURSIVE SCRIPT CALLIGRAPHY      */}
          {/* ========================================================= */}
          <div className="my-2">
            {/* FIRST PARTNER NAME */}
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-script gold-calligraphy-gradient drop-shadow-[0_2px_16px_rgba(229,193,88,0.35)] font-normal leading-tight">
                <KapText text={firstPartner.name} />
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
                <KapText text={secondPartner.name} />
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

        </div>
      </motion.div>
    </section>
  )
}
export default HeroInvitation
