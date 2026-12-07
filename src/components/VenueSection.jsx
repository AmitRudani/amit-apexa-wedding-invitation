import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Navigation,
  Compass,
  Utensils,
  Flame,
  Copy,
  Check,
  Share2,
  ExternalLink,
  Sparkles,
  Car,
  Coffee,
  HeartHandshake,
  Music,
  CheckCircle2
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { BotanicalCorner, LotusFlourish, OrnateDivider } from './BotanicalOrnaments'

/**
 * VenueSection Component (:: ભોજન સ્થળ :: & :: શુભ લગ્ન સ્થળ ::)
 * 
 * Twin Royal Architectural Pavilions (બેવડા શાહી ઝરૂખા મંડપ):
 * 1. Pavilion A: 🍽️ :: ભોજન સ્થળ :: (Shri Ram Mandir ni Vadi, Majevadi)
 * 2. Pavilion B: 🪔 :: શુભ લગ્ન સ્થળ :: (Shri Sureshbhai Chhaganbhai Rakholiya, Araniyala, Mendarda)
 * 
 * Features:
 * - Handcrafted royal jharokha temple arches with hanging brass bells & golden torans
 * - Interactive Google Maps navigation buttons
 * - One-tap clipboard address copy with animated gold toast notification
 * - One-tap WhatsApp location sharing
 * - Embedded live responsive Google Map cards
 */
