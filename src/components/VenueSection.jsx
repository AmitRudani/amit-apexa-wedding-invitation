import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Navigation,
  Compass,
  Utensils,
  Copy,
  Check,
  Share2,
  CheckCircle2
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish, OrnateDivider } from './BotanicalOrnaments'
import { KapText } from './KapText'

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
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Dholariya+Samaj+Majevadi',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2249.161724847111!2d70.40749549118532!3d21.60402726569938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3957f900041602ef%3A0xc824d6d0a671d1c5!2sDholariya%20Samaj%2C%20Majevadi!5e1!3m2!1sen!2sin!4v1796923324603!5m2!1sen!2sin'
  }

  const lagna = venueData.shubhLagnaSthal || {
    badge: 'પાવન મંડપ & ફેરા',
    tag: ':: શુભ લગ્ન સ્થળ ::',
    title: 'શ્રી ગીરીશભાઈ કલ્યાણભાઈ કાપડિયા',
    subtitle: 'શુભ નિવાસસ્થાન અને પવિત્ર લગ્ન મંડપ',
    addressLine1: 'રેલવે સ્ટેશન રોળ',
    addressLine2: 'વડાલ',
    taluka: 'તા. મેંદરડા',
    fullAddress: 'જેઠારામ પટોળીયાવાળી રેલવે સ્ટેશન રોળ, વડાલ',
    mapLink: 'https://maps.app.goo.gl/5U9pfWopgNnqGXuA7',
    embedUrl: 'https://maps.google.com/maps?q=Vadal,Junagadh,Gujarat&t=k&z=15&output=embed'
  }

  const lagnaEmbedSrc =
    lagna.embedUrl && (lagna.embedUrl.includes('/maps/embed') || lagna.embedUrl.includes('output=embed'))
      ? lagna.embedUrl
      : 'https://maps.google.com/maps?q=Vadal,Junagadh,Gujarat&t=k&z=15&output=embed'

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
      className="py-12 sm:py-22 px-3 sm:px-6 relative select-none overflow-hidden"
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
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl neo-tactile-shell text-[#F5F0E9]"
          >
            <CheckCircle2 className="w-5 h-5 text-[#E0C58F]" />
            <div className="text-xs sm:text-sm font-gujarati font-semibold">
              {isGujarati ? 'સરનામું સફળતાપૂર્વક કોપી થઈ ગયું છે!' : 'Address copied to clipboard!'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ================= 1. SECTION HEADER ================= */}
        <div className="text-center mb-7 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-3"
          >
            <LotusFlourish className="w-10 h-6 sm:w-12 sm:h-7 text-[#D9CBC2]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className={`text-2xl sm:text-4xl md:text-5xl font-royal tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F5F0E9] to-[#E0C58F] mb-3 ${
              isGujarati ? 'font-gujarati font-bold leading-normal' : ''
            }`}
          >
            <KapText text={venueData.sectionTitle || (isGujarati ? 'ભોજન સ્થળ અને શુભ લગ્ન સ્થળ' : 'Auspicious Wedding Venues')} />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-[#D9CBC2]/90 font-serif-luxury max-w-2xl mx-auto italic leading-relaxed px-4"
          >
            {venueData.sectionSubtitle || (isGujarati
              ? 'મંગલ ભોજન સમારંભ અને પવિત્ર સપ્તપદીના પાવન સ્થળો'
              : 'The sacred venues where our families unite for festive feasts and divine wedding vows')}
          </motion.p>

          <div className="flex justify-center mt-4">
            <OrnateDivider className="max-w-xs scale-90 sm:scale-100" />
          </div>

          {/* Mobile Neo-Tactile Filter Bar */}
          <div className="inline-flex sm:hidden items-center justify-center gap-1.5 mt-4 p-1.5 rounded-full neo-tactile-dock flex-wrap">
            {[
              { id: 'all', label: isGujarati ? 'બંને સ્થળ' : 'All Venues' },
              { id: 'bhojan', label: ':: ભોજન સ્થળ ::' },
              { id: 'lagna', label: ':: શુભ લગ્ન સ્થળ ::' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-serif-luxury transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'neo-tactile-pill-active font-bold'
                    : 'text-[#F5F0E9]/85 hover:text-[#FFFFFF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ================= 2. NEO-TACTILE TWIN VENUE CARDS ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-10 items-stretch">

          {/* ================= PAVILION 1: 🍽️ :: ભોજન સ્થળ :: ================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className={`${activeTab === 'lagna' ? 'hidden sm:flex' : 'flex'} relative rounded-[24px] sm:rounded-[32px] neo-tactile-shell p-4 sm:p-7 flex-col justify-between overflow-hidden group`}
          >
            {/* Top Specular Frosted Sheen */}
            <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(245,240,233,0.12)_0%,transparent_70%)] pointer-events-none" />

            {/* Content Top */}
            <div className="relative z-10">
              <div className="text-center mb-3.5 sm:mb-5">
                <h3 className="text-xl sm:text-3xl font-royal font-bold text-[#F5F0E9] tracking-wider font-gujarati drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                  <KapText text={bhojan.tag || ':: ભોજન સ્થળ ::'} />
                </h3>
                <p className="text-[11px] sm:text-sm text-[#D9CBC2]/90 font-serif-luxury italic mt-1">
                  {bhojan.subtitle || (isGujarati ? 'શાહી ભોજન સમારંભ અને આતિથ્ય સત્કાર' : 'Grand Wedding Feast & Banquet Hall')}
                </p>
              </div>

              {/* Venue Frosted Glass Showcase */}
              <div className="relative rounded-2xl neo-tactile-surface p-4 sm:p-6 text-center my-2.5 sm:my-4">
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full p-1 neo-tactile-halo mx-auto flex items-center justify-center mb-2.5 sm:mb-3.5">
                  <div className="w-full h-full rounded-full bg-[#091534] border border-[#E0C58F]/35 flex items-center justify-center">
                    <Utensils className="w-5 h-5 sm:w-6 sm:h-6 text-[#E0C58F]" />
                  </div>
                </div>

                <span className="text-[10px] sm:text-[11px] font-sans-refined uppercase tracking-[0.2em] text-[#E0C58F] block mb-1">
                  {isGujarati ? '— ભોજન પરિસર —' : '— Feast Venue —'}
                </span>

                <h4 className="text-xl sm:text-3xl font-royal font-bold font-gujarati text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F5F0E9] to-[#E0C58F] mb-2 sm:mb-3 drop-shadow-sm">
                  {bhojan.title || 'શ્રી રામ મંદિરની વાડી'}
                </h4>

                <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-base font-gujarati text-[#F5F0E9] font-medium neo-tactile-dock px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl mt-0.5">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E0C58F] shrink-0" />
                  <span>{bhojan.address || 'પ્લોટ વિસ્તાર, મજેવડી'}</span>
                </div>

                {bhojan.landmark && (
                  <p className="text-[11px] sm:text-xs text-[#D9CBC2]/85 font-serif-luxury italic mt-2">
                    📍 {bhojan.landmark}
                  </p>
                )}
              </div>

              {/* Embedded Live Map Preview */}
              <div className="relative rounded-2xl overflow-hidden neo-tactile-dock border border-[#E0C58F]/30 my-3 sm:my-4 h-40 sm:h-48">
                <iframe
                  title="Majevadi Bhojan Sthal Map"
                  src={bhojan.embedUrl || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2249.161724847111!2d70.40749549118532!3d21.60402726569938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3957f900041602ef%3A0xc824d6d0a671d1c5!2sDholariya%20Samaj%2C%20Majevadi!5e1!3m2!1sen!2sin!4v1796923324603!5m2!1sen!2sin'}
                  className="w-full h-full border-0 filter contrast-[1.05] opacity-90 hover:opacity-100 transition-opacity"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full neo-tactile-pill pointer-events-none">
                  <span className="text-[9.5px] sm:text-[10px] font-sans-refined uppercase tracking-wider text-[#F5F0E9] font-semibold">
                    📍 Majevadi • મજેવડી
                  </span>
                </div>
              </div>
            </div>

            {/* Compact Horizontal Action Suite */}
            <div className="relative z-10 mt-3 pt-3 border-t border-[#E0C58F]/20 flex flex-row gap-2 items-center">
              <button
                onClick={() => window.open(bhojan.mapLink || 'https://www.google.com/maps/search/?api=1&query=Dholariya+Samaj+Majevadi', '_blank')}
                className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl neo-tactile-pill-active font-bold text-xs sm:text-sm font-sans-refined uppercase tracking-wider hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0B1839]" />
                <span>{isGujarati ? 'મેપ્સ પર રસ્તો જુઓ' : 'Get Directions'}</span>
              </button>

              <button
                onClick={() => handleCopyAddress('bhojan', `${bhojan.title || 'શ્રી રામ મંદિરની વાડી'}, ${bhojan.address || 'પ્લોટ વિસ્તાર, મજેવડી'}`)}
                className="shrink-0 p-2.5 sm:p-3 rounded-xl neo-tactile-pill text-[#F5F0E9] hover:text-[#E0C58F] transition-all flex items-center justify-center cursor-pointer"
                title={isGujarati ? 'સરનામું કોપી કરો' : 'Copy Address'}
                aria-label="Copy Address"
              >
                {copiedVenue === 'bhojan' ? (
                  <Check className="w-4 h-4 text-[#86efac]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() => handleShareWhatsApp(
                  bhojan.title || 'ઢોલરિયા સમાજ, મજેવડી',
                  bhojan.address || 'સેનેટરી પાસે, કુંભારવાડો, મજેવડી',
                  bhojan.mapLink || 'https://www.google.com/maps/search/?api=1&query=Dholariya+Samaj+Majevadi'
                )}
                className="shrink-0 p-2.5 sm:p-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/50 text-[#4ade80] transition-all flex items-center justify-center cursor-pointer shadow-md"
                title={isGujarati ? 'વોટ્સએપ પર શેર કરો' : 'Share on WhatsApp'}
                aria-label="Share on WhatsApp"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>


          {/* ================= PAVILION 2: 🪔 :: શુભ લગ્ન સ્થળ :: ================= */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className={`${activeTab === 'bhojan' ? 'hidden sm:flex' : 'flex'} relative rounded-[24px] sm:rounded-[32px] neo-tactile-shell p-4 sm:p-7 flex-col justify-between overflow-hidden group`}
          >
            {/* Top Specular Frosted Sheen */}
            <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(245,240,233,0.12)_0%,transparent_70%)] pointer-events-none" />

            {/* Content Top */}
            <div className="relative z-10">
              <div className="text-center mb-3.5 sm:mb-5">
                <h3 className="text-xl sm:text-3xl font-royal font-bold text-[#F5F0E9] tracking-wider font-gujarati drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                  <KapText text={lagna.tag || ':: શુભ લગ્ન સ્થળ ::'} />
                </h3>
                <p className="text-[11px] sm:text-sm text-[#D9CBC2]/90 font-serif-luxury italic mt-1">
                  {lagna.subtitle || (isGujarati ? 'પવિત્ર હસ્તમેળાપ અને સપ્તપદી સ્થળ' : 'Sacred Wedding Ceremony & Pheras Venue')}
                </p>
              </div>

              {/* Venue Frosted Glass Showcase */}
              <div className="relative rounded-2xl neo-tactile-surface p-4 sm:p-6 text-center my-2.5 sm:my-4">
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full p-1 neo-tactile-halo mx-auto flex items-center justify-center mb-2.5 sm:mb-3.5">
                  <div className="w-full h-full rounded-full bg-[#091534] border border-[#E0C58F]/35 flex items-center justify-center">
                    <Compass className="w-5 h-5 sm:w-6 sm:h-6 text-[#E0C58F]" />
                  </div>
                </div>

                <span className="text-[10px] sm:text-[11px] font-sans-refined uppercase tracking-[0.2em] text-[#E0C58F] block mb-1">
                  {isGujarati ? '— આયોજક / શુભ નિવાસ —' : '— Host & Auspicious Residence —'}
                </span>

                <h4 className="text-xl sm:text-3xl font-royal font-bold font-gujarati text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F5F0E9] to-[#E0C58F] mb-2 sm:mb-3 drop-shadow-sm">
                  {lagna.title || 'શ્રી સુરેશભાઈ છગનભાઈ રાખોલીયા'}
                </h4>

                <div className="text-xs sm:text-base font-gujarati text-[#F5F0E9] font-medium neo-tactile-dock px-3 sm:px-4 py-2 rounded-xl mt-0.5 space-y-0.5 leading-relaxed">
                  <p>{lagna.addressLine1 || 'ખરાવાડ પ્લોટ,'}</p>
                  <p>{lagna.addressLine2 || 'શ્યામ એગ્રો પાછળ, અરણિયાળા'}</p>
                  <p className="text-[#E0C58F] font-bold">{lagna.taluka || 'તા. મેંદરડા'}</p>
                </div>
              </div>

              {/* Embedded Live Map Preview */}
              <div className="relative rounded-2xl overflow-hidden neo-tactile-dock border border-[#E0C58F]/30 my-3 sm:my-4 h-40 sm:h-48">
                <iframe
                  title="Jetharam Patodiyavadi, Railway station road, Vadal"
                  src={lagnaEmbedSrc}
                  className="w-full h-full border-0 filter contrast-[1.05] opacity-90 hover:opacity-100 transition-opacity"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full neo-tactile-pill pointer-events-none">
                  <span className="text-[9.5px] sm:text-[10px] font-sans-refined uppercase tracking-wider text-[#F5F0E9] font-semibold">
                    📍 Vadal
                  </span>
                </div>
              </div>
            </div>

            {/* Compact Horizontal Action Suite */}
            <div className="relative z-10 mt-3 pt-3 border-t border-[#E0C58F]/20 flex flex-row gap-2 items-center">
              <button
                onClick={() => window.open(lagna.mapLink || 'https://maps.app.goo.gl/5U9pfWopgNnqGXuA7', '_blank')}
                className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl neo-tactile-pill-active font-bold text-xs sm:text-sm font-sans-refined uppercase tracking-wider hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0B1839]" />
                <span>{isGujarati ? 'મેપ્સ પર રસ્તો જુઓ' : 'Get Directions'}</span>
              </button>

              <button
                onClick={() => handleCopyAddress('lagna', `${lagna.title || 'શ્રી સુરેશભાઈ છગનભાઈ રાખોલીયા'}, ${lagna.fullAddress || 'ખરાવાડ પ્લોટ, શ્યામ એગ્રો પાછળ, અરણિયાળા (તા. મેંદરડા)'}`)}
                className="shrink-0 p-2.5 sm:p-3 rounded-xl neo-tactile-pill text-[#F5F0E9] hover:text-[#E0C58F] transition-all flex items-center justify-center cursor-pointer"
                title={isGujarati ? 'સરનામું કોપી કરો' : 'Copy Address'}
                aria-label="Copy Address"
              >
                {copiedVenue === 'lagna' ? (
                  <Check className="w-4 h-4 text-[#86efac]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() => handleShareWhatsApp(
                  lagna.title || 'શ્રી સુરેશભાઈ છગનભાઈ રાખોલીયા (શુભ લગ્ન સ્થળ)',
                  lagna.fullAddress || 'ખરાવાડ પ્લોટ, શ્યામ એગ્રો પાછળ, અરણિયાળા (તા. મેંદરડા)',
                  lagna.mapLink || 'https://www.google.com/maps/search/?api=1&query=Shyam+Agro+Araniyala+Mendarda'
                )}
                className="shrink-0 p-2.5 sm:p-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/50 text-[#4ade80] transition-all flex items-center justify-center cursor-pointer shadow-md"
                title={isGujarati ? 'વોટ્સએપ પર શેર કરો' : 'Share on WhatsApp'}
                aria-label="Share on WhatsApp"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
