import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish, OrnateDivider } from './BotanicalOrnaments'
import { MonogramSeal } from './MonogramSeal'

export const HeroBanner = () => {
  const { content, isBrideSide } = useLanguage()
  const firstPartner = isBrideSide ? content.couple.bride : content.couple.groom
  const secondPartner = isBrideSide ? content.couple.groom : content.couple.bride

  const scrollToInvitation = (e) => {
    e.preventDefault()
    const target = document.querySelector('#invitation')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const heroContent = content.heroBanner || {
    celebration: 'THE WEDDING CELEBRATION OF',
    tagline: 'Two Souls, One Sacred Journey',
    scrollPrompt: 'Scroll to Invitation'
  }

  return (
    <section
      id="home"
      className="relative z-20 min-h-[100svh] sm:min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#140204]"
    >

      {/* 2. MOVING DESIGN ANIMATIONS (AnimationPattern1, AnimationPattern2) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* A. CORNER AMBIENT ROTATING MANDALAS (Ceiling fresco architectural accents) */}
        {/* Top-Left Rotating Mandala */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-28 -left-28 sm:-top-36 sm:-left-36 w-60 h-60 sm:w-80 sm:h-80 opacity-20"
        >
          <img
            src="/assets/AnimationPattern1.png"
            alt="Corner Mandala Flourish"
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* Top-Right Rotating Mandala (Counter-clockwise) */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-28 -right-28 sm:-top-36 sm:-right-36 w-60 h-60 sm:w-80 sm:h-80 opacity-20"
        >
          <img
            src="/assets/AnimationPattern1.png"
            alt="Corner Mandala Flourish"
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* Bottom-Left Rotating Scallop Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-24 -left-24 sm:-bottom-32 sm:-left-32 w-52 h-52 sm:w-68 sm:h-68 opacity-15"
        >
          <img
            src="/assets/AnimationPattern2.png"
            alt="Corner Scallop Flourish"
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* Bottom-Right Rotating Scallop Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-24 -right-24 sm:-bottom-32 sm:-right-32 w-52 h-52 sm:w-68 sm:h-68 opacity-15"
        >
          <img
            src="/assets/AnimationPattern2.png"
            alt="Corner Scallop Flourish"
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* B. CENTER CONCENTRIC SACRED MANDALA WHEEL */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Outer Rotating Mandala (AnimationPattern1) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
            className="w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] md:w-[620px] md:h-[620px] opacity-45"
          >
            <img
              src="/assets/AnimationPattern1.png"
              alt="Outer Rotating Mandala"
              className="w-full h-full object-contain"
            />
          </motion.div>

          {/* Inner Counter-Rotating Scalloped Halo (AnimationPattern2) */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[210px] h-[210px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px] opacity-55"
          >
            <img
              src="/assets/AnimationPattern2.png"
              alt="Inner Counter-Rotating Scallop Halo"
              className="w-full h-full object-contain"
            />
          </motion.div>
        </div>
      </div>

      {/* 4. ROYAL TYPOGRAPHY OVERLAY */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-28 pb-20 flex flex-col items-center justify-center">
        {/* Sacred Ganesh Invocation */}
        <div className="mb-3">
          <div className="flex justify-center mb-1">
            <LotusFlourish className="w-12 h-6 text-[#D8C4AC]" />
          </div>
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#C8A49F] font-serif-luxury font-semibold drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            {content.invitation.ganeshMantra || '|| SHREE GANESHAY NAMAH ||'}
          </p>
        </div>

        {/* Celebration Tagline */}
        <p className="text-[10px] sm:text-[11.5px] uppercase tracking-[0.35em] text-[#D8C4AC] font-sans-refined drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] mb-2">
          {heroContent.celebration}
        </p>

        {/* Couple Names */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-royal tracking-widest text-[#EEE4DA] my-3 sm:my-4 drop-shadow-[0_6px_35px_rgba(0,0,0,0.98)]">
          {firstPartner}{' '}
          <span className="text-[#C8A49F] font-script text-5xl sm:text-7xl md:text-8xl inline-block px-1 align-middle">
            &
          </span>{' '}
          {secondPartner}
        </h1>

        {/* Ornate Divider */}
        <div className="w-full max-w-xs mx-auto my-3">
          <OrnateDivider className="w-full" />
        </div>

        {/* Tagline */}
        <p className="text-xs sm:text-sm font-serif-luxury italic text-[#D8C4AC] max-w-md mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          "{heroContent.tagline}"
        </p>
      </div>

      {/* 4. SCROLL DOWN TO INVITATION INDICATOR */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 text-center pointer-events-auto">
        <a
          href="#invitation"
          onClick={scrollToInvitation}
          className="flex flex-col items-center gap-1.5 text-[#D8C4AC] hover:text-[#EEE4DA] transition-colors cursor-pointer group"
        >
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-sans-refined opacity-80 group-hover:opacity-100">
            {heroContent.scrollPrompt}
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-5 h-5 text-[#C8A49F] group-hover:text-[#EEE4DA] transition-colors" />
          </motion.div>
        </a>
      </div>
    </section>
  )
}
