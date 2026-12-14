import React from 'react'
import { ArrowUp, Heart } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { BotanicalCorner, LotusFlourish, OrnateDivider } from './BotanicalOrnaments'
import { MonogramSeal } from './MonogramSeal'
import { KapText } from './KapText'

export const Footer = () => {
  const { content, isBrideSide } = useLanguage()
  const footerContent = content.footer
  const firstPartner = isBrideSide ? content.couple.bride : content.couple.groom
  const secondPartner = isBrideSide ? content.couple.groom : content.couple.bride

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-transparent text-[#D8C4AC] pt-16 pb-12 px-4 sm:px-6 border-t border-[#D8C4AC]/25">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        {/* Monogram Seal */}
        <div className="flex justify-center">
          <MonogramSeal size={68} initials={content.couple.monogram || (isBrideSide ? 'K N' : 'N K')} />
        </div>

        {/* Couple Names */}
        <h2 className="text-3xl sm:text-4xl font-royal text-[#EEE4DA] tracking-widest">
          <KapText text={firstPartner} /> & <KapText text={secondPartner} />
        </h2>

        {/* Tagline */}
        <p className="text-sm sm:text-base font-serif-luxury italic text-[#C8A49F] max-w-md mx-auto">
          "{footerContent.tagline}"
        </p>

        {/* Families */}
        <p className="text-xs uppercase font-sans-refined tracking-[0.25em] text-[#D8C4AC]/80">
          {footerContent.families}
        </p>

        {/* Floral Ornament */}
        <div className="flex justify-center pt-2">
          <OrnateDivider className="max-w-xs" />
        </div>

        {/* Back to Top */}
        <div className="pt-4">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2A0609] border border-[#D8C4AC]/40 text-xs font-sans-refined uppercase tracking-widest text-[#D8C4AC] hover:text-[#EEE4DA] hover:border-[#D8C4AC] transition-all cursor-pointer shadow-sm"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#C8A49F]" />
            <span>Back to Top</span>
          </button>
        </div>

        {/* Credit Note */}
        <div className="pt-6 border-t border-[#D8C4AC]/15 text-[11px] font-sans-refined text-[#D8C4AC]/60">
          <p>{footerContent.credit}</p>
        </div>
      </div>
    </footer>
  )
}
