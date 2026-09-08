import React from 'react'
import { ArrowUp, Heart } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { BotanicalCorner, LotusFlourish, OrnateDivider } from './BotanicalOrnaments'
import { MonogramSeal } from './MonogramSeal'

export const Footer = () => {
  const { content } = useLanguage()
  const footerContent = content.footer

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-[#070D17] text-[#D9C9AA] pt-16 pb-12 px-4 sm:px-6 border-t border-[#B08A45]/30">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        {/* Monogram Seal */}
        <div className="flex justify-center">
          <MonogramSeal size={68} initials={content.couple.monogram || 'K N'} />
        </div>

        {/* Couple Names */}
        <h2 className="text-3xl sm:text-4xl font-royal text-[#F3EBDD] tracking-widest">
          {content.couple.bride} & {content.couple.groom}
        </h2>

        {/* Tagline */}
        <p className="text-sm sm:text-base font-serif-luxury italic text-[#C7A76A] max-w-md mx-auto">
          "{footerContent.tagline}"
        </p>

        {/* Families */}
        <p className="text-xs uppercase font-sans-refined tracking-[0.25em] text-[#D9C9AA]/80">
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#B08A45]/40 text-xs font-sans-refined uppercase tracking-widest text-[#D9C9AA] hover:text-[#F3EBDD] hover:border-[#B08A45] transition-all cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#C7A76A]" />
            <span>Back to Top</span>
          </button>
        </div>

        {/* Credit Note */}
        <div className="pt-6 border-t border-[#B08A45]/15 text-[11px] font-sans-refined text-[#D9C9AA]/60">
          <p>{footerContent.credit}</p>
        </div>
      </div>
    </footer>
  )
}
