import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Heart, Utensils, MapPin, Navigation, Compass } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { BotanicalCorner, LotusFlourish, OrnateDivider } from './BotanicalOrnaments'

/**
 * WeddingNotes Component (ટહુકો, નમ્ર નિવેદન, ભોજન સ્થળ & શુભ લગ્ન સ્થળ)
 * 
 * Replaces the "Wedding Festivities" section.
 * Authentic Gujarati wedding invitation card features:
 * 1. ટહુકો (Tahuko - Children's & Younger Brothers' Joyous Rhyme)
 * 2. નમ્ર નિવેદન (Namra Nivedan - Sisters' Heartfelt Appeal & Welcome)
 * 3. ભોજન સ્થળ (Bhojan Sthal - Dining / Feast Venue: Shri Ram Mandir ni Vadi, Majevadi)
 * 4. શુભ લગ્ન સ્થળ (Shubh Lagna Sthal - Sacred Wedding Ceremony Venue: Shri Sureshbhai Chhaganbhai Rakholiya, Araniyala, Mendarda)
 */
export const WeddingNotes = () => {
  const { content, isGujarati } = useLanguage()

  const notes = content.weddingNotes || {}
  const tahuko = notes.tahuko || {}
  const namraNivedan = notes.namraNivedan || {}
  const bhojanSthal = notes.bhojanSthal || {}
  const lagnaSthal = notes.shubhLagnaSthal || {}

  const tahukoBoys = tahuko.members || [
    'ઝલક', 'કેવલ', 'યુગ', 'ધ્યેય', 'ધ્યાન', 'કુંજ', 'ધર્મ', 'છીત'
  ]

  const nivedanSisters = namraNivedan.members || [
    'આરતી', 'સારથી', 'ક્રિષ્ના', 'નંદની', 'અવંતી', 'કાલિન્દી', 'ખુશી'
  ]

  const openMap = (url) => {
    if (url) {
      window.open(url, '_blank')
    }
  }

  return (
    <section
      id="wedding-notes"
      className="py-16 sm:py-24 px-3 sm:px-6 relative select-none overflow-hidden"
      aria-label="Tahuko, Namra Nivedan & Wedding Venues"
    >
      {/* Background Soft Radiance */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(77,14,19,0.3)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* ================= 1. SECTION HEADER ================= */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex justify-center mb-2 sm:mb-3">
            <LotusFlourish className="w-8 h-5 sm:w-10 sm:h-6 text-[#C8A49F]" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3B0A0E]/70 border border-[#D8C4AC]/30 backdrop-blur-md mb-2 shadow-sm">
            <Sparkles className="w-3 h-3 text-[#D8C4AC]" />
            <span className="text-[10px] sm:text-xs font-serif-luxury tracking-[0.28em] text-[#D8C4AC] uppercase font-medium">
              {notes.sectionBadge || (isGujarati ? '— ✦ મંગલ ટહુકો અને પાવન સ્થળ ✦ —' : '— ✦ JOYOUS INVOCATION & SACRED VENUES ✦ —')}
            </span>
          </div>

          <h2 className={`text-2xl sm:text-4xl md:text-5xl font-royal tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F4E2BB] to-[#D8C4AC] mb-2 sm:mb-3 ${
            isGujarati ? 'font-gujarati font-bold leading-normal' : ''
          }`}>
            {notes.sectionTitle || (isGujarati ? 'ટહુકો, નમ્ર નિવેદન અને સ્થળ' : 'Tahuko & Wedding Venues')}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#D8C4AC]/85 font-serif-luxury max-w-xl mx-auto italic leading-relaxed px-4">
            {notes.sectionSubtitle || (isGujarati
              ? 'સ્નેહીજનોનો મધુર ટહુકો, લાડકી બહેનોનું નમ્ર નિવેદન અને લગ્નોત્સવના પવિત્ર સ્થળો'
              : 'Playful rhymes from our young ones, a loving appeal from our sisters, and sacred celebration venues')}
          </p>

          <div className="flex justify-center mt-3">
            <OrnateDivider className="max-w-xs scale-90 sm:scale-100" />
          </div>
        </div>

        {/* ================= 2. 2x2 LUXURY ROYAL FOLIO GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          {/* ================= CARD 1: :: ટહુકો :: (Tahuko) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl sm:rounded-3xl bg-[#240508]/90 border-2 border-[#D8C4AC]/50 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-md overflow-hidden flex flex-col justify-between"
          >
            {/* Gold Hairline Frame */}
            <div className="absolute inset-2 sm:inset-2.5 border border-[#D8C4AC]/20 rounded-xl sm:rounded-2xl pointer-events-none" />

            {/* Corner Botanical Flourishes */}
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/25 pointer-events-none">
              <BotanicalCorner position="top-left" className="w-full h-full" />
            </div>
            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/25 pointer-events-none">
              <BotanicalCorner position="top-right" className="w-full h-full" />
            </div>

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-4">
                <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#C8A49F] px-2.5 py-0.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/30 inline-block mb-1.5">
                  {tahuko.badge || (isGujarati ? 'મધુર ટહુકો' : "Children's Rhyme")}
                </span>
                <h3 className="text-2xl sm:text-3xl font-royal font-bold text-[#FFFFFF] tracking-wider font-gujarati">
                  :: {tahuko.title || (isGujarati ? 'ટહુકો' : 'ટહુકો (Tahuko)')} ::
                </h3>
                <p className="text-xs text-[#D8C4AC]/80 font-serif-luxury italic mt-0.5">
                  {tahuko.subtitle || (isGujarati ? 'નાના ભૂલકાઓ અને સ્નેહી ભાઈઓનો વહાલભર્યો સાદ' : 'Playful Call from the Younger Brothers & Little Ones')}
                </p>
              </div>

              {/* Poetic Couplet Parchment Box */}
              <div className="relative rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/35 p-4 sm:p-5 text-center my-4 shadow-inner">
                <div className="text-lg sm:text-xl md:text-2xl font-gujarati font-semibold text-[#F4E2BB] leading-relaxed tracking-wide space-y-1">
                  <p>“પંડીતે કાઢ્યા મુહુર્ત, આપ કાઢજો ટાઇમ, આવજો</p>
                  <p>મારા ભાઈના લગ્નમાં, બની ઠનીને ફાઇન...”</p>
                </div>

                {!isGujarati && (
                  <p className="text-xs text-[#D8C4AC]/75 font-serif-luxury italic mt-2.5 border-t border-[#D8C4AC]/20 pt-2 leading-relaxed">
                    “The priest has set the auspicious hour, please take out your time,<br />
                    Come to my brother's wedding, all dressed up and looking fine!”
                  </p>
                )}
              </div>

              {/* Names of the Boys */}
              <div className="mt-4">
                <div className="text-center mb-2.5">
                  <span className="text-[10px] font-sans-refined uppercase tracking-[0.2em] text-[#D8C4AC]/70">
                    {isGujarati ? '— સ્નેહી ભૂલકાઓ / ભાઈઓ —' : '— With Love From —'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                  {tahukoBoys.map((boy, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#4D0E13]/80 border border-[#D8C4AC]/35 text-[#F4E2BB] text-xs sm:text-sm font-medium font-gujarati hover:border-[#D8C4AC] hover:scale-105 transition-all shadow-sm"
                    >
                      <Sparkles className="w-2.5 h-2.5 text-[#C8A49F]" />
                      <span>{boy}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-[#D8C4AC]/15 text-center relative z-10">
              <span className="text-[10px] font-serif-luxury italic text-[#D8C4AC]/65">
                {isGujarati ? 'આપ સૌના સ્નેહાળ પગરવની રાહમાં...' : 'Awaiting your joyful presence...'}
              </span>
            </div>
          </motion.div>

          {/* ================= CARD 2: :: નમ્ર નિવેદન :: (Namra Nivedan) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative rounded-2xl sm:rounded-3xl bg-[#240508]/90 border-2 border-[#D8C4AC]/50 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-md overflow-hidden flex flex-col justify-between"
          >
            {/* Gold Hairline Frame */}
            <div className="absolute inset-2 sm:inset-2.5 border border-[#D8C4AC]/20 rounded-xl sm:rounded-2xl pointer-events-none" />

            {/* Corner Botanical Flourishes */}
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/25 pointer-events-none">
              <BotanicalCorner position="top-left" className="w-full h-full" />
            </div>
            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/25 pointer-events-none">
              <BotanicalCorner position="top-right" className="w-full h-full" />
            </div>

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-4">
                <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#C8A49F] px-2.5 py-0.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/30 inline-block mb-1.5">
                  {namraNivedan.badge || (isGujarati ? 'સ્નેહભરી વિનંતી' : 'Heartfelt Appeal')}
                </span>
                <h3 className="text-2xl sm:text-3xl font-royal font-bold text-[#FFFFFF] tracking-wider font-gujarati">
                  :: {namraNivedan.title || (isGujarati ? 'નમ્ર નિવેદન' : 'નમ્ર નિવેદન (Namra Nivedan)')} ::
                </h3>
                <p className="text-xs text-[#D8C4AC]/80 font-serif-luxury italic mt-0.5">
                  {namraNivedan.subtitle || (isGujarati ? 'લાડકી બહેનો અને દીકરીઓનું હૃદયપૂર્વકનું નિમંત્રણ' : 'Warm Welcome & Loving Invitation from the Sisters')}
                </p>
              </div>

              {/* Poetic Couplet Parchment Box */}
              <div className="relative rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/35 p-4 sm:p-5 text-center my-4 shadow-inner">
                <div className="text-lg sm:text-xl md:text-2xl font-gujarati font-semibold text-[#F4E2BB] leading-relaxed tracking-wide space-y-1">
                  <p>“પ્રેમ થી લખી આ પત્રિકા સ્નેહથી સ્વીકારજો,</p>
                  <p>મંગલ પ્રસંગ છે અમ ગૃહે પ્રેમથી પધારજો...”</p>
                </div>

                {!isGujarati && (
                  <p className="text-xs text-[#D8C4AC]/75 font-serif-luxury italic mt-2.5 border-t border-[#D8C4AC]/20 pt-2 leading-relaxed">
                    “Penned with deep affection, please accept this invitation with grace,<br />
                    An auspicious dawn graces our home, come bless us in this sacred space...”
                  </p>
                )}
              </div>

              {/* Names of the Sisters */}
              <div className="mt-4">
                <div className="text-center mb-2.5">
                  <span className="text-[10px] font-sans-refined uppercase tracking-[0.2em] text-[#D8C4AC]/70">
                    {isGujarati ? '— લાડકી બહેનો —' : '— Affectionate Sisters —'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                  {nivedanSisters.map((sister, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#4D0E13]/80 border border-[#D8C4AC]/35 text-[#EEE4DA] text-xs sm:text-sm font-medium font-gujarati hover:border-[#D8C4AC] hover:scale-105 transition-all shadow-sm"
                    >
                      <Heart className="w-2.5 h-2.5 text-[#C8A49F] fill-current" />
                      <span>{sister}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-[#D8C4AC]/15 text-center relative z-10">
              <span className="text-[10px] font-serif-luxury italic text-[#D8C4AC]/65">
                {isGujarati ? 'આપના સ્નેહાળ આશીર્વાદ સદા સાથે રહે...' : 'Cherishing your presence and love...'}
              </span>
            </div>
          </motion.div>

          {/* ================= CARD 3: :: ભોજન સ્થળ :: (Bhojan Sthal) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative rounded-2xl sm:rounded-3xl bg-[#240508]/90 border-2 border-[#D8C4AC]/50 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-md overflow-hidden flex flex-col justify-between"
          >
            {/* Gold Hairline Frame */}
            <div className="absolute inset-2 sm:inset-2.5 border border-[#D8C4AC]/20 rounded-xl sm:rounded-2xl pointer-events-none" />

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-4">
                <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#C8A49F] px-2.5 py-0.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/30 inline-block mb-1.5">
                  {bhojanSthal.badge || (isGujarati ? 'મંગલ ભોજન' : 'Auspicious Feast')}
                </span>
                <h3 className="text-2xl sm:text-3xl font-royal font-bold text-[#FFFFFF] tracking-wider font-gujarati">
                  :: {bhojanSthal.title || (isGujarati ? 'ભોજન સ્થળ' : 'ભોજન સ્થળ (Bhojan Sthal)')} ::
                </h3>
                <p className="text-xs text-[#D8C4AC]/80 font-serif-luxury italic mt-0.5">
                  {bhojanSthal.subtitle || (isGujarati ? 'શાહી ભોજન સમારંભ' : 'Grand Wedding Feast & Banquet Hall')}
                </p>
              </div>

              {/* Venue Card Box */}
              <div className="relative rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/35 p-5 text-center my-4 shadow-inner">
                <div className="w-10 h-10 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/50 mx-auto flex items-center justify-center mb-3 shadow-md">
                  <Utensils className="w-5 h-5 text-[#F4E2BB]" />
                </div>

                <h4 className="text-xl sm:text-2xl font-bold font-gujarati text-[#FFFFFF] tracking-wide mb-1.5">
                  {bhojanSthal.venueName || 'શ્રી રામ મંદિરની વાડી'}
                </h4>

                <div className="inline-flex items-center gap-1.5 text-sm sm:text-base font-gujarati text-[#F4E2BB] font-medium mt-1">
                  <MapPin className="w-4 h-4 text-[#C8A49F] shrink-0" />
                  <span>{bhojanSthal.address || 'પ્લોટ વિસ્તાર, મજેવડી'}</span>
                </div>
              </div>
            </div>

            {/* Direct Google Maps Action Button */}
            <div className="mt-4 text-center relative z-10">
              <button
                onClick={() => openMap(bhojanSthal.mapLink || 'https://www.google.com/maps/search/?api=1&query=Shri+Ram+Mandir+ni+Vadi+Majevadi')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F] text-[#1A0306] font-semibold text-xs sm:text-sm font-sans-refined uppercase tracking-wider hover:opacity-95 hover:scale-105 transition-all shadow-[0_4px_16px_rgba(200,164,159,0.35)] cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{isGujarati ? 'સ્થળનું સરનામું (મેપ્સ પર જુઓ)' : 'Get Directions (Google Maps)'}</span>
              </button>
            </div>
          </motion.div>

          {/* ================= CARD 4: :: શુભ લગ્ન સ્થળ :: (Shubh Lagna Sthal) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative rounded-2xl sm:rounded-3xl bg-[#240508]/90 border-2 border-[#D8C4AC]/50 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-md overflow-hidden flex flex-col justify-between"
          >
            {/* Gold Hairline Frame */}
            <div className="absolute inset-2 sm:inset-2.5 border border-[#D8C4AC]/20 rounded-xl sm:rounded-2xl pointer-events-none" />

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-4">
                <span className="text-[9px] sm:text-[10px] font-sans-refined uppercase tracking-[0.25em] text-[#C8A49F] px-2.5 py-0.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/30 inline-block mb-1.5">
                  {lagnaSthal.badge || (isGujarati ? 'મંગલ ફેરા' : 'Sacred Mandap')}
                </span>
                <h3 className="text-2xl sm:text-3xl font-royal font-bold text-[#FFFFFF] tracking-wider font-gujarati">
                  :: {lagnaSthal.title || (isGujarati ? 'શુભ લગ્ન સ્થળ' : 'શુભ લગ્ન સ્થળ (Shubh Lagna Sthal)')} ::
                </h3>
                <p className="text-xs text-[#D8C4AC]/80 font-serif-luxury italic mt-0.5">
                  {lagnaSthal.subtitle || (isGujarati ? 'પવિત્ર હસ્તમેળાપ અને સપ્તપદી સ્થળ' : 'Sacred Wedding Ceremony & Pheras Venue')}
                </p>
              </div>

              {/* Venue Card Box */}
              <div className="relative rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/35 p-5 text-center my-4 shadow-inner">
                <div className="w-10 h-10 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/50 mx-auto flex items-center justify-center mb-2 shadow-md">
                  <Compass className="w-5 h-5 text-[#F4E2BB]" />
                </div>

                <span className="text-[11px] uppercase font-serif-luxury tracking-widest text-[#C8A49F] block mb-1">
                  {isGujarati ? '— આયોજક / શુભ નિવાસ —' : '— Host & Auspicious Residence —'}
                </span>

                <h4 className="text-xl sm:text-2xl font-bold font-gujarati text-[#FFFFFF] tracking-wide mb-2">
                  {lagnaSthal.host || 'શ્રી સુરેશભાઈ છગનભાઈ રાખોલીયા'}
                </h4>

                <div className="text-sm sm:text-base font-gujarati text-[#F4E2BB] font-medium leading-relaxed space-y-0.5">
                  <p>{lagnaSthal.addressLine1 || 'ખરાવાડ પ્લોટ,'}</p>
                  <p>{lagnaSthal.addressLine2 || 'શ્યામ એગ્રો પાછળ, અરણિયાળા'}</p>
                  <p className="text-[#D8C4AC] font-bold">{lagnaSthal.taluka || 'તા. મેંદરડા'}</p>
                </div>
              </div>
            </div>

            {/* Direct Google Maps Action Button */}
            <div className="mt-4 text-center relative z-10">
              <button
                onClick={() => openMap(lagnaSthal.mapLink || 'https://www.google.com/maps/search/?api=1&query=Shyam+Agro+Araniyala+Mendarda')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F] text-[#1A0306] font-semibold text-xs sm:text-sm font-sans-refined uppercase tracking-wider hover:opacity-95 hover:scale-105 transition-all shadow-[0_4px_16px_rgba(200,164,159,0.35)] cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{isGujarati ? 'સ્થળનું સરનામું (મેપ્સ પર જુઓ)' : 'Get Directions (Google Maps)'}</span>
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
