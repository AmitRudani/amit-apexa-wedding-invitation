import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Heart } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish, OrnateDivider } from './BotanicalOrnaments'
import { KapText } from './KapText'

/**
 * Unified Neo-Tactile Plate holding all member names inside one floating frosted panel
 */
const UnifiedNamesPlate = ({
  members = [],
  iconType = 'gold',
  footerHighlight = null
}) => {
  const isGold = iconType === 'gold'

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className="group relative rounded-2xl sm:rounded-[22px] px-3 sm:px-5 py-3 sm:py-4 neo-tactile-surface select-none overflow-hidden my-1"
    >
      {/* Subtle specular sheen sweep on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F5F0E9]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

      {/* Recessed pill capsules inside the single unified plate */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-center">
        {members.map((member, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full neo-tactile-pill text-xs sm:text-sm font-gujarati font-bold tracking-wide text-[#F5F0E9] hover:text-[#E0C58F] transition-colors leading-snug"
          >
            {isGold ? (
              <span className="text-[8px] sm:text-[9px] text-[#E0C58F]" aria-hidden="true">✦</span>
            ) : (
              <Heart className="w-2.5 h-2.5 text-[#E0C58F]/85 fill-current shrink-0" aria-hidden="true" />
            )}
            <span>{member}</span>
          </span>
        ))}
      </div>

      {/* Bottom Neo-Tactile highlight capsule */}
      {footerHighlight && (
        <div className="relative z-10 mt-2.5 sm:mt-3 pt-2.5 border-t border-[#F5F0E9]/15 flex justify-center">
          <div className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1 rounded-full neo-tactile-dock text-center">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E0C58F] shrink-0 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-gujarati font-semibold tracking-wider text-[#E0C58F]">
              {footerHighlight}
            </span>
          </div>
        </div>
      )}
    </motion.div>
  )
}

/**
 * Shared Neo-Tactile Frosted Glass Wedding Note Card
 */
const WeddingNoteCard = ({
  hiddenOnMobile,
  delay = 0,
  shloka,
  title,
  subtitle,
  poemLine1,
  poemLine2,
  englishLine1,
  englishLine2,
  membersHeading,
  members,
  iconType,
  footerHighlight,
  graceFooter
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.75, delay, ease: 'easeOut' }}
    className={`${
      hiddenOnMobile ? 'hidden lg:flex' : 'flex'
    } relative rounded-[24px] sm:rounded-[32px] neo-tactile-shell p-4 sm:p-7 text-[#F5F0E9] flex-col justify-between select-none overflow-hidden`}
  >
    <div className="relative z-10 flex flex-col">
      {/* Header block */}
      <div className="text-center mb-2 sm:mb-3">
        <span className="block text-[9.5px] sm:text-xs font-royal tracking-[0.2em] text-[#E0C58F] uppercase font-semibold mb-0.5">
          {shloka}
        </span>

        <h3 className="text-2xl sm:text-4xl font-royal text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F5F0E9] to-[#E0C58F] font-bold font-gujarati mt-0.5 mb-0.5 drop-shadow-sm leading-tight">
          <KapText text={title} />
        </h3>

        <p className="text-[11px] sm:text-sm text-[#D9CBC2]/90 font-serif-luxury italic">
          {subtitle}
        </p>
      </div>

      {/* Raised Neo-Tactile Frosted Couplet Surface */}
      <div className="relative rounded-2xl neo-tactile-surface p-3 sm:p-5 text-center my-2.5 sm:my-3.5 overflow-hidden">
        <div className="relative z-10 space-y-0.5 sm:space-y-1">
          <p className="text-sm sm:text-lg font-gujarati font-bold text-[#E0C58F] leading-relaxed tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]">
            {poemLine1}
          </p>
          <p className="text-sm sm:text-lg font-gujarati font-bold text-[#FFFFFF] leading-relaxed tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]">
            {poemLine2}
          </p>
        </div>

        <div className="h-px w-16 sm:w-24 mx-auto my-2 sm:my-2.5 bg-gradient-to-r from-transparent via-[#E0C58F]/60 to-transparent" />

        <p className="text-[10.5px] sm:text-xs text-[#D9CBC2]/90 font-serif-luxury italic leading-relaxed max-w-sm mx-auto">
          {englishLine1}
          <br />
          {englishLine2}
        </p>
      </div>

      {/* Subtle Line Section Divider */}
      <div className="flex items-center justify-center gap-2 my-2 sm:my-3">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E0C58F]/30" />
        <span className="text-[9.5px] sm:text-xs font-serif-luxury uppercase tracking-[0.2em] text-[#E0C58F] font-semibold px-2">
          {membersHeading}
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E0C58F]/30" />
      </div>

      {/* Unified Floating Frosted Names Plate */}
      <UnifiedNamesPlate
        members={members}
        iconType={iconType}
        footerHighlight={footerHighlight}
      />
    </div>

    {/* Grace Footer Pill */}
    <div className="mt-3.5 sm:mt-5 pt-2.5 sm:pt-3 border-t border-[#F5F0E9]/15 text-center relative z-10">
      <span className="text-[11px] sm:text-[13px] font-serif-luxury italic text-[#D9CBC2]/85">
        {graceFooter}
      </span>
    </div>
  </motion.div>
)

/**
 * WeddingNotes Component (:: ટહુકો :: અને :: નમ્ર નિવેદન ::)
 * Styled in the Neo-Tactile Frosted Glass Royal Navy & Quicksand Gold design system.
 */
