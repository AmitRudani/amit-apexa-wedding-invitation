import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Heart, Quote } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { BotanicalCorner, LotusFlourish, OrnateDivider } from './BotanicalOrnaments'

/**
 * Custom Ornate Peacock Feather SVG Icon (મોરપિચ્છ)
 */
const PeacockFeatherIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20 38 C20 28, 22 18, 28 8 C25 15, 23 24, 20 38 Z" fill="currentColor" />
    <ellipse cx="27" cy="12" rx="7" ry="5" transform="rotate(-30 27 12)" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="27" cy="12" r="3" fill="#8C6D3F" stroke="#F4E2BB" strokeWidth="0.8" />
    <circle cx="27" cy="12" r="1.3" fill="#1F0306" />
    <path d="M22 17 C18 19, 14 24, 12 30" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeDasharray="1.5 2" />
    <path d="M24 23 C20 27, 18 31, 16 35" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeDasharray="1.5 2" />
  </svg>
)

/**
 * Custom Ornate Blooming Lotus SVG Icon (કમળ)
 */
const LotusBlossomIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20 8 C17 16, 17 25, 20 30 C23 25, 23 16, 20 8 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.2" />
    <path d="M20 30 C14 27, 8 20, 11 13 C14 16, 17 23, 20 30 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.1" />
    <path d="M20 30 C26 27, 32 20, 29 13 C26 16, 23 23, 20 30 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="20" cy="22" r="2" fill="#FAF5EE" />
    <path d="M12 32 C16 30, 24 30, 28 32" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
)

/**
 * 3D Sculpted Royal Wax Seal with Suspended Silk Ribbon Tails
 */
const RoyalWaxSeal = ({ type = 'tahuko' }) => {
  const isTahuko = type === 'tahuko'
  return (
    <div className="relative flex flex-col items-center justify-center -mt-9 sm:-mt-11 mb-3 z-30 pointer-events-none select-none">
      {/* 3D Wax Seal Body */}
      <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.7),inset_0_2px_4px_rgba(255,255,255,0.4)] ${
        isTahuko
          ? 'bg-gradient-to-br from-[#8C1B24] via-[#5C0D13] to-[#2C0F12] border-2 border-[#D8C4AC]/80'
          : 'bg-gradient-to-br from-[#8C1B24] via-[#63131A] to-[#2C0F12] border-2 border-[#E8C5B0]/80'
      }`}>
        {/* Inner Stamped Gold Beaded Ring */}
        <div className="w-full h-full rounded-full border border-dashed border-[#F4E2BB]/70 flex flex-col items-center justify-center bg-gradient-to-br from-[#4D0E13] to-[#200407] shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)] text-[#F4E2BB]">
          {isTahuko ? (
            <PeacockFeatherIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#F4E2BB] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]" />
          ) : (
            <LotusBlossomIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#F4E2BB] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]" />
          )}
          <span className="text-[7.5px] sm:text-[8.5px] font-royal tracking-[0.2em] uppercase font-bold text-[#F4E2BB] -mt-0.5">
            {isTahuko ? '✦ ટહુકો ✦' : '✦ સ્નેહ ✦'}
          </span>
        </div>
      </div>

      {/* Draping Silk Ribbon Tails below seal */}
      <div className="flex gap-1.5 -mt-2 pointer-events-none">
        <div className={`w-3.5 h-6 sm:h-7 rounded-b-sm shadow-md transform -rotate-12 ${
          isTahuko ? 'bg-gradient-to-b from-[#6B1E23] to-[#2C0F12]' : 'bg-gradient-to-b from-[#6B1E23] to-[#2C0F12]'
        } border-b border-[#D8C4AC]/40`} />
        <div className={`w-3.5 h-6 sm:h-7 rounded-b-sm shadow-md transform rotate-12 ${
          isTahuko ? 'bg-gradient-to-b from-[#6B1E23] to-[#2C0F12]' : 'bg-gradient-to-b from-[#6B1E23] to-[#2C0F12]'
        } border-b border-[#D8C4AC]/40`} />
      </div>
    </div>
  )
}

/**
 * Crimson Velvet Luxury Nameplate (ક્રિમસન વેલ્વેટ નેમપ્લેટ)
 * Matches the user reference image (#2C0F12 to #6B1E23 with frosted glass rim & soft floating shadow)
 */
