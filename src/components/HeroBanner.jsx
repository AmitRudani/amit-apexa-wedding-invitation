import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { MonogramSeal } from './MonogramSeal'
import { KapText } from './KapText'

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

  const scrollPrompt = content.heroBanner?.scrollPrompt || 'Scroll to Invitation'

  return (
    <section
      id="home"
      className="relative z-20 min-h-[100svh] sm:min-h-screen w-full flex flex-col items-center justify-between pt-4 pb-6 sm:pt-6 sm:pb-8 overflow-hidden bg-[#140204]"
    >
      {/* 1. CORNER AMBIENT ROTATING MANDALAS (Ceiling fresco architectural accents) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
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
      </div>

      {/* 2. TOP HEADER BAND ABOVE THE MOVING CIRCLE: Centered Ganpati Slot + Shree Ganeshay Namah */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center shrink-0">
        {/* Centered Anchor Slot for Floating Ganpati (Glides to top-left corner on scroll) */}
        <div
          id="hero-ganpati-slot"
          className="w-[68px] sm:w-[82px] md:w-[92px] aspect-[239/285] mb-2 pointer-events-none select-none"
          aria-hidden="true"
        />

        {/* Sacred Ganesh Invocation Directly Below Ganpati & Above Rotating Circle */}
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#C8A49F] font-serif-luxury font-semibold drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
          <KapText text={content.invitation.ganeshMantra || '|| SHREE GANESHAY NAMAH ||'} />
        </p>
      </div>

      {/* 3. CENTER STAGE: MOVING CONCENTRIC MANDALA WHEEL WITH COUPLE NAMES */}
      <div className="relative flex-1 w-full flex items-center justify-center z-20 my-2">
        {/* Concentric Rotating Mandala Wheel Centered Inside Band 2 (Clearly Below Ganpati & Mantra) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          {/* Outer Rotating Mandala (AnimationPattern1) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
            className="w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] md:w-[460px] md:h-[460px] lg:w-[500px] lg:h-[500px] opacity-45"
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
            className="absolute w-[185px] h-[185px] sm:w-[260px] sm:h-[260px] md:w-[290px] md:h-[290px] lg:w-[315px] lg:h-[315px] opacity-55"
          >
            <img
              src="/assets/AnimationPattern2.png"
              alt="Inner Counter-Rotating Scallop Halo"
              className="w-full h-full object-contain"
            />
          </motion.div>
        </div>

        {/* Couple Names Centered Inside Rotating Mandala */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-royal tracking-widest text-[#EEE4DA] drop-shadow-[0_6px_35px_rgba(0,0,0,0.98)]">
            <KapText text={firstPartner} />{' '}
            <span className="text-[#C8A49F] font-script text-5xl sm:text-7xl md:text-8xl inline-block px-1 align-middle">
              &
            </span>{' '}
            <KapText text={secondPartner} />
          </h1>
        </div>
      </div>

      {/* 4. SCROLL DOWN TO INVITATION INDICATOR */}
      <div className="relative z-30 text-center pointer-events-auto shrink-0 pt-1">
        <a
          href="#invitation"
          onClick={scrollToInvitation}
          className="flex flex-col items-center gap-1.5 text-[#D8C4AC] hover:text-[#EEE4DA] transition-colors cursor-pointer group"
        >
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-sans-refined opacity-80 group-hover:opacity-100">
            {scrollPrompt}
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
