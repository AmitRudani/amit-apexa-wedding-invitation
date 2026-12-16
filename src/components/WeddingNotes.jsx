import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish, OrnateDivider } from './BotanicalOrnaments'
import { KapText } from './KapText'

/**
 * Unified Neo-Tactile Plate holding all member names inside one floating frosted panel
 */
const UnifiedNamesPlate = ({
  members = [],
  iconType = 'gold'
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
    </motion.div>
  )
}

/**
 * Shared Neo-Tactile Frosted Glass Wedding Note Card
 */
const WeddingNoteCard = ({
  hiddenOnMobile,
  delay = 0,
  title,
  poemLines = [],
  englishLines = [],
  members,
  iconType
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
        <h3 className="text-2xl sm:text-4xl font-royal text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F5F0E9] to-[#E0C58F] font-bold font-gujarati mt-0.5 mb-0.5 drop-shadow-sm leading-tight">
          <KapText text={title} />
        </h3>
      </div>

      {/* Raised Neo-Tactile Frosted Couplet Surface */}
      <div className="relative rounded-2xl neo-tactile-surface p-3.5 sm:p-5 text-center my-2.5 sm:my-3.5 overflow-hidden">
        <div className="relative z-10 space-y-1 sm:space-y-1.5">
          {poemLines.map((line, i) => (
            <p
              key={i}
              className={`text-[13.5px] sm:text-base font-gujarati font-bold leading-relaxed tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)] ${
                i % 2 === 0 ? 'text-[#E0C58F]' : 'text-[#FFFFFF]'
              }`}
            >
              {line}
            </p>
          ))}
        </div>

        {englishLines.length > 0 && (
          <>
            <div className="h-px w-16 sm:w-24 mx-auto my-2.5 sm:my-3 bg-gradient-to-r from-transparent via-[#E0C58F]/60 to-transparent" />

            <p className="text-[10.5px] sm:text-xs text-[#D9CBC2]/90 font-serif-luxury italic leading-relaxed max-w-md mx-auto">
              {englishLines.map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < englishLines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
          </>
        )}
      </div>

      {/* Subtle Divider Hairline */}
      <div className="h-px w-full my-2 sm:my-3 bg-gradient-to-r from-transparent via-[#E0C58F]/30 to-transparent" />

      {/* Unified Floating Frosted Names Plate */}
      <UnifiedNamesPlate
        members={members}
        iconType={iconType}
      />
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
            title={isGujarati ? ':: ટહુકો ::' : ':: Tahuko ::'}
            poemLines={tahuko.poemLines || [
              'ફૂલોની સુગંધે મેહેક્યું છે આંગણું આજ,',
              'શરણાઈના સૂરોએ સજાવ્યો મંગળ સાજ,',
              'પ્રભુ ની કૃપાએ રચ્યો બે હૈયા નો મેળ,',
              'સાત જન્મના સાથનો શરૂ થશે પાવન ખેલ,',
              'સ્નેહ અને આશીર્વાદની અમૂલ્ય ભેટ લઈને આવજો,',
              'અમારા જીવનના આ અવસરને યાદગાર બનાવજો.'
            ]}
            englishLines={isGujarati ? [] : (tahuko.poemEnglish || [])}
            members={tahukoBoys}
            iconType="gold"
          />

          <WeddingNoteCard
            hiddenOnMobile={activeTab === 'tahuko'}
            delay={0.15}
            title={isGujarati ? ':: નમ્ર નિવેદન ::' : ':: Namra Nivedan ::'}
            poemLines={namraNivedan.poemLines || [
              '“પ્રેમ થી લખી આ પત્રિકા સ્નેહથી સ્વીકારજો,',
              'મંગલ પ્રસંગ છે અમ ગૃહે પ્રેમથી પધારજો...”'
            ]}
            englishLines={isGujarati ? [] : (namraNivedan.poemEnglish || [])}
            members={nivedanSisters}
            iconType="shellstone"
          />
        </div>
      </div>
    </section>
  )
}
