import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { BotanicalCorner, LotusFlourish, OrnateDivider } from './BotanicalOrnaments'

/**
 * Royal Sapphire Raised Plaque Component (શાહી નીલમ નેમપ્લેટ)
 *
 * Designed specifically for the Royal Navy & Quicksand Gold theme:
 * - Rounded architectural plaque (rounded-2xl) that accommodates single or wrapped lines without clipping
 * - Alternating ltr/rtl sapphire navy gradients (#0E1E46 -> #1B3570 -> #2C487D)
 * - Fine Quicksand gold border & specular sheen sweep on hover
 */
const SapphireNameplate = ({ children, className = '', direction = 'ltr' }) => {
  const gradientClass = direction === 'rtl'
    ? 'bg-gradient-to-r from-[#2C487D]/95 via-[#1B3570]/95 to-[#0E1E46]/95'
    : 'bg-gradient-to-r from-[#0E1E46]/95 via-[#1B3570]/95 to-[#2C487D]/95'

  return (
    <div
      className={`group relative rounded-2xl px-3.5 sm:px-6 py-3 sm:py-3.5 border border-[#E0C58F]/30 hover:border-[#E0C58F]/70 shadow-[0_12px_28px_-6px_rgba(0,0,0,0.85),0_4px_14px_rgba(11,24,57,0.65),inset_0_1px_1px_rgba(245,240,233,0.22),inset_0_-1px_2px_rgba(0,0,0,0.45)] hover:shadow-[0_16px_36px_rgba(60,80,112,0.55),inset_0_1px_1px_rgba(245,240,233,0.35)] hover:-translate-y-0.5 transition-all duration-300 cursor-default select-none overflow-hidden raised-nameplate ${gradientClass} ${className}`}
    >
      {/* Specular Sheen Sweep on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F5F0E9]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  )
}

/**
 * Mobile-Friendly & Desktop Supporting Member Card Content
 * - Ensures 100% full name visibility on mobile (zero truncation)
 * - Stacks badge cleanly below name on mobile, aligns inline on sm+
 */
const MemberPlaqueContent = ({ name, badge, icon = null }) => (
  <div className="flex items-start sm:items-center gap-3">
    {/* Gilded Medallion Star */}
    <div className="shrink-0 mt-0.5 sm:mt-0 w-7 h-7 rounded-full p-0.5 bg-gradient-to-tr from-[#B09664] via-[#F5F0E9] to-[#E0C58F] shadow-md flex items-center justify-center">
      <div className="w-full h-full rounded-full bg-[#0B1839] border border-[#E0C58F]/30 flex items-center justify-center text-[10px] text-[#E0C58F]">
        ✦
      </div>
    </div>

    {/* Name & Metadata */}
    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3">
      <span className="text-[15px] sm:text-base font-bold text-[#F5F0E9] group-hover:text-[#E0C58F] transition-colors leading-snug break-words drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] font-serif-luxury">
        {name}
      </span>

      {badge && (
        <span className="self-start sm:self-auto inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-sans-refined uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#0B1839]/80 border border-[#E0C58F]/30 text-[#E0C58F] shrink-0 font-medium shadow-inner">
          {icon}
          <span>{badge}</span>
        </span>
      )}
    </div>
  </div>
)

/**
 * FamilyTribute Component (પારિવારિક સ્નેહ અને સ્નેહાધીન)
 *
 * 100% Dynamic: Reads directly from JSON (snehadhin.pairs, darshanabhilashi.members, mosaal.members, bhanej.members).
 * Redesigned in Royal Navy & Sapphire Blue with full-name mobile legibility (no truncation).
 */
export const FamilyTribute = () => {
  const { content, isGujarati } = useLanguage()
  const [activeTab, setActiveTab] = useState('all')

  const tribute = content.familyTribute || {}
  const snehadhin = tribute.snehadhin || {}
  const darshanabhilashi = tribute.darshanabhilashi || {}
  const mosaal = tribute.mosaal || {}
  const bhanej = tribute.bhanej || {}

  const pairs = snehadhin.pairs || []
  const darshanaMembers = darshanabhilashi.members || []
  const mosaalMembers = mosaal.members || []
  const bhanejMembers = bhanej.members || []

  const snehadhinCount = pairs.length
  const darshanaCount = darshanaMembers.length
  const mosaalCount = mosaalMembers.length
  const bhanejCount = bhanejMembers.length
  const totalCount = snehadhinCount + darshanaCount + mosaalCount + bhanejCount

  const tabOptions = [
    { id: 'all', label: isGujarati ? 'સર્વ સ્વજનો' : 'All Family', count: totalCount },
    { id: 'snehadhin', label: snehadhin.badge || (isGujarati ? 'સ્નેહાધીન' : 'Snehadhin'), count: snehadhinCount },
    { id: 'darshanabhilashi', label: darshanabhilashi.badge || (isGujarati ? 'દર્શનાભિલાષી' : 'Darshanabhilashi'), count: darshanaCount },
    { id: 'mosaal', label: mosaal.badge || (isGujarati ? 'મોસાળ પક્ષ' : 'Mosaal Paksh'), count: mosaalCount },
    { id: 'bhanej', label: bhanej.badge || (isGujarati ? 'ભાણેજ પક્ષ' : 'Bhanej Paksh'), count: bhanejCount },
  ]

  const normalizeMember = (item) => {
    if (typeof item === 'string') {
      return { name: item, village: '' }
    }
    return {
      name: item?.name || item?.title || '',
      village: item?.village || item?.city || item?.location || ''
    }
  }

  const normalizePair = (pair) => {
    if (typeof pair === 'string') {
      return { male: pair, female: '', isLateMale: false, isLateFemale: false }
    }
    return {
      male: pair.male || pair.husband || pair.name || '',
      female: pair.female || pair.wife || '',
      isLateMale: Boolean(pair.isLateMale || pair.isLate),
      isLateFemale: Boolean(pair.isLateFemale || pair.isLate)
    }
  }

  return (
    <section
      id="family"
      className="py-16 sm:py-24 px-3 sm:px-6 relative select-none overflow-hidden"
      aria-label="Family and Well-Wishers"
    >
      {/* Subtle Ambient Royal Sapphire Backlight Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[380px] bg-[radial-gradient(ellipse_at_center,rgba(60,80,112,0.38)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ================= 1. SECTION HEADER ================= */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex justify-center mb-2 sm:mb-3">
            <LotusFlourish className="w-8 h-5 sm:w-10 sm:h-6 text-[#D9CBC2]" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#112250]/80 border border-[#E0C58F]/35 backdrop-blur-md mb-2 shadow-sm">
            <Sparkles className="w-3 h-3 text-[#E0C58F]" />
            <span className="text-[10px] sm:text-xs font-serif-luxury tracking-[0.28em] text-[#E0C58F] uppercase font-medium">
              {tribute.sectionBadge || (isGujarati ? '— ✦ પારિવારિક સ્નેહ ✦ —' : '— ✦ SACRED BONDS OF AFFECTION ✦ —')}
            </span>
          </div>

          <h2 className={`text-2xl sm:text-4xl md:text-5xl font-royal tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F5F0E9] to-[#E0C58F] mb-2 sm:mb-3 ${
            isGujarati ? 'font-gujarati font-bold leading-normal' : ''
          }`}>
            {tribute.sectionTitle || (isGujarati ? 'પરિવાર અને સ્નેહાધીન' : 'Family & Well-Wishers')}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#D9CBC2]/90 font-serif-luxury max-w-xl mx-auto italic leading-relaxed px-4">
            {tribute.sectionSubtitle || (isGujarati
              ? 'કુટુંબના વડીલોના પાવન આશીર્વાદ અને સ્વજનોનો સ્નેહાળ સંગાથ'
              : 'Cherishing the sacred blessings of our revered elders and the warmth of beloved kin')}
          </p>

          <div className="flex justify-center mt-3">
            <OrnateDivider className="max-w-xs scale-90 sm:scale-100" />
          </div>
        </div>

        {/* ================= 2. INTERACTIVE DYNAMIC CATEGORY TABS ================= */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap mb-8 sm:mb-12 px-1">
          {tabOptions.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm transition-all duration-300 cursor-pointer flex items-center gap-2 shadow-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-[#E0C58F] via-[#F5F0E9] to-[#E0C58F] text-[#0B1839] font-bold font-sans-refined tracking-wider shadow-[0_4px_18px_rgba(224,197,143,0.35)] scale-[1.03]'
                    : 'bg-[#11224D]/85 border border-[#E0C58F]/30 text-[#F5F0E9]/85 hover:border-[#E0C58F]/70 hover:text-[#FFFFFF] backdrop-blur-sm'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-[#0B1839]/15 text-[#0B1839]' : 'bg-[#3C5070] text-[#E0C58F]'
                }`}>
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* ================= 3. SNEHADHIN MASTER FOLIO (COUPLE PAIRS) ================= */}
        <AnimatePresence mode="wait">
          {(activeTab === 'all' || activeTab === 'snehadhin') && pairs.length > 0 && (
            <motion.div
              key="snehadhin-section"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mb-10 sm:mb-14"
            >
              <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#132654]/95 via-[#0B1839]/98 to-[#10214B]/95 border-2 border-[#E0C58F]/45 p-4 sm:p-8 md:p-10 shadow-[0_24px_56px_rgba(0,0,0,0.88)] backdrop-blur-md overflow-hidden">
                {/* Gold Bevel Accent Frame */}
                <div className="absolute inset-2 sm:inset-3 border border-[#E0C58F]/20 rounded-xl sm:rounded-2xl pointer-events-none" />

                {/* Corner Floral Motifs */}
                <div className="absolute top-2 left-2 sm:top-4 sm:left-4 w-12 h-12 sm:w-16 sm:h-16 text-[#E0C58F]/25 pointer-events-none">
                  <BotanicalCorner position="top-left" className="w-full h-full" />
                </div>
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 w-12 h-12 sm:w-16 sm:h-16 text-[#E0C58F]/25 pointer-events-none">
                  <BotanicalCorner position="top-right" className="w-full h-full" />
                </div>

                {/* Card Title Banner */}
                <div className="text-center mb-6 sm:mb-8 relative z-10">
                  <span className="text-[10px] sm:text-xs font-serif-luxury tracking-[0.3em] uppercase text-[#E0C58F]">
                    {isGujarati ? '— પૂજ્ય વડીલોના પાવન આશીર્વાદ —' : '— REVERED ELDERS & COUPLES —'}
                  </span>
                  <h3 className={`text-xl sm:text-3xl font-royal text-[#FFFFFF] tracking-wider mt-1 ${
                    isGujarati ? 'font-gujarati font-bold text-2xl sm:text-3xl' : ''
                  }`}>
                    :: {snehadhin.title || (isGujarati ? 'સ્નેહાધીન' : 'સ્નેહાધીન (Snehadhin)')} ::
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D9CBC2]/85 font-serif-luxury italic mt-1">
                    {snehadhin.subtitle || (isGujarati ? 'કુટુંબના આદરણીય વડીલો અને દંપતીઓ' : 'Affectionate Family Elders & Respected Couples')}
                  </p>
                </div>

                {/* Dynamic Coupled Nameplates */}
                <div className="space-y-3 sm:space-y-3.5 relative z-10 max-w-4xl mx-auto">
                  {pairs.map((rawPair, idx) => {
                    const pair = normalizePair(rawPair)

                    return (
                      <SapphireNameplate key={idx} direction={idx % 2 === 0 ? 'ltr' : 'rtl'}>
                        {/* Desktop / Tablet Grid (sm+) */}
                        <div className="hidden sm:grid sm:grid-cols-11 sm:items-center sm:gap-3 text-center">
                          {/* Male Elder / Husband */}
                          <div className="col-span-5 text-right flex items-center justify-end gap-2.5 flex-wrap">
                            {pair.isLateMale && (
                              <span className="text-[10px] font-sans-refined uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0B1839]/80 text-[#E0C58F] border border-[#E0C58F]/30 shadow-inner shrink-0">
                                {isGujarati ? 'સ્વર્ગસ્થ' : 'Late'}
                              </span>
                            )}
                            <span className={`text-base sm:text-lg tracking-wide transition-colors drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] break-words ${
                              pair.isLateMale
                                ? 'text-[#D9CBC2]/90 font-normal italic'
                                : 'text-[#F5F0E9] font-bold group-hover:text-[#E0C58F]'
                            } ${isGujarati ? 'font-gujarati text-lg sm:text-xl' : 'font-serif-luxury'}`}>
                              {pair.male}
                            </span>
                          </div>

                          {/* Auspicious Sacred Center Knot Medallion */}
                          <div className="col-span-1 flex items-center justify-center">
                            <div className="w-7 h-7 rounded-full p-0.5 bg-gradient-to-tr from-[#B09664] via-[#F5F0E9] to-[#E0C58F] shadow-md flex items-center justify-center group-hover:scale-110 transition-transform">
                              <div className="w-full h-full rounded-full bg-[#0B1839] border border-[#E0C58F]/30 flex items-center justify-center text-[10px] text-[#E0C58F]">
                                ✦
                              </div>
                            </div>
                          </div>

                          {/* Female Elder / Wife */}
                          <div className="col-span-5 text-left flex items-center justify-start gap-2.5 flex-wrap">
                            {pair.female ? (
                              <>
                                <span className={`text-base sm:text-lg tracking-wide transition-colors drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] break-words ${
                                  pair.isLateFemale
                                    ? 'text-[#D9CBC2]/90 font-normal italic'
                                    : 'text-[#F5F0E9] font-bold group-hover:text-[#E0C58F]'
                                } ${isGujarati ? 'font-gujarati text-lg sm:text-xl' : 'font-serif-luxury'}`}>
                                  {pair.female}
                                </span>
                                {pair.isLateFemale && (
                                  <span className="text-[10px] font-sans-refined uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0B1839]/80 text-[#E0C58F] border border-[#E0C58F]/30 shadow-inner shrink-0">
                                    {isGujarati ? 'સ્વર્ગસ્થ' : 'Late'}
                                  </span>
                                )}
                              </>
                            ) : null}
                          </div>
                        </div>

                        {/* Mobile Stacked Couple Card (<sm) - 100% Complete Name Readability */}
                        <div className="flex sm:hidden flex-col items-center text-center gap-2 py-0.5">
                          {/* Male Elder */}
                          <div className="w-full flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                            {pair.isLateMale && (
                              <span className="text-[9.5px] font-sans-refined uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0B1839]/80 text-[#E0C58F] border border-[#E0C58F]/30 shrink-0">
                                {isGujarati ? 'સ્વર્ગસ્થ' : 'Late'}
                              </span>
                            )}
                            <span className={`leading-snug break-words drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] ${
                              pair.isLateMale ? 'text-[#D9CBC2]/95 italic' : 'text-[#F5F0E9] font-bold'
                            } ${isGujarati ? 'font-gujarati text-[15px]' : 'font-serif-luxury text-[15px]'}`}>
                              {pair.male}
                            </span>
                          </div>

                          {/* Center Sacred Divider */}
                          {pair.female && (
                            <div className="flex items-center justify-center gap-2 w-2/3">
                              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E0C58F]/45" />
                              <span className="text-[#E0C58F] text-[11px] leading-none">✦</span>
                              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E0C58F]/45" />
                            </div>
                          )}

                          {/* Female Elder */}
                          {pair.female && (
                            <div className="w-full flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                              {pair.isLateFemale && (
                                <span className="text-[9.5px] font-sans-refined uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0B1839]/80 text-[#E0C58F] border border-[#E0C58F]/30 shrink-0">
                                  {isGujarati ? 'સ્વર્ગસ્થ' : 'Late'}
                                </span>
                              )}
                              <span className={`leading-snug break-words drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] ${
                                pair.isLateFemale ? 'text-[#D9CBC2]/95 italic' : 'text-[#F5F0E9] font-bold'
                              } ${isGujarati ? 'font-gujarati text-[15px]' : 'font-serif-luxury text-[15px]'}`}>
                                {pair.female}
                              </span>
                            </div>
                          )}
                        </div>
                      </SapphireNameplate>
                    )
                  })}
                </div>

                {/* Bottom Respectful Notation */}
                <div className="text-center mt-6 pt-4 border-t border-[#E0C58F]/20 relative z-10">
                  <p className="text-[11px] sm:text-xs text-[#D9CBC2]/85 font-serif-luxury italic">
                    {isGujarati
                      ? '“વડીલોના પાવન આશીર્વાદ સદા અમારી સાથે છે અને અમારા જીવનપથને ઉજાળે છે.”'
                      : '“The loving blessings of our ancestors and elders illuminate every step of our sacred union.”'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= 4. THREE SUPPORTING CARDS GRID ================= */}
        {/* Darshanabhilashi + Mosaal Paksh + Bhanej Paksh */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">

          {/* CARD A: દર્શનાભિલાષી (Darshanabhilashi) */}
          <AnimatePresence mode="wait">
            {(activeTab === 'all' || activeTab === 'darshanabhilashi') && darshanaMembers.length > 0 && (
              <motion.div
                key="darshanabhilashi-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className={`relative rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#132654]/95 via-[#0B1839]/98 to-[#10214B]/95 border-2 border-[#E0C58F]/45 p-5 sm:p-7 shadow-[0_24px_56px_rgba(0,0,0,0.88)] flex flex-col justify-between overflow-hidden backdrop-blur-md ${
                  activeTab === 'darshanabhilashi' ? 'md:col-span-2 lg:col-span-3 max-w-2xl mx-auto w-full' : ''
                }`}
              >
                {/* Inner Border Frame */}
                <div className="absolute inset-2 border border-[#E0C58F]/20 rounded-xl sm:rounded-2xl pointer-events-none" />

                <div className="relative z-10">
                  {/* Header Badge */}
                  <div className="text-center mb-5">
                    <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#E0C58F] px-2.5 py-0.5 rounded-full bg-[#3C5070]/60 border border-[#E0C58F]/35 inline-block mb-1.5">
                      {darshanabhilashi.badge || (isGujarati ? 'આગમન પ્રતીક્ષક' : 'Well-Wishers')}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-royal text-[#FFFFFF] tracking-wider ${
                      isGujarati ? 'font-gujarati font-bold text-2xl' : ''
                    }`}>
                      :: {darshanabhilashi.title || (isGujarati ? 'દર્શનાભિલાષી' : 'દર્શનાભિલાષી (Darshanabhilashi)')} ::
                    </h3>
                    <p className="text-xs text-[#D9CBC2]/85 font-serif-luxury italic mt-1">
                      {darshanabhilashi.subtitle || (isGujarati ? 'સ્નેહાળ સ્વજનો અને યુવા વર્ગ' : 'Seekers of Your Gracious Presence')}
                    </p>
                  </div>

                  {/* Dynamic Members List using Royal Sapphire Plaque */}
                  <div className="space-y-3">
                    {darshanaMembers.map((rawMember, i) => {
                      const member = normalizeMember(rawMember)
                      return (
                        <SapphireNameplate key={i} direction={i % 2 === 0 ? 'ltr' : 'rtl'}>
                          <MemberPlaqueContent
                            name={member.name}
                            badge={isGujarati ? 'શુભેચ્છક' : 'Well-Wisher'}
                          />
                        </SapphireNameplate>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#E0C58F]/20 text-center relative z-10">
                  <span className="text-[10px] font-serif-luxury italic text-[#D9CBC2]/75">
                    {isGujarati ? 'આપના શુભ આગમનની મીઠી પ્રતીક્ષામાં...' : 'Warmly looking forward to welcoming you...'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CARD B: મોસાળ પક્ષ (Mosaal Paksh) */}
          <AnimatePresence mode="wait">
            {(activeTab === 'all' || activeTab === 'mosaal') && mosaalMembers.length > 0 && (
              <motion.div
                key="mosaal-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`relative rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#132654]/95 via-[#0B1839]/98 to-[#10214B]/95 border-2 border-[#E0C58F]/45 p-5 sm:p-7 shadow-[0_24px_56px_rgba(0,0,0,0.88)] flex flex-col justify-between overflow-hidden backdrop-blur-md ${
                  activeTab === 'mosaal' ? 'md:col-span-2 lg:col-span-3 max-w-2xl mx-auto w-full' : ''
                }`}
              >
                {/* Inner Border Frame */}
                <div className="absolute inset-2 border border-[#E0C58F]/20 rounded-xl sm:rounded-2xl pointer-events-none" />

                <div className="relative z-10">
                  {/* Header Badge */}
                  <div className="text-center mb-5">
                    <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#E0C58F] px-2.5 py-0.5 rounded-full bg-[#3C5070]/60 border border-[#E0C58F]/35 inline-block mb-1.5">
                      {mosaal.badge || (isGujarati ? 'માતૃ પક્ષ' : 'Maternal Side')}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-royal text-[#FFFFFF] tracking-wider ${
                      isGujarati ? 'font-gujarati font-bold text-2xl' : ''
                    }`}>
                      :: {mosaal.title || (isGujarati ? 'મોસાળ પક્ષ' : 'મોસાળ પક્ષ (Mosaal Paksh)')} ::
                    </h3>
                    <p className="text-xs text-[#D9CBC2]/85 font-serif-luxury italic mt-1">
                      {mosaal.subtitle || (isGujarati ? 'માતૃપક્ષના આદરણીય સ્વજનો' : 'Maternal Family Relations')}
                    </p>
                  </div>

                  {/* Dynamic Mosaal Members */}
                  <div className="space-y-3">
                    {mosaalMembers.map((rawItem, i) => {
                      const item = normalizeMember(rawItem)
                      return (
                        <SapphireNameplate key={i} direction={i % 2 === 0 ? 'ltr' : 'rtl'}>
                          <MemberPlaqueContent
                            name={item.name}
                            badge={item.village}
                            icon={<MapPin className="w-2.5 h-2.5 text-[#E0C58F] shrink-0" />}
                          />
                        </SapphireNameplate>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#E0C58F]/20 text-center relative z-10">
                  <span className="text-[10px] font-serif-luxury italic text-[#D9CBC2]/75">
                    {isGujarati ? 'મોસાળ પક્ષ તરફથી વ્હાલભરી શુભકામનાઓ' : 'With warm wishes from Mosaal family'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CARD C: ભાણેજ પક્ષ (Bhanej Paksh) */}
          <AnimatePresence mode="wait">
            {(activeTab === 'all' || activeTab === 'bhanej') && bhanejMembers.length > 0 && (
              <motion.div
                key="bhanej-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className={`relative rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#132654]/95 via-[#0B1839]/98 to-[#10214B]/95 border-2 border-[#E0C58F]/45 p-5 sm:p-7 shadow-[0_24px_56px_rgba(0,0,0,0.88)] flex flex-col justify-between overflow-hidden backdrop-blur-md ${
                  activeTab === 'bhanej' ? 'md:col-span-2 lg:col-span-3 max-w-2xl mx-auto w-full' : ''
                }`}
              >
                {/* Inner Border Frame */}
                <div className="absolute inset-2 border border-[#E0C58F]/20 rounded-xl sm:rounded-2xl pointer-events-none" />

                <div className="relative z-10">
                  {/* Header Badge */}
                  <div className="text-center mb-5">
                    <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#E0C58F] px-2.5 py-0.5 rounded-full bg-[#3C5070]/60 border border-[#E0C58F]/35 inline-block mb-1.5">
                      {bhanej.badge || (isGujarati ? 'ભાણેજ પરિવાર' : 'Extended Kin')}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-royal text-[#FFFFFF] tracking-wider ${
                      isGujarati ? 'font-gujarati font-bold text-2xl' : ''
                    }`}>
                      :: {bhanej.title || (isGujarati ? 'ભાણેજ પક્ષ' : 'ભાણેજ પક્ષ (Bhanej Paksh)')} ::
                    </h3>
                    <p className="text-xs text-[#D9CBC2]/85 font-serif-luxury italic mt-1">
                      {bhanej.subtitle || (isGujarati ? 'ભાણેજ અને પરિવારજનો' : "Sister's Family & Extended Relations")}
                    </p>
                  </div>

                  {/* Dynamic Bhanej Members */}
                  <div className="space-y-3">
                    {bhanejMembers.map((rawItem, i) => {
                      const item = normalizeMember(rawItem)
                      return (
                        <SapphireNameplate key={i} direction={i % 2 === 0 ? 'ltr' : 'rtl'}>
                          <MemberPlaqueContent
                            name={item.name}
                            badge={item.village}
                            icon={<MapPin className="w-2.5 h-2.5 text-[#E0C58F] shrink-0" />}
                          />
                        </SapphireNameplate>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#E0C58F]/20 text-center relative z-10">
                  <span className="text-[10px] font-serif-luxury italic text-[#D9CBC2]/75">
                    {isGujarati ? 'ભાણેજ પરિવારજનોનો વ્હાલભર્યો સ્નેહાળ સંગાથ' : 'Warm greetings from extended families'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  )
}
