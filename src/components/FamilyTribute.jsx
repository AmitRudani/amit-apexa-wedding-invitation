import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, MapPin, Heart, Users, ShieldAlert, Award } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { BotanicalCorner, LotusFlourish, OrnateDivider } from './BotanicalOrnaments'

/**
 * FamilyTribute Component (પારિવારિક સ્નેહ અને સ્નેહાધીન)
 * 
 * Elegant, luxury Gujarati wedding stationery section replacing the former "Our Story" section.
 * Showcases:
 * 1. સ્નેહાધીન (Snehadhin - 11 Respected Couple Pairs / Elders)
 * 2. દર્શનાભિલાષી (Darshanabhilashi - Well-Wishers & Younger Generation)
 * 3. મોસાળ પક્ષ (Mosaal Paksh - Maternal Family Side with Mandlikpur)
 * 4. ભાણેજ પક્ષ (Bhanej Paksh - Sister's Family & Extended Relations with Zhalansar & Surat)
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

  const tabOptions = [
    { id: 'all', label: isGujarati ? 'સર્વ સ્વજનો' : 'All Family', count: 11 + 4 + 2 + 4 },
    { id: 'snehadhin', label: isGujarati ? 'સ્નેહાધીન' : 'Snehadhin', count: 11 },
    { id: 'darshanabhilashi', label: isGujarati ? 'દર્શનાભિલાષી' : 'Darshanabhilashi', count: 4 },
    { id: 'mosaal', label: isGujarati ? 'મોસાળ પક્ષ' : 'Mosaal Paksh', count: 2 },
    { id: 'bhanej', label: isGujarati ? 'ભાણેજ પક્ષ' : 'Bhanej Paksh', count: 4 },
  ]

  return (
    <section
      id="family"
      className="py-16 sm:py-24 px-3 sm:px-6 relative select-none overflow-hidden"
      aria-label="Family and Well-Wishers"
    >
      {/* Subtle Ambient Backlight Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(77,14,19,0.35)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* ================= 1. SECTION HEADER ================= */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex justify-center mb-2 sm:mb-3">
            <LotusFlourish className="w-8 h-5 sm:w-10 sm:h-6 text-[#C8A49F]" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3B0A0E]/70 border border-[#D8C4AC]/30 backdrop-blur-md mb-2 shadow-sm">
            <Sparkles className="w-3 h-3 text-[#D8C4AC]" />
            <span className="text-[10px] sm:text-xs font-serif-luxury tracking-[0.28em] text-[#D8C4AC] uppercase font-medium">
              {tribute.sectionBadge || (isGujarati ? '— ✦ પારિવારિક સ્નેહ ✦ —' : '— ✦ SACRED BONDS OF AFFECTION ✦ —')}
            </span>
          </div>

          <h2 className={`text-2xl sm:text-4xl md:text-5xl font-royal tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F4E2BB] to-[#D8C4AC] mb-2 sm:mb-3 ${
            isGujarati ? 'font-gujarati font-bold leading-normal' : ''
          }`}>
            {tribute.sectionTitle || (isGujarati ? 'પરિવાર અને સ્નેહાધીન' : 'Family & Well-Wishers')}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#D8C4AC]/85 font-serif-luxury max-w-xl mx-auto italic leading-relaxed px-4">
            {tribute.sectionSubtitle || (isGujarati
              ? 'કુટુંબના વડીલોના પાવન આશીર્વાદ અને સ્વજનોનો સ્નેહાળ સંગાથ'
              : 'Cherishing the sacred blessings of our revered elders and the warmth of beloved kin')}
          </p>

          <div className="flex justify-center mt-3">
            <OrnateDivider className="max-w-xs scale-90 sm:scale-100" />
          </div>
        </div>

        {/* ================= 2. INTERACTIVE CATEGORY TABS ================= */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap mb-8 sm:mb-12 px-2">
          {tabOptions.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm transition-all duration-300 cursor-pointer flex items-center gap-1.5 shadow-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F] text-[#1A0306] font-semibold font-sans-refined tracking-wider shadow-[0_4px_16px_rgba(200,164,159,0.35)] scale-105'
                    : 'bg-[#2A0609]/80 border border-[#D8C4AC]/30 text-[#D8C4AC]/85 hover:border-[#D8C4AC]/70 hover:text-[#EEE4DA] backdrop-blur-sm'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-[#1A0306]/20 text-[#1A0306]' : 'bg-[#4D0E13] text-[#D8C4AC]'
                }`}>
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* ================= 3. SNEHADHIN MASTER FOLIO (11 COUPLE PAIRS) ================= */}
        <AnimatePresence mode="wait">
          {(activeTab === 'all' || activeTab === 'snehadhin') && (
            <motion.div
              key="snehadhin-section"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mb-10 sm:mb-14"
            >
              <div className="relative rounded-2xl sm:rounded-3xl bg-[#240508]/90 border-2 border-[#D8C4AC]/50 p-4 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-md overflow-hidden">
                {/* Gold Bevel Accent Frame */}
                <div className="absolute inset-2 sm:inset-3 border border-[#D8C4AC]/20 rounded-xl sm:rounded-2xl pointer-events-none" />

                {/* Corner Floral Motifs */}
                <div className="absolute top-2 left-2 sm:top-4 sm:left-4 w-12 h-12 sm:w-16 sm:h-16 text-[#D8C4AC]/30 pointer-events-none">
                  <BotanicalCorner position="top-left" className="w-full h-full" />
                </div>
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 w-12 h-12 sm:w-16 sm:h-16 text-[#D8C4AC]/30 pointer-events-none">
                  <BotanicalCorner position="top-right" className="w-full h-full" />
                </div>

                {/* Card Title Banner */}
                <div className="text-center mb-6 sm:mb-8 relative z-10">
                  <span className="text-[10px] sm:text-xs font-serif-luxury tracking-[0.3em] uppercase text-[#C8A49F]">
                    {isGujarati ? '— પૂજ્ય વડીલોના પાવન આશીર્વાદ —' : '— REVERED ELDERS & COUPLES —'}
                  </span>
                  <h3 className={`text-xl sm:text-3xl font-royal text-[#FFFFFF] tracking-wider mt-1 ${
                    isGujarati ? 'font-gujarati font-bold text-2xl sm:text-3xl' : ''
                  }`}>
                    :: {snehadhin.title || (isGujarati ? 'સ્નેહાધીન' : 'સ્નેહાધીન (Snehadhin)')} ::
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D8C4AC]/80 font-serif-luxury italic mt-1">
                    {snehadhin.subtitle || (isGujarati ? 'કુટુંબના આદરણીય વડીલો અને દંપતીઓ' : 'Affectionate Family Elders & Respected Couples')}
                  </p>
                </div>

                {/* 11 Coupled Rows Stage */}
                <div className="space-y-2 sm:space-y-2.5 relative z-10 max-w-4xl mx-auto">
                  {pairs.map((pair, idx) => {
                    const isEven = idx % 2 === 0
                    const hasLate = pair.isLateMale || pair.isLateFemale || pair.isLate

                    return (
                      <div
                        key={idx}
                        className={`group relative rounded-xl sm:rounded-2xl px-3 sm:px-6 py-2.5 sm:py-3 transition-all duration-300 border ${
                          hasLate
                            ? 'bg-[#2E070C]/60 border-[#D8C4AC]/30 hover:border-[#D8C4AC]/60'
                            : isEven
                            ? 'bg-[#360A0E]/50 border-white/[0.08] hover:border-[#D8C4AC]/40'
                            : 'bg-transparent border-transparent hover:bg-[#360A0E]/40 hover:border-[#D8C4AC]/30'
                        } hover:shadow-[0_4px_20px_rgba(0,0,0,0.6)]`}
                      >
                        {/* Desktop / Tablet Grid (sm+) */}
                        <div className="hidden sm:grid sm:grid-cols-11 sm:items-center sm:gap-3 text-center">
                          {/* Male Elder / Husband */}
                          <div className="col-span-5 text-right flex items-center justify-end gap-2">
                            {pair.isLateMale && (
                              <span className="text-[10px] font-serif-luxury px-2 py-0.5 rounded-full bg-[#4D0E13] text-[#D8C4AC] border border-[#D8C4AC]/40 tracking-wider">
                                {isGujarati ? 'સ્વર્ગસ્થ' : 'Heavenly'}
                              </span>
                            )}
                            <span className={`text-sm sm:text-base tracking-wide ${
                              pair.isLateMale
                                ? 'text-[#D8C4AC]/80 font-normal italic'
                                : 'text-[#EEE4DA] font-medium group-hover:text-white'
                            } ${isGujarati ? 'font-gujarati text-base sm:text-lg' : 'font-serif-luxury'}`}>
                              {pair.male}
                            </span>
                          </div>

                          {/* Auspicious Sacred Center Knot / Lotus Medallion */}
                          <div className="col-span-1 flex items-center justify-center">
                            <span className="w-5 h-5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/40 flex items-center justify-center text-[10px] text-[#D8C4AC] group-hover:scale-110 group-hover:border-[#C8A49F] transition-transform">
                              ✦
                            </span>
                          </div>

                          {/* Female Elder / Wife */}
                          <div className="col-span-5 text-left flex items-center justify-start gap-2">
                            <span className={`text-sm sm:text-base tracking-wide ${
                              pair.isLateFemale
                                ? 'text-[#D8C4AC]/80 font-normal italic'
                                : 'text-[#EEE4DA] font-medium group-hover:text-white'
                            } ${isGujarati ? 'font-gujarati text-base sm:text-lg' : 'font-serif-luxury'}`}>
                              {pair.female}
                            </span>
                            {pair.isLateFemale && (
                              <span className="text-[10px] font-serif-luxury px-2 py-0.5 rounded-full bg-[#4D0E13] text-[#D8C4AC] border border-[#D8C4AC]/40 tracking-wider">
                                {isGujarati ? 'સ્વર્ગસ્થ' : 'Heavenly'}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Mobile Stacked Couple Card (<sm) */}
                        <div className="flex sm:hidden flex-col gap-1 text-center py-0.5">
                          <div className="flex items-center justify-between gap-1 text-xs">
                            <div className="flex-1 text-left">
                              <span className={`leading-snug ${
                                pair.isLateMale ? 'text-[#D8C4AC]/85 italic' : 'text-[#EEE4DA] font-medium'
                              } ${isGujarati ? 'font-gujarati text-sm' : 'font-serif-luxury text-xs'}`}>
                                {pair.male}
                              </span>
                            </div>

                            <span className="text-[#D8C4AC]/60 text-[10px] px-1.5 shrink-0">✦</span>

                            <div className="flex-1 text-right">
                              <span className={`leading-snug ${
                                pair.isLateFemale ? 'text-[#D8C4AC]/85 italic' : 'text-[#EEE4DA] font-medium'
                              } ${isGujarati ? 'font-gujarati text-sm' : 'font-serif-luxury text-xs'}`}>
                                {pair.female}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Bottom Respectful Notation */}
                <div className="text-center mt-6 pt-4 border-t border-[#D8C4AC]/20 relative z-10">
                  <p className="text-[11px] sm:text-xs text-[#D8C4AC]/75 font-serif-luxury italic">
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
            {(activeTab === 'all' || activeTab === 'darshanabhilashi') && (
              <motion.div
                key="darshanabhilashi-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className={`relative rounded-2xl bg-[#2A0609]/90 border-2 border-[#D8C4AC]/60 p-6 sm:p-7 shadow-[0_15px_40px_rgba(0,0,0,0.75)] flex flex-col justify-between overflow-hidden backdrop-blur-md ${
                  activeTab === 'darshanabhilashi' ? 'md:col-span-2 lg:col-span-3 max-w-2xl mx-auto w-full' : ''
                }`}
              >
                {/* Inner Border Frame */}
                <div className="absolute inset-2 border border-[#D8C4AC]/25 rounded-xl pointer-events-none" />

                <div>
                  {/* Header Badge */}
                  <div className="text-center mb-5">
                    <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#C8A49F] px-2.5 py-0.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/30 inline-block mb-1.5">
                      {isGujarati ? 'આગમન પ્રતીક્ષક' : 'Well-Wishers'}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-royal text-[#FFFFFF] tracking-wider ${
                      isGujarati ? 'font-gujarati font-bold text-2xl' : ''
                    }`}>
                      :: {darshanabhilashi.title || (isGujarati ? 'દર્શનાભિલાષી' : 'દર્શનાભિલાષી (Darshanabhilashi)')} ::
                    </h3>
                    <p className="text-xs text-[#D8C4AC]/80 font-serif-luxury italic mt-1">
                      {darshanabhilashi.subtitle || (isGujarati ? 'સ્નેહાળ સ્વજનો અને યુવા વર્ગ' : 'Seekers of Your Gracious Presence')}
                    </p>
                  </div>

                  {/* Members List */}
                  <div className="space-y-2.5">
                    {darshanaMembers.map((member, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#360A0E]/60 border border-[#D8C4AC]/20 hover:border-[#D8C4AC]/50 transition-colors shadow-sm"
                      >
                        <div className="w-6 h-6 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/50 flex items-center justify-center shrink-0">
                          <Sparkles className="w-3 h-3 text-[#F4E2BB]" />
                        </div>
                        <span className={`text-sm sm:text-base font-medium text-[#EEE4DA] ${
                          isGujarati ? 'font-gujarati text-base' : 'font-serif-luxury'
                        }`}>
                          {member}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#D8C4AC]/15 text-center">
                  <span className="text-[10px] font-serif-luxury italic text-[#D8C4AC]/65">
                    {isGujarati ? 'આપના શુભ આગમનની મીઠી પ્રતીક્ષામાં...' : 'Warmly looking forward to welcoming you...'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CARD B: મોસાળ પક્ષ (Mosaal Paksh - Mandlikpur) */}
          <AnimatePresence mode="wait">
            {(activeTab === 'all' || activeTab === 'mosaal') && (
              <motion.div
                key="mosaal-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`relative rounded-2xl bg-[#2A0609]/90 border-2 border-[#D8C4AC]/60 p-6 sm:p-7 shadow-[0_15px_40px_rgba(0,0,0,0.75)] flex flex-col justify-between overflow-hidden backdrop-blur-md ${
                  activeTab === 'mosaal' ? 'md:col-span-2 lg:col-span-3 max-w-2xl mx-auto w-full' : ''
                }`}
              >
                {/* Inner Border Frame */}
                <div className="absolute inset-2 border border-[#D8C4AC]/25 rounded-xl pointer-events-none" />

                <div>
                  {/* Header Badge */}
                  <div className="text-center mb-5">
                    <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#C8A49F] px-2.5 py-0.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/30 inline-block mb-1.5">
                      {isGujarati ? 'માતૃ પક્ષ' : 'Maternal Side'}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-royal text-[#FFFFFF] tracking-wider ${
                      isGujarati ? 'font-gujarati font-bold text-2xl' : ''
                    }`}>
                      :: {mosaal.title || (isGujarati ? 'મોસાળ પક્ષ' : 'મોસાળ પક્ષ (Mosaal Paksh)')} ::
                    </h3>
                    <p className="text-xs text-[#D8C4AC]/80 font-serif-luxury italic mt-1">
                      {mosaal.subtitle || (isGujarati ? 'માતૃપક્ષના આદરણીય સ્વજનો' : 'Maternal Family Relations')}
                    </p>
                  </div>

                  {/* Mosaal Members with City Badges */}
                  <div className="space-y-3">
                    {mosaalMembers.map((item, i) => (
                      <div
                        key={i}
                        className="p-3 sm:p-3.5 rounded-xl bg-[#360A0E]/60 border border-[#D8C4AC]/25 hover:border-[#D8C4AC]/50 transition-colors shadow-sm flex flex-col gap-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-sm sm:text-base font-semibold text-[#EEE4DA] ${
                            isGujarati ? 'font-gujarati text-base' : 'font-serif-luxury'
                          }`}>
                            {item.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-sans-refined px-2 py-0.5 rounded-md bg-[#4D0E13] border border-[#D8C4AC]/40 text-[#F4E2BB] shrink-0 font-medium">
                            <MapPin className="w-2.5 h-2.5 text-[#C8A49F]" />
                            {item.village}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#D8C4AC]/15 text-center">
                  <span className="text-[10px] font-serif-luxury italic text-[#D8C4AC]/65">
                    {isGujarati ? 'મંડલીકપૂરના સ્નેહી પરિવાર તરફથી શુભકામનાઓ' : 'With warm wishes from Mandlikpur family'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CARD C: ભાણેજ પક્ષ (Bhanej Paksh - Zhalansar & Surat) */}
          <AnimatePresence mode="wait">
            {(activeTab === 'all' || activeTab === 'bhanej') && (
              <motion.div
                key="bhanej-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className={`relative rounded-2xl bg-[#2A0609]/90 border-2 border-[#D8C4AC]/60 p-6 sm:p-7 shadow-[0_15px_40px_rgba(0,0,0,0.75)] flex flex-col justify-between overflow-hidden backdrop-blur-md ${
                  activeTab === 'bhanej' ? 'md:col-span-2 lg:col-span-3 max-w-2xl mx-auto w-full' : ''
                }`}
              >
                {/* Inner Border Frame */}
                <div className="absolute inset-2 border border-[#D8C4AC]/25 rounded-xl pointer-events-none" />

                <div>
                  {/* Header Badge */}
                  <div className="text-center mb-5">
                    <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#C8A49F] px-2.5 py-0.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/30 inline-block mb-1.5">
                      {isGujarati ? 'ભાણેજ પરિવાર' : 'Extended Kin'}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-royal text-[#FFFFFF] tracking-wider ${
                      isGujarati ? 'font-gujarati font-bold text-2xl' : ''
                    }`}>
                      :: {bhanej.title || (isGujarati ? 'ભાણેજ પક્ષ' : 'ભાણેજ પક્ષ (Bhanej Paksh)')} ::
                    </h3>
                    <p className="text-xs text-[#D8C4AC]/80 font-serif-luxury italic mt-1">
                      {bhanej.subtitle || (isGujarati ? 'ભાણેજ અને પરિવારજનો' : "Sister's Family & Extended Relations")}
                    </p>
                  </div>

                  {/* Bhanej Members with Location Badges */}
                  <div className="space-y-2.5">
                    {bhanejMembers.map((item, i) => (
                      <div
                        key={i}
                        className="p-2.5 sm:p-3 rounded-xl bg-[#360A0E]/60 border border-[#D8C4AC]/25 hover:border-[#D8C4AC]/50 transition-colors shadow-sm flex items-center justify-between gap-2"
                      >
                        <span className={`text-sm sm:text-base font-semibold text-[#EEE4DA] ${
                          isGujarati ? 'font-gujarati text-base' : 'font-serif-luxury'
                        }`}>
                          {item.name}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-sans-refined px-2 py-0.5 rounded-md bg-[#4D0E13] border border-[#D8C4AC]/40 text-[#F4E2BB] shrink-0 font-medium">
                          <MapPin className="w-2.5 h-2.5 text-[#C8A49F]" />
                          {item.village}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#D8C4AC]/15 text-center">
                  <span className="text-[10px] font-serif-luxury italic text-[#D8C4AC]/65">
                    {isGujarati ? 'ઝાલણસર અને સુરત પરિવારજનોનો સ્નેહાળ સંગાથ' : 'Warm greetings from Zhalansar & Surat families'}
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