export const WeddingNotes = () => {
  const { content, isGujarati } = useLanguage()
  const [activeTab, setActiveTab] = useState('all')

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
      className="py-12 sm:py-22 px-3 sm:px-6 relative select-none overflow-hidden"
      aria-label="Tahuko & Namra Nivedan Royal Folio"
    >
      {/* Background Soft Sapphire Radiance & Champagne Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-[radial-gradient(ellipse_at_center,rgba(60,80,112,0.34)_0%,rgba(11,24,57,0.16)_50%,transparent_75%)] blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-[radial-gradient(circle,rgba(224,197,143,0.09)_0%,transparent_70%)] blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-72 h-72 bg-[radial-gradient(circle,rgba(245,240,233,0.06)_0%,transparent_70%)] blur-2xl pointer-events-none" />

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
            <KapText text={notes.sectionTitle || (isGujarati ? 'ટહુકો અને નમ્ર નિવેદન' : 'Tahuko & Namra Nivedan')} />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-[#D9CBC2]/90 font-serif-luxury max-w-2xl mx-auto italic leading-relaxed px-4"
          >
            {notes.sectionSubtitle || (isGujarati
              ? 'નાના વ્હાલા ભાઈઓનો મધુર સાદ અને લાડકી બહેનોનું હૃદયપૂર્વકનું સ્નેહ નિમંત્રણ'
              : 'Sweet poetic verses from our younger brothers and a heartfelt appeal from our loving sisters')}
          </motion.p>

          <div className="flex justify-center mt-4">
            <OrnateDivider className="max-w-xs scale-90 sm:scale-100" />
          </div>

          {/* Mobile Neo-Tactile Control Bar */}
          <div className="inline-flex lg:hidden items-center justify-center gap-1.5 mt-4 p-1.5 rounded-full neo-tactile-dock flex-wrap">
            {[
              { id: 'all', label: isGujarati ? 'બંને પત્રિકા' : 'Both Cards' },
              { id: 'tahuko', label: isGujarati ? ':: ટહુકો ::' : ':: Tahuko ::' },
              { id: 'nivedan', label: isGujarati ? ':: નમ્ર નિવેદન ::' : ':: Namra Nivedan ::' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-serif-luxury tracking-wide transition-all cursor-pointer ${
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

        {/* ================= 2. NEO-TACTILE ROYAL DIPTYCH SUITE ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-8 xl:gap-12 relative z-10 pt-1">
          <WeddingNoteCard
            hiddenOnMobile={activeTab === 'nivedan'}
            delay={0}
            shloka="॥ ૐ શ્રી ગણેશાય નમઃ ॥"
            title={isGujarati ? ':: ટહુકો ::' : ':: Tahuko ::'}
            subtitle={tahuko.subtitle || (isGujarati ? 'નાના ભૂલકાઓ અને સ્નેહી ભાઈઓનો વહાલભર્યો સાદ' : 'Playful Call from the Younger Brothers & Little Ones')}
            poemLine1={tahuko.poemLines?.[0] || '“પંડીતે કાઢ્યા મુહૂર્ત, આપ કાઢજો ટાઇમ,'}
            poemLine2={tahuko.poemLines?.[1] || 'આવજો મારા ભાઈના લગ્નમાં, બની ઠનીને ફાઇન...”'}
            englishLine1={tahuko.poemEnglish?.[0] || '“The priest has set the auspicious hour, please take out your time,'}
            englishLine2={tahuko.poemEnglish?.[1] || "Come to my brother's wedding, all dressed up and looking fine!”"}
            membersHeading={isGujarati ? '✦ સ્નેહી નાના ભાઈઓ ✦' : '✦ Younger Brothers & Little Ones ✦'}
            members={tahukoBoys}
            iconType="gold"
            graceFooter={isGujarati ? '— પ્રેમપૂર્વક આપના સ્નેહાળ પગરવની રાહમાં... —' : '— Eagerly awaiting your joyful footsteps... —'}
          />

          <WeddingNoteCard
            hiddenOnMobile={activeTab === 'tahuko'}
            delay={0.15}
            shloka="॥ ૐ શ્રી કુળદેવતાયૈ નમઃ ॥"
            title={isGujarati ? ':: નમ્ર નિવેદન ::' : ':: Namra Nivedan ::'}
            subtitle={namraNivedan.subtitle || (isGujarati ? 'લાડકી બહેનો અને દીકરીઓનું હૃદયપૂર્વકનું નિમંત્રણ' : 'Warm & Loving Invitation from the Sisters')}
            poemLine1={namraNivedan.poemLines?.[0] || '“પ્રેમ થી લખી આ પત્રિકા સ્નેહથી સ્વીકારજો,'}
            poemLine2={namraNivedan.poemLines?.[1] || 'મંગલ પ્રસંગ છે અમ ગૃહે પ્રેમથી પધારજો...”'}
            englishLine1={namraNivedan.poemEnglish?.[0] || '“Penned with deep affection, please accept this invitation with grace,'}
            englishLine2={namraNivedan.poemEnglish?.[1] || 'An auspicious dawn graces our home, come bless us in this sacred space...”'}
            membersHeading={isGujarati ? '✦ સ્નેહાળ લાડકી બહેનો ✦' : '✦ Affectionate Loving Sisters ✦'}
            members={nivedanSisters}
            iconType="shellstone"
            footerHighlight={isGujarati ? 'સમગ્ર પરિવાર • શુભકામનાઓ સહ' : 'Whole Family • With Eternal Blessings'}
            graceFooter={isGujarati ? '— સ્નેહ અને આદરપૂર્વક સાદર આમંત્રણ... —' : '— Cherishing your presence and eternal blessings... —'}
          />
        </div>
      </div>
    </section>
  )
}
