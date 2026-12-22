import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { OrnateDivider } from './BotanicalOrnaments'
import { MonogramSeal } from './MonogramSeal'
import { KapText } from './KapText'

/**
 * Translucent liquid-glass plaque (matching HeroInvitation) with the family portrait set cleanly on top.
 */
const FramedFamilyPortrait = ({ alt }) => {
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="relative max-w-2xl sm:max-w-3xl mx-auto px-1 sm:px-2 pb-4"
    >
      {/* Liquid-Glass Frosted Plate (Same Glass Material & Prism Rim as Second Section) */}
      <div className="relative rounded-[28px] sm:rounded-[38px] acrylic-glass-card p-3 sm:p-5 md:p-6 select-none">
        {/* Clipped Inner Liquid-Glass Refraction & Sheen Layers */}
        <div className="absolute inset-0 rounded-[28px] sm:rounded-[38px] overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-16 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(155,198,236,0.16)_0%,rgba(86,136,184,0.06)_46%,transparent_72%)]" />
          <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(8,22,52,0.26)_0%,transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-white/[0.03]" />
        </div>

        {/* Flush Internal Glass Edge Refraction Glow */}
        <div className="absolute inset-0 rounded-[28px] sm:rounded-[38px] pointer-events-none acrylic-glass-refraction" />

        {/* Family Photo Set Directly onto the Frosted Glass Plaque */}
        <div className="relative z-10 rounded-[18px] sm:rounded-[24px] overflow-hidden bg-[#0B1839]/60 aspect-[16/9] shadow-[0_14px_34px_rgba(2,6,20,0.6)]">
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#0F204D] via-[#1B316B] to-[#0B1839]" />
          )}
          <img
            ref={(el) => {
              if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true)
            }}
            src="/assets/familyPhoto.jpg"
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            className={`w-full h-full object-cover object-center transition-opacity duration-700 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>
    </motion.div>
  )
}

export const Footer = () => {
  const { content, isBrideSide } = useLanguage()
  const footerContent = content.footer
  const firstPartner = isBrideSide ? content.couple.bride : content.couple.groom
  const secondPartner = isBrideSide ? content.couple.groom : content.couple.bride

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-transparent text-[#D8C4AC] pt-14 sm:pt-20 pb-12 px-4 sm:px-6 border-t border-[#D8C4AC]/25">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        {/* Framed Royal Family Portrait (Groom Side Only) */}
        {!isBrideSide && (
          <FramedFamilyPortrait alt={footerContent.families || 'Our Beloved Family'} />
        )}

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