export const VenueSection = () => {
  const { content, isGujarati } = useLanguage()
  const [copiedVenue, setCopiedVenue] = useState(null)
  const [activeTab, setActiveTab] = useState('all') // 'all', 'bhojan', 'lagna'

  const venueData = content.venue || {}
  const bhojan = venueData.bhojanSthal || {
    badge: 'શાહી ભોજન સમારંભ',
    tag: ':: ભોજન સ્થળ ::',
    title: 'શ્રી રામ મંદિરની વાડી',
    subtitle: 'શાહી ભોજન સમારંભ અને આતિથ્ય સત્કાર',
    address: 'પ્લોટ વિસ્તાર, મજેવડી',
    landmark: 'શ્રી રામ મંદિર પરિસર, મજેવડી',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Shri+Ram+Mandir+ni+Vadi+Majevadi',
    embedUrl: 'https://maps.google.com/maps?q=Shri+Ram+Mandir+ni+Vadi+Majevadi&t=&z=14&ie=UTF8&iwloc=&output=embed',
    features: [
      'શુદ્ધ સાત્વિક, જૈન અને સ્વામિનારાયણ ભોજન',
      'વિશાળ વાહન પાર્કિંગ વ્યવસ્થા',
      'પરંપરાગત સ્વાગત શરબત & મુખવાસ'
    ]
  }

  const lagna = venueData.shubhLagnaSthal || {
    badge: 'પાવન મંડપ & ફેરા',
    tag: ':: શુભ લગ્ન સ્થળ ::',
    title: 'શ્રી સુરેશભાઈ છગનભાઈ રાખોલીયા',
    subtitle: 'શુભ નિવાસસ્થાન અને પવિત્ર લગ્ન મંડપ',
    addressLine1: 'ખરાવાડ પ્લોટ,',
    addressLine2: 'શ્યામ એગ્રો પાછળ, અરણિયાળા',
    taluka: 'તા. મેંદરડા',
    fullAddress: 'ખરાવાડ પ્લોટ, શ્યામ એગ્રો પાછળ, અરણિયાળા (તા. મેંદરડા)',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Shyam+Agro+Araniyala+Mendarda',
    embedUrl: 'https://maps.google.com/maps?q=Araniyala+Mendarda+Gujarat&t=&z=14&ie=UTF8&iwloc=&output=embed',
    features: [
      'પવિત્ર હસ્તમેળાપ અને મંગલ સપ્તપદી ફેરા',
      'ભવ્ય જાન આગમન અને પરંપરાગત સામૈયું',
      'વડીલોના મંગલ આશીર્વાદ અને કન્યા વિદાય'
    ]
  }

  const handleCopyAddress = (venueKey, text) => {
    try {
      navigator.clipboard.writeText(text)
      setCopiedVenue(venueKey)
      setTimeout(() => setCopiedVenue(null), 3000)
    } catch {
      // Fallback
      setCopiedVenue(venueKey)
      setTimeout(() => setCopiedVenue(null), 3000)
    }
  }

  const handleShareWhatsApp = (venueName, address, link) => {
    const message = encodeURIComponent(
      `🙏 *શુભ લગ્ન આમંત્રણ - સ્થળ વિગત* 🙏\n\n📍 *${venueName}*\n🏡 સરનામું: ${address}\n\n🗺️ ગૂગલ મેપ્સ પર રસ્તો જુઓ:\n${link}`
    )
    window.open(`https://api.whatsapp.com/send?text=${message}`, '_blank')
  }

  return (
    <section
      id="venues"
      className="py-20 sm:py-28 px-3 sm:px-6 relative select-none overflow-hidden"
      aria-label="Auspicious Wedding Venues"
    >
      {/* Background Ambience & Warm Temple Lantern Glow */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(60,80,112,0.3)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(216,196,172,0.12)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      {/* Floating Toast Notification on Copy */}
      <AnimatePresence>
        {copiedVenue && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#2A0609]/95 border-2 border-[#D8C4AC] shadow-[0_12px_40px_rgba(0,0,0,0.9)] backdrop-blur-xl text-[#F4E2BB]"
          >
            <CheckCircle2 className="w-5 h-5 text-[#86efac]" />
            <div className="text-xs sm:text-sm font-gujarati font-semibold">
              {isGujarati ? 'સરનામું સફળતાપૂર્વક કોપી થઈ ગયું છે!' : 'Address copied to clipboard!'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
            <Compass className="w-3.5 h-3.5 text-[#F4E2BB]" />
            <span className="text-[10px] sm:text-xs font-serif-luxury tracking-[0.26em] text-[#D8C4AC] uppercase font-medium">
              {venueData.sectionBadge || (isGujarati ? '— ✦ પાવન મંગલ સ્થળો ✦ —' : '— ✦ SACRED WEDDING DESTINATIONS ✦ —')}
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
            {venueData.sectionTitle || (isGujarati ? 'ભોજન સ્થળ અને શુભ લગ્ન સ્થળ' : 'Auspicious Wedding Venues')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-[#D8C4AC]/85 font-serif-luxury max-w-2xl mx-auto italic leading-relaxed px-4"
          >
            {venueData.sectionSubtitle || (isGujarati
              ? 'મંગલ ભોજન સમારંભ અને પવિત્ર સપ્તપદીના પાવન સ્થળો'
              : 'The sacred venues where our families unite for festive feasts and divine wedding vows')}
          </motion.p>

          <div className="flex justify-center mt-4">
            <OrnateDivider className="max-w-xs scale-90 sm:scale-100" />
          </div>

          {/* Mobile Filter Tabs */}
          <div className="flex sm:hidden justify-center gap-2 mt-6">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-serif-luxury transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F] text-[#1F0306] font-bold shadow-md'
                  : 'bg-[#2A0609] border border-[#D8C4AC]/30 text-[#D8C4AC]'
              }`}
            >
              {isGujarati ? 'બંને સ્થળ' : 'All Venues'}
            </button>
            <button
              onClick={() => setActiveTab('bhojan')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-serif-luxury transition-all cursor-pointer ${
                activeTab === 'bhojan'
                  ? 'bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F] text-[#1F0306] font-bold shadow-md'
                  : 'bg-[#2A0609] border border-[#D8C4AC]/30 text-[#D8C4AC]'
              }`}
            >
              :: ભોજન સ્થળ ::
            </button>
            <button
              onClick={() => setActiveTab('lagna')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-serif-luxury transition-all cursor-pointer ${
                activeTab === 'lagna'
                  ? 'bg-gradient-to-r from-[#D8C4AC] to-[#C8A49F] text-[#1F0306] font-bold shadow-md'
                  : 'bg-[#2A0609] border border-[#D8C4AC]/30 text-[#D8C4AC]'
              }`}
            >
              :: શુભ લગ્ન સ્થળ ::
            </button>
          </div>
        </div>

        {/* ================= 2. TWIN ROYAL ARCHITECTURAL PAVILIONS ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">

          {/* ================= PAVILION 1: 🍽️ :: ભોજન સ્થળ :: ================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className={`${activeTab === 'lagna' ? 'hidden sm:flex' : 'flex'} relative rounded-3xl sm:rounded-[36px] bg-gradient-to-br from-[#2A0609] via-[#1F0306] to-[#2A0609] border-2 border-[#D8C4AC]/60 p-6 sm:p-8 md:p-9 shadow-[0_25px_80px_rgba(0,0,0,0.9)] backdrop-blur-xl flex-col justify-between overflow-hidden group`}
          >
            {/* Ornate Gold Hairline Perimeter */}
            <div className="absolute inset-2 sm:inset-3 border border-[#D8C4AC]/25 rounded-2xl sm:rounded-[28px] pointer-events-none" />

            {/* Corner Botanical Flourishes */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/30 pointer-events-none">
              <BotanicalCorner position="top-left" className="w-full h-full" />
            </div>
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/30 pointer-events-none">
              <BotanicalCorner position="top-right" className="w-full h-full" />
            </div>

            {/* Content Top */}
            <div className="relative z-10">
              
              {/* Architectural Pavilion Arch Badge */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/40 text-[#F4E2BB] text-xs font-serif-luxury tracking-widest uppercase mb-2 shadow-md">
                  <Utensils className="w-3.5 h-3.5 text-[#F4E2BB]" />
                  <span>{bhojan.badge || (isGujarati ? 'શાહી ભોજન સમારંભ' : 'Grand Wedding Feast')}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-royal font-bold text-[#FFFFFF] tracking-wider font-gujarati">
                  {bhojan.tag || ':: ભોજન સ્થળ ::'}
                </h3>
                <p className="text-xs sm:text-sm text-[#D8C4AC]/80 font-serif-luxury italic mt-1">
                  {bhojan.subtitle || (isGujarati ? 'શાહી ભોજન સમારંભ અને આતિથ્ય સત્કાર' : 'Grand Wedding Feast & Banquet Hall')}
                </p>
              </div>

              {/* Venue Illuminated Card */}
              <div className="relative rounded-2xl bg-gradient-to-b from-[#3E0B10]/85 to-[#260508]/85 border border-[#D8C4AC]/45 p-6 text-center my-4 shadow-[inset_0_2px_12px_rgba(0,0,0,0.6)]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#4D0E13] to-[#7A1820] border-2 border-[#D8C4AC]/60 mx-auto flex items-center justify-center mb-3 shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                  <Utensils className="w-6 h-6 text-[#F4E2BB]" />
                </div>

                <span className="text-[11px] font-sans-refined uppercase tracking-[0.22em] text-[#C8A49F] block mb-1">
                  {isGujarati ? '— ભોજન પરિસર —' : '— Feast Venue —'}
                </span>

                <h4 className="text-2xl sm:text-3xl font-royal font-bold font-gujarati text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F4E2BB] to-[#D8C4AC] mb-2 drop-shadow-sm">
                  {bhojan.title || 'શ્રી રામ મંદિરની વાડી'}
                </h4>

                <div className="inline-flex items-center justify-center gap-2 text-sm sm:text-base font-gujarati text-[#FFFFFF] font-medium bg-[#1F0306]/70 px-4 py-2 rounded-xl border border-[#D8C4AC]/30 mt-1">
                  <MapPin className="w-4 h-4 text-[#C8A49F] shrink-0" />
                  <span>{bhojan.address || 'પ્લોટ વિસ્તાર, મજેવડી'}</span>
                </div>

                {bhojan.landmark && (
                  <p className="text-xs text-[#D8C4AC]/75 font-serif-luxury italic mt-2">
                    📍 {bhojan.landmark}
                  </p>
                )}
              </div>

              {/* Hospitality & Feature Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-4">
                <div className="p-3 rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/30 flex flex-col items-center text-center">
                  <Utensils className="w-4 h-4 text-[#F4E2BB] mb-1" />
                  <span className="text-[10px] sm:text-xs font-gujarati text-[#EEE4DA] font-medium">
                    {isGujarati ? 'શુદ્ધ સાત્વિક ભોજન' : 'Pure Veg & Jain'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/30 flex flex-col items-center text-center">
                  <Car className="w-4 h-4 text-[#F4E2BB] mb-1" />
                  <span className="text-[10px] sm:text-xs font-gujarati text-[#EEE4DA] font-medium">
                    {isGujarati ? 'વિશાળ વાહન પાર્કિંગ' : 'Guest Parking'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/30 flex flex-col items-center text-center">
                  <Coffee className="w-4 h-4 text-[#F4E2BB] mb-1" />
                  <span className="text-[10px] sm:text-xs font-gujarati text-[#EEE4DA] font-medium">
                    {isGujarati ? 'સ્વાગત શરબત & મુખવાસ' : 'Welcome Drinks'}
                  </span>
                </div>
              </div>

              {/* Embedded Live Map Preview */}
              <div className="relative rounded-2xl overflow-hidden border border-[#D8C4AC]/40 my-4 h-48 sm:h-52 bg-[#1A0306] shadow-inner">
                <iframe
                  title="Majevadi Bhojan Sthal Map"
                  src={bhojan.embedUrl || 'https://maps.google.com/maps?q=Shri+Ram+Mandir+ni+Vadi+Majevadi&t=&z=14&ie=UTF8&iwloc=&output=embed'}
                  className="w-full h-full border-0 filter contrast-[1.05] opacity-90 hover:opacity-100 transition-opacity"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-[#1F0306]/90 border border-[#D8C4AC]/40 backdrop-blur-sm pointer-events-none">
                  <span className="text-[10px] font-sans-refined uppercase tracking-wider text-[#F4E2BB] font-semibold">
                    📍 Majevadi • મજેવડી
                  </span>
                </div>
              </div>

            </div>

            {/* Pavilion Action Suite */}
            <div className="relative z-10 mt-4 pt-4 border-t border-[#D8C4AC]/25 flex flex-col sm:flex-row gap-2.5 items-center">
              {/* Primary Direction Button */}
              <button
                onClick={() => window.open(bhojan.mapLink || 'https://www.google.com/maps/search/?api=1&query=Shri+Ram+Mandir+ni+Vadi+Majevadi', '_blank')}
                className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#D8C4AC] via-[#F4E2BB] to-[#C8A49F] text-[#1A0306] font-bold text-xs sm:text-sm font-sans-refined uppercase tracking-wider hover:opacity-95 hover:scale-[1.02] transition-all shadow-[0_4px_16px_rgba(200,164,159,0.4)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-[#1A0306]" />
                <span>{isGujarati ? 'મેપ્સ પર રસ્તો જુઓ' : 'Get Directions'}</span>
              </button>

              {/* Copy Address Button */}
              <button
                onClick={() => handleCopyAddress('bhojan', `${bhojan.title || 'શ્રી રામ મંદિરની વાડી'}, ${bhojan.address || 'પ્લોટ વિસ્તાર, મજેવડી'}`)}
                className="w-full sm:w-auto p-3 rounded-xl bg-[#3B0A0E] hover:bg-[#4D0E13] border border-[#D8C4AC]/50 text-[#F4E2BB] hover:text-[#FFFFFF] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                title={isGujarati ? 'સરનામું કોપી કરો' : 'Copy Address'}
                aria-label="Copy Address"
              >
                {copiedVenue === 'bhojan' ? (
                  <Check className="w-4 h-4 text-[#86efac]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span className="sm:hidden text-xs font-gujarati">
                  {copiedVenue === 'bhojan' ? (isGujarati ? 'કોપી થયું!' : 'Copied!') : (isGujarati ? 'સરનામું કોપી કરો' : 'Copy')}
                </span>
              </button>

              {/* Share on WhatsApp Button */}
              <button
                onClick={() => handleShareWhatsApp(
                  bhojan.title || 'શ્રી રામ મંદિરની વાડી',
                  bhojan.address || 'પ્લોટ વિસ્તાર, મજેવડી',
                  bhojan.mapLink || 'https://www.google.com/maps/search/?api=1&query=Shri+Ram+Mandir+ni+Vadi+Majevadi'
                )}
                className="w-full sm:w-auto p-3 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/60 text-[#25D366] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                title={isGujarati ? 'વોટ્સએપ પર શેર કરો' : 'Share on WhatsApp'}
                aria-label="Share on WhatsApp"
              >
                <Share2 className="w-4 h-4" />
                <span className="sm:hidden text-xs font-gujarati">
                  {isGujarati ? 'વોટ્સએપ પર શેર કરો' : 'WhatsApp'}
                </span>
              </button>
            </div>
          </motion.div>


          {/* ================= PAVILION 2: 🪔 :: શુભ લગ્ન સ્થળ :: ================= */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className={`${activeTab === 'bhojan' ? 'hidden sm:flex' : 'flex'} relative rounded-3xl sm:rounded-[36px] bg-gradient-to-br from-[#2A0609] via-[#1F0306] to-[#2A0609] border-2 border-[#D8C4AC]/60 p-6 sm:p-8 md:p-9 shadow-[0_25px_80px_rgba(0,0,0,0.9)] backdrop-blur-xl flex-col justify-between overflow-hidden group`}
          >
            {/* Ornate Gold Hairline Perimeter */}
            <div className="absolute inset-2 sm:inset-3 border border-[#D8C4AC]/25 rounded-2xl sm:rounded-[28px] pointer-events-none" />

            {/* Corner Botanical Flourishes */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/30 pointer-events-none">
              <BotanicalCorner position="top-left" className="w-full h-full" />
            </div>
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 sm:w-14 sm:h-14 text-[#D8C4AC]/30 pointer-events-none">
              <BotanicalCorner position="top-right" className="w-full h-full" />
            </div>

            {/* Content Top */}
            <div className="relative z-10">

              {/* Architectural Pavilion Arch Badge */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4D0E13] border border-[#D8C4AC]/40 text-[#F4E2BB] text-xs font-serif-luxury tracking-widest uppercase mb-2 shadow-md">
                  <Flame className="w-3.5 h-3.5 text-[#F4E2BB]" />
                  <span>{lagna.badge || (isGujarati ? 'પાવન મંડપ & ફેરા' : 'Sacred Mandap')}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-royal font-bold text-[#FFFFFF] tracking-wider font-gujarati">
                  {lagna.tag || ':: શુભ લગ્ન સ્થળ ::'}
                </h3>
                <p className="text-xs sm:text-sm text-[#D8C4AC]/80 font-serif-luxury italic mt-1">
                  {lagna.subtitle || (isGujarati ? 'પવિત્ર હસ્તમેળાપ અને સપ્તપદી સ્થળ' : 'Sacred Wedding Ceremony & Pheras Venue')}
                </p>
              </div>

              {/* Venue Illuminated Card */}
              <div className="relative rounded-2xl bg-gradient-to-b from-[#3E0B10]/85 to-[#260508]/85 border border-[#D8C4AC]/45 p-6 text-center my-4 shadow-[inset_0_2px_12px_rgba(0,0,0,0.6)]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#4D0E13] to-[#7A1820] border-2 border-[#D8C4AC]/60 mx-auto flex items-center justify-center mb-3 shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                  <Compass className="w-6 h-6 text-[#F4E2BB]" />
                </div>

                <span className="text-[11px] font-sans-refined uppercase tracking-[0.22em] text-[#C8A49F] block mb-1">
                  {isGujarati ? '— આયોજક / શુભ નિવાસ —' : '— Host & Auspicious Residence —'}
                </span>

                <h4 className="text-2xl sm:text-3xl font-royal font-bold font-gujarati text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F4E2BB] to-[#D8C4AC] mb-2 drop-shadow-sm">
                  {lagna.title || 'શ્રી સુરેશભાઈ છગનભાઈ રાખોલીયા'}
                </h4>

                <div className="text-sm sm:text-base font-gujarati text-[#FFFFFF] font-medium bg-[#1F0306]/70 px-4 py-2.5 rounded-xl border border-[#D8C4AC]/30 mt-1 space-y-0.5 leading-relaxed">
                  <p>{lagna.addressLine1 || 'ખરાવાડ પ્લોટ,'}</p>
                  <p>{lagna.addressLine2 || 'શ્યામ એગ્રો પાછળ, અરણિયાળા'}</p>
                  <p className="text-[#F4E2BB] font-bold">{lagna.taluka || 'તા. મેંદરડા'}</p>
                </div>
              </div>

              {/* Ceremonial Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-4">
                <div className="p-3 rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/30 flex flex-col items-center text-center">
                  <Flame className="w-4 h-4 text-[#F4E2BB] mb-1" />
                  <span className="text-[10px] sm:text-xs font-gujarati text-[#EEE4DA] font-medium">
                    {isGujarati ? 'મંગલ સપ્તપદી ફેરા' : 'Seven Holy Vows'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/30 flex flex-col items-center text-center">
                  <Music className="w-4 h-4 text-[#F4E2BB] mb-1" />
                  <span className="text-[10px] sm:text-xs font-gujarati text-[#EEE4DA] font-medium">
                    {isGujarati ? 'જાન આગમન & સામૈયું' : 'Barat & Samaiyu'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#360A0E]/70 border border-[#D8C4AC]/30 flex flex-col items-center text-center">
                  <HeartHandshake className="w-4 h-4 text-[#F4E2BB] mb-1" />
                  <span className="text-[10px] sm:text-xs font-gujarati text-[#EEE4DA] font-medium">
                    {isGujarati ? 'હસ્તમેળાપ & આશીર્વાદ' : 'Hastmelap Blessings'}
                  </span>
                </div>
              </div>

              {/* Embedded Live Map Preview */}
              <div className="relative rounded-2xl overflow-hidden border border-[#D8C4AC]/40 my-4 h-48 sm:h-52 bg-[#1A0306] shadow-inner">
                <iframe
                  title="Araniyala Lagna Sthal Map"
                  src={lagna.embedUrl || 'https://maps.google.com/maps?q=Araniyala+Mendarda+Gujarat&t=&z=14&ie=UTF8&iwloc=&output=embed'}
                  className="w-full h-full border-0 filter contrast-[1.05] opacity-90 hover:opacity-100 transition-opacity"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-[#1F0306]/90 border border-[#D8C4AC]/40 backdrop-blur-sm pointer-events-none">
                  <span className="text-[10px] font-sans-refined uppercase tracking-wider text-[#F4E2BB] font-semibold">
                    📍 Araniyala (Mendarda) • અરણિયાળા
                  </span>
                </div>
              </div>

            </div>

            {/* Pavilion Action Suite */}
            <div className="relative z-10 mt-4 pt-4 border-t border-[#D8C4AC]/25 flex flex-col sm:flex-row gap-2.5 items-center">
              {/* Primary Direction Button */}
              <button
                onClick={() => window.open(lagna.mapLink || 'https://www.google.com/maps/search/?api=1&query=Shyam+Agro+Araniyala+Mendarda', '_blank')}
                className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#D8C4AC] via-[#F4E2BB] to-[#C8A49F] text-[#1A0306] font-bold text-xs sm:text-sm font-sans-refined uppercase tracking-wider hover:opacity-95 hover:scale-[1.02] transition-all shadow-[0_4px_16px_rgba(200,164,159,0.4)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-[#1A0306]" />
                <span>{isGujarati ? 'મેપ્સ પર રસ્તો જુઓ' : 'Get Directions'}</span>
              </button>

              {/* Copy Address Button */}
              <button
                onClick={() => handleCopyAddress('lagna', `${lagna.title || 'શ્રી સુરેશભાઈ છગનભાઈ રાખોલીયા'}, ${lagna.fullAddress || 'ખરાવાડ પ્લોટ, શ્યામ એગ્રો પાછળ, અરણિયાળા (તા. મેંદરડા)'}`)}
                className="w-full sm:w-auto p-3 rounded-xl bg-[#3B0A0E] hover:bg-[#4D0E13] border border-[#D8C4AC]/50 text-[#F4E2BB] hover:text-[#FFFFFF] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                title={isGujarati ? 'સરનામું કોપી કરો' : 'Copy Address'}
                aria-label="Copy Address"
              >
                {copiedVenue === 'lagna' ? (
                  <Check className="w-4 h-4 text-[#86efac]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span className="sm:hidden text-xs font-gujarati">
                  {copiedVenue === 'lagna' ? (isGujarati ? 'કોપી થયું!' : 'Copied!') : (isGujarati ? 'સરનામું કોપી કરો' : 'Copy')}
                </span>
              </button>

              {/* Share on WhatsApp Button */}
              <button
                onClick={() => handleShareWhatsApp(
                  lagna.title || 'શ્રી સુરેશભાઈ છગનભાઈ રાખોલીયા (શુભ લગ્ન સ્થળ)',
                  lagna.fullAddress || 'ખરાવાડ પ્લોટ, શ્યામ એગ્રો પાછળ, અરણિયાળા (તા. મેંદરડા)',
                  lagna.mapLink || 'https://www.google.com/maps/search/?api=1&query=Shyam+Agro+Araniyala+Mendarda'
                )}
                className="w-full sm:w-auto p-3 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/60 text-[#25D366] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                title={isGujarati ? 'વોટ્સએપ પર શેર કરો' : 'Share on WhatsApp'}
                aria-label="Share on WhatsApp"
              >
                <Share2 className="w-4 h-4" />
                <span className="sm:hidden text-xs font-gujarati">
                  {isGujarati ? 'વોટ્સએપ પર શેર કરો' : 'WhatsApp'}
                </span>
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