const CrimsonVelvetNameplate = ({
  name,
  role,
  iconType = 'gold',
  isSpecial = false,
  direction = 'ltr'
}) => {
  const gradientClass = direction === 'rtl'
    ? 'bg-gradient-to-r from-[#6B1E23] via-[#4A141A] to-[#2C0F12]'
    : 'bg-gradient-to-r from-[#2C0F12] via-[#4A141A] to-[#6B1E23]'

  return (
    <motion.div
      whileHover={{ y: -2.5, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`group relative rounded-full px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-3 border border-white/[0.22] hover:border-white/45 shadow-[0_12px_28px_-6px_rgba(0,0,0,0.85),0_4px_12px_rgba(44,15,18,0.5),inset_0_1px_1px_rgba(255,255,255,0.25),inset_0_-1px_2px_rgba(0,0,0,0.5)] hover:shadow-[0_16px_36px_rgba(107,30,35,0.55),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-all duration-300 cursor-default select-none overflow-hidden raised-nameplate ${gradientClass} ${
        isSpecial ? 'ring-1 ring-[#D8C4AC]/60' : ''
      }`}
    >
      {/* Subtle Specular Sheen Sweep on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

      {/* Left: Emblem Disc */}
      <div className="flex items-center gap-2.5 min-w-0 z-10">
        <div className={`shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full p-0.5 shadow-md flex items-center justify-center ${
          iconType === 'gold'
            ? 'bg-gradient-to-tr from-[#9C7A4A] via-[#F4E2BB] to-[#D8C4AC]'
            : 'bg-gradient-to-tr from-[#A6686F] via-[#F5D8DB] to-[#D8C4AC]'
        }`}>
          <div className="w-full h-full rounded-full bg-[#200407] border border-white/20 flex items-center justify-center">
            {isSpecial ? (
              <Sparkles className="w-3.5 h-3.5 text-[#F4E2BB] animate-pulse" />
            ) : iconType === 'gold' ? (
              <span className="text-[10px] sm:text-xs font-bold text-[#F4E2BB]">✦</span>
            ) : (
              <Heart className="w-3 h-3 text-[#E8B8BE] fill-current" />
            )}
          </div>
        </div>

        {/* Center: Name in Crisp Luminous White Typography */}
        <div className="flex flex-col text-left min-w-0">
          <span className="text-base sm:text-lg font-gujarati font-bold leading-tight tracking-wide text-[#FFFFFF] group-hover:text-[#F4E2BB] transition-colors drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] truncate">
            {name}
          </span>
          <span className="text-[8.5px] sm:text-[9.5px] font-sans-refined uppercase tracking-[0.2em] text-[#D8C4AC]/80 leading-none mt-0.5">
            {role}
          </span>
        </div>
      </div>

      {/* Right: Gilded Star Accent */}
      <div className="shrink-0 w-2 h-2 rounded-full bg-[#F4E2BB]/50 group-hover:bg-[#F4E2BB] group-hover:scale-125 transition-all shadow-[0_0_6px_rgba(244,226,187,0.4)] z-10" />
    </motion.div>
  )
}

/**
 * WeddingNotes Component (:: ટહુકો :: અને :: નમ્ર નિવેદન ::)
 *
 * An ultra-luxury royal diptych suite in Crimson Velvet:
 * - Left Wing: 🦚 :: ટહુકો :: (Crimson Velvet folio with peacock feather wax seal, couplet, and brothers' velvet stadium nameplates)
 * - Right Wing: 🌸 :: નમ્ર નિવેદન :: (Crimson Velvet folio with blooming lotus wax seal, couplet, and sisters' velvet stadium nameplates)
 * - Bottom Banner: Regal Ponkiya family velvet arrival ribbon
 */
export const WeddingNotes = () => {
  const { content, isGujarati } = useLanguage()
  const [activeTab, setActiveTab] = useState('all') // 'all', 'tahuko', 'nivedan'

  const notes = content.weddingNotes || {}
  const tahuko = notes.tahuko || {}
  const namraNivedan = notes.namraNivedan || {}

  const tahukoBoys = tahuko.members || [
    'ઝલક', 'કેવલ', 'યુગ', 'ધ્યેય', 'ધ્યાન', 'કુંજ', 'ધર્મ', 'છીત'
  ]

  const nivedanSisters = namraNivedan.members || [
    'આરતી', 'સારથી', 'ક્રિષ્ના', 'નંદની', 'અવંતી', 'કાલિન્દી', 'ખુશી'
  ]

  return (
    <section
      id="tahuko"
      className="py-16 sm:py-24 md:py-28 px-3 sm:px-6 relative select-none overflow-hidden"
      aria-label="Tahuko & Namra Nivedan Royal Folio"
    >
      {/* Background Soft Radiance & Golden Starlight Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-[radial-gradient(ellipse_at_center,rgba(77,14,19,0.35)_0%,rgba(44,7,14,0.15)_50%,transparent_75%)] blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-[radial-gradient(circle,rgba(216,196,172,0.08)_0%,transparent_70%)] blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-72 h-72 bg-[radial-gradient(circle,rgba(200,164,159,0.08)_0%,transparent_70%)] blur-2xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ================= 1. SECTION HEADER ================= */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-3"
          >
            <LotusFlourish className="w-10 h-6 sm:w-12 sm:h-7 text-[#C8A49F]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3B0A0E]/80 border border-[#D8C4AC]/40 backdrop-blur-md mb-3 shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F4E2BB]" />
            <span className="text-[10px] sm:text-xs font-serif-luxury tracking-[0.26em] text-[#D8C4AC] uppercase font-medium">
              {notes.sectionBadge || (isGujarati ? '— ✦ મધુર ટહુકો અને સ્નેહ નિવેદન ✦ —' : '— ✦ SACRED INVOCATIONS & LOVING APPEAL ✦ —')}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className={`text-2xl sm:text-4xl md:text-5xl font-royal tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F4E2BB] to-[#D8C4AC] mb-3 ${
              isGujarati ? 'font-gujarati font-bold leading-normal' : ''
            }`}
          >
            {notes.sectionTitle || (isGujarati ? 'ટહુકો અને નમ્ર નિવેદન' : 'Tahuko & Namra Nivedan')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-[#D8C4AC]/85 font-serif-luxury max-w-2xl mx-auto italic leading-relaxed px-4"
          >
            {notes.sectionSubtitle || (isGujarati
              ? 'નાના વ્હાલા ભાઈઓનો મધુર સાદ અને લાડકી બહેનોનું હૃદયપૂર્વકનું સ્નેહ નિમંત્રણ'
              : 'Sweet poetic verses from our younger brothers and a heartfelt appeal from our loving sisters')}
          </motion.p>

          <div className="flex justify-center mt-4">
            <OrnateDivider className="max-w-xs scale-90 sm:scale-100" />
          </div>

          {/* Mobile Tab Switcher */}
          <div className="flex lg:hidden justify-center gap-2 mt-6">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-serif-luxury tracking-wide transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F] text-[#1F0306] font-bold shadow-md'
                  : 'bg-[#2A0609] border border-[#D8C4AC]/30 text-[#D8C4AC]'
              }`}
            >
              {isGujarati ? '✦ બંને પત્રિકા ✦' : '✦ Both Cards ✦'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tahuko')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-serif-luxury tracking-wide transition-all cursor-pointer ${
                activeTab === 'tahuko'
                  ? 'bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F] text-[#1F0306] font-bold shadow-md'
                  : 'bg-[#2A0609] border border-[#D8C4AC]/30 text-[#D8C4AC]'
              }`}
            >
              🦚 :: ટહુકો ::
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('nivedan')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-serif-luxury tracking-wide transition-all cursor-pointer ${
                activeTab === 'nivedan'
                  ? 'bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F] text-[#1F0306] font-bold shadow-md'
                  : 'bg-[#2A0609] border border-[#D8C4AC]/30 text-[#D8C4AC]'
              }`}
            >
              🌸 :: નમ્ર નિવેદન ::
            </button>
          </div>
        </div>

        {/* ================= 2. THE GRAND BESPOKE ROYAL DIPTYCH SUITE ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 xl:gap-12 relative z-10 pt-4">

          {/* ================= CARD 1: :: ટહુકો :: (TAHUKO CRIMSON VELVET CARD) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`${activeTab === 'nivedan' ? 'hidden lg:block' : 'block'} relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-[#2A0609] via-[#1E0305] to-[#2A0609] border-2 border-[#D8C4AC]/55 p-5 sm:p-8 md:p-10 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.92),0_0_30px_rgba(77,14,19,0.35)] backdrop-blur-xl text-[#EEE4DA] flex flex-col justify-between select-none overflow-visible`}
          >
            {/* Top 3D Sculpted Peacock Feather Wax Seal */}
            <RoyalWaxSeal type="tahuko" />

            {/* Inset Gold Hairline Border Frame */}
            <div className="absolute inset-2 sm:inset-3 rounded-[22px] sm:rounded-[30px] border border-[#D8C4AC]/25 pointer-events-none" />
            <div className="absolute inset-3.5 sm:inset-5 rounded-[18px] sm:rounded-[24px] border border-dashed border-[#D8C4AC]/15 pointer-events-none" />

            {/* Corner Botanical Flourishes */}
            <div className="absolute top-4 left-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/35 pointer-events-none">
              <BotanicalCorner position="top-left" className="w-full h-full" />
            </div>
            <div className="absolute top-4 right-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/35 pointer-events-none">
              <BotanicalCorner position="top-right" className="w-full h-full" />
            </div>
            <div className="absolute bottom-4 left-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/35 pointer-events-none">
              <BotanicalCorner position="bottom-left" className="w-full h-full" />
            </div>
            <div className="absolute bottom-4 right-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/35 pointer-events-none">
              <BotanicalCorner position="bottom-right" className="w-full h-full" />
            </div>

            {/* Card Content Stage */}
            <div className="relative z-10 flex flex-col">
              
              {/* Top Sacred Shloka & Eyebrow */}
              <div className="text-center pt-1 mb-2">
                <span className="text-[10px] sm:text-xs font-royal tracking-[0.28em] text-[#D8C4AC] uppercase font-semibold drop-shadow-sm">
                  ॥ ૐ શ્રી ગણેશાય નમઃ ॥
                </span>
                
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-royal text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F4E2BB] to-[#D8C4AC] font-bold tracking-wide font-gujarati mt-1 mb-1 drop-shadow-sm">
                  {isGujarati ? ':: ટહુકો ::' : ':: Tahuko ::'}
                </h3>

                <p className="text-xs sm:text-sm text-[#D8C4AC]/80 font-serif-luxury italic">
                  {tahuko.subtitle || (isGujarati ? 'નાના ભૂલકાઓ અને સ્નેહી ભાઈઓનો વહાલભર્યો સાદ' : 'Playful Call from the Younger Brothers & Little Ones')}
                </p>
              </div>

              {/* Opulent Letterpress Inset Couplet Box */}
              <div className="relative rounded-2xl bg-gradient-to-b from-[#360A0E]/90 to-[#220407]/90 border border-[#D8C4AC]/40 p-4 sm:p-6 text-center my-3.5 shadow-[inset_0_2px_12px_rgba(0,0,0,0.65)] overflow-hidden">
                {/* Watermark Quote Icon */}
                <Quote className="absolute top-2 left-2.5 w-6 h-6 sm:w-8 sm:h-8 text-[#D8C4AC]/10 -scale-x-100 pointer-events-none" />
                <Quote className="absolute bottom-2 right-2.5 w-6 h-6 sm:w-8 sm:h-8 text-[#D8C4AC]/10 pointer-events-none" />

                <div className="relative z-10 space-y-1">
                  <p className="text-base sm:text-lg md:text-xl font-gujarati font-bold text-[#F4E2BB] leading-relaxed tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    “પંડીતે કાઢ્યા મુહૂર્ત, આપ કાઢજો ટાઇમ,
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-gujarati font-bold text-[#FFFFFF] leading-relaxed tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    આવજો મારા ભાઈના લગ્નમાં, બની ઠનીને ફાઇન...”
                  </p>
                </div>

                {/* Delicate Divider & English Verse */}
                <div className="flex items-center justify-center gap-2 my-2.5 opacity-60">
                  <div className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#D8C4AC]" />
                  <LotusFlourish className="w-4 h-3.5 text-[#D8C4AC]" />
                  <div className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#D8C4AC]" />
                </div>

                <p className="text-[11px] sm:text-xs text-[#D8C4AC]/85 font-serif-luxury italic leading-relaxed max-w-sm mx-auto">
                  “The priest has set the auspicious hour, please take out your time,<br />
                  Come to my brother's wedding, all dressed up and looking fine!”
                </p>
              </div>

              {/* Younger Brothers Section Title */}
              <div className="flex items-center justify-center gap-2 my-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D8C4AC]/30" />
                <span className="text-[10px] sm:text-xs font-serif-luxury uppercase tracking-[0.24em] text-[#D8C4AC] font-semibold px-2">
                  {isGujarati ? '— સ્નેહી નાના ભાઈઓ —' : '— Younger Brothers & Little Ones —'}
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D8C4AC]/30" />
              </div>

              {/* 8 Crimson Velvet Nameplates (Alternating Direction matching Reference Image) */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 my-1">
                {tahukoBoys.map((boy, i) => (
                  <CrimsonVelvetNameplate
                    key={i}
                    name={boy}
                    role={isGujarati ? 'સ્નેહી ભાઈ' : 'Loving Brother'}
                    iconType="gold"
                    isSpecial={false}
                    direction={i % 2 === 0 ? 'ltr' : 'rtl'}
                  />
                ))}
              </div>

            </div>

            {/* Card Bottom Grace Footer */}
            <div className="mt-5 pt-3 border-t border-[#D8C4AC]/20 text-center relative z-10">
              <span className="text-xs sm:text-[13px] font-serif-luxury italic text-[#D8C4AC]/80">
                {isGujarati ? '— પ્રેમપૂર્વક આપના સ્નેહાળ પગરવની રાહમાં... —' : '— Eagerly awaiting your joyful footsteps... —'}
              </span>
            </div>
          </motion.div>

          {/* ================= CARD 2: :: નમ્ર નિવેદન :: (NAMRA NIVEDAN CRIMSON VELVET CARD) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className={`${activeTab === 'tahuko' ? 'hidden lg:block' : 'block'} relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-[#2A0609] via-[#1E0305] to-[#2A0609] border-2 border-[#D8C4AC]/55 p-5 sm:p-8 md:p-10 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.92),0_0_30px_rgba(77,14,19,0.35)] backdrop-blur-xl text-[#EEE4DA] flex flex-col justify-between select-none overflow-visible`}
          >
            {/* Top 3D Sculpted Blooming Lotus Wax Seal */}
            <RoyalWaxSeal type="nivedan" />

            {/* Inset Gold Hairline Border Frame */}
            <div className="absolute inset-2 sm:inset-3 rounded-[22px] sm:rounded-[30px] border border-[#D8C4AC]/25 pointer-events-none" />
            <div className="absolute inset-3.5 sm:inset-5 rounded-[18px] sm:rounded-[24px] border border-dashed border-[#D8C4AC]/15 pointer-events-none" />

            {/* Corner Botanical Flourishes */}
            <div className="absolute top-4 left-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/35 pointer-events-none">
              <BotanicalCorner position="top-left" className="w-full h-full" />
            </div>
            <div className="absolute top-4 right-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/35 pointer-events-none">
              <BotanicalCorner position="top-right" className="w-full h-full" />
            </div>
            <div className="absolute bottom-4 left-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/35 pointer-events-none">
              <BotanicalCorner position="bottom-left" className="w-full h-full" />
            </div>
            <div className="absolute bottom-4 right-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/35 pointer-events-none">
              <BotanicalCorner position="bottom-right" className="w-full h-full" />
            </div>

            {/* Card Content Stage */}
            <div className="relative z-10 flex flex-col">
              
              {/* Top Sacred Shloka & Eyebrow */}
              <div className="text-center pt-1 mb-2">
                <span className="text-[10px] sm:text-xs font-royal tracking-[0.28em] text-[#D8C4AC] uppercase font-semibold drop-shadow-sm">
                  ॥ ૐ શ્રી કુળદેવતાયૈ નમઃ ॥
                </span>
                
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-royal text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F4E2BB] to-[#D8C4AC] font-bold tracking-wide font-gujarati mt-1 mb-1 drop-shadow-sm">
                  {isGujarati ? ':: નમ્ર નિવેદન ::' : ':: Namra Nivedan ::'}
                </h3>

                <p className="text-xs sm:text-sm text-[#D8C4AC]/80 font-serif-luxury italic">
                  {namraNivedan.subtitle || (isGujarati ? 'લાડકી બહેનો અને દીકરીઓનું હૃદયપૂર્વકનું નિમંત્રણ' : 'Warm & Loving Invitation from the Sisters')}
                </p>
              </div>

              {/* Opulent Letterpress Inset Couplet Box */}
              <div className="relative rounded-2xl bg-gradient-to-b from-[#360A0E]/90 to-[#220407]/90 border border-[#D8C4AC]/40 p-4 sm:p-6 text-center my-3.5 shadow-[inset_0_2px_12px_rgba(0,0,0,0.65)] overflow-hidden">
                {/* Watermark Quote Icon */}
                <Quote className="absolute top-2 left-2.5 w-6 h-6 sm:w-8 sm:h-8 text-[#D8C4AC]/10 -scale-x-100 pointer-events-none" />
                <Quote className="absolute bottom-2 right-2.5 w-6 h-6 sm:w-8 sm:h-8 text-[#D8C4AC]/10 pointer-events-none" />

                <div className="relative z-10 space-y-1">
                  <p className="text-base sm:text-lg md:text-xl font-gujarati font-bold text-[#F4E2BB] leading-relaxed tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    “પ્રેમ થી લખી આ પત્રિકા સ્નેહથી સ્વીકારજો,
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-gujarati font-bold text-[#FFFFFF] leading-relaxed tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    મંગલ પ્રસંગ છે અમ ગૃહે પ્રેમથી પધારજો...”
                  </p>
                </div>

                {/* Delicate Divider & English Verse */}
                <div className="flex items-center justify-center gap-2 my-2.5 opacity-60">
                  <div className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#D8C4AC]" />
                  <LotusFlourish className="w-4 h-3.5 text-[#D8C4AC]" />
                  <div className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#D8C4AC]" />
                </div>

                <p className="text-[11px] sm:text-xs text-[#D8C4AC]/85 font-serif-luxury italic leading-relaxed max-w-sm mx-auto">
                  “Penned with deep affection, please accept this invitation with grace,<br />
                  An auspicious dawn graces our home, come bless us in this sacred space...”
                </p>
              </div>

              {/* Affectionate Sisters Section Title */}
              <div className="flex items-center justify-center gap-2 my-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D8C4AC]/30" />
                <span className="text-[10px] sm:text-xs font-serif-luxury uppercase tracking-[0.24em] text-[#D8C4AC] font-semibold px-2">
                  {isGujarati ? '— સ્નેહાળ લાડકી બહેનો —' : '— Affectionate Loving Sisters —'}
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D8C4AC]/30" />
              </div>

              {/* 7 Crimson Velvet Sister Nameplates + 1 Grand Imperial Family Crest Plaque */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 my-1">
                {nivedanSisters.map((sister, i) => (
                  <CrimsonVelvetNameplate
                    key={i}
                    name={sister}
                    role={isGujarati ? 'લાડકી બહેન' : 'Loving Sister'}
                    iconType="rose"
                    isSpecial={false}
                    direction={i % 2 === 0 ? 'ltr' : 'rtl'}
                  />
                ))}

                {/* 8th Slot: Imperial Family Crest Plaque */}
                <CrimsonVelvetNameplate
                  name={isGujarati ? 'સમગ્ર પરિવાર' : 'Whole Family'}
                  role={isGujarati ? 'શુભકામનાઓ' : 'With Blessings'}
                  iconType="gold"
                  isSpecial={true}
                  direction="ltr"
                />
              </div>

            </div>

            {/* Card Bottom Grace Footer */}
            <div className="mt-5 pt-3 border-t border-[#D8C4AC]/20 text-center relative z-10">
              <span className="text-xs sm:text-[13px] font-serif-luxury italic text-[#D8C4AC]/80">
                {isGujarati ? '— સ્નેહ અને આદરપૂર્વક સાદર આમંત્રણ... —' : '— Cherishing your presence and eternal blessings... —'}
              </span>
            </div>
          </motion.div>

        </div>

        {/* ================= 3. GRAND ROYAL VELVET RIBBON BANNER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-12 sm:mt-16 flex items-center justify-center relative z-10"
        >
          <div className="relative inline-flex items-center gap-3 sm:gap-4 px-6 sm:px-10 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#2C0F12] via-[#6B1E23] to-[#2C0F12] border-2 border-white/25 shadow-[0_10px_30px_rgba(0,0,0,0.85),inset_0_1px_2px_rgba(255,255,255,0.25)]">
            <span className="text-sm sm:text-base text-[#F4E2BB] animate-spin-slow">✦</span>
            <p className="text-xs sm:text-sm md:text-base font-gujarati font-semibold text-[#F4E2BB] tracking-wide text-center">
              {isGujarati
                ? 'આપ સૌ સ્નેહીજનોના પાવન આગમનની રાહ જોતો અમારો સમગ્ર પોંકિયા પરિવાર'
                : 'The Ponkiya family warmly awaits your auspicious arrival'}
            </p>
            <span className="text-sm sm:text-base text-[#F4E2BB] animate-spin-slow">✦</span>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
