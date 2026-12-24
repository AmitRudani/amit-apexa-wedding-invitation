import React, { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import weddingData from '../data/weddingContent.json'

const BRIDE_STICKERS = [
  {
    src: '/assets/bride_jethalala_stiker.png',
    alt: 'TMKOC fan',
    className: 'top-[32%] left-3 sm:left-[10%] md:left-[14%] w-[82px] sm:w-[116px] md:w-[132px]',
    rotate: -8,
    delay: 0.04,
    revealAtStep: 2
  },
  {
    src: '/assets/bride_beautyProduct_stiker.png',
    alt: 'Beauty vanity',
    className: 'bottom-[24%] left-2.5 sm:left-[12%] md:left-[16%] w-[82px] sm:w-[116px] md:w-[130px]',
    rotate: -6,
    delay: 0.14,
    revealAtStep: 2
  },
  {
    src: '/assets/bride_butterfly_stiker.png',
    alt: 'Butterfly charm',
    className: 'top-[38%] right-4 sm:right-[13%] md:right-[17%] w-[64px] sm:w-[92px] md:w-[106px]',
    rotate: 12,
    delay: 0.08,
    revealAtStep: 3
  }
]

const GROOM_STICKERS = [
  {
    src: '/assets/groom_chess_stiker.png',
    alt: 'Chess king',
    className: 'top-[28%] left-3 sm:left-[12%] md:left-[16%] w-[44px] sm:w-[62px] md:w-[70px]',
    rotate: -8,
    delay: 0.04,
    revealAtStep: 2
  },
  {
    src: '/assets/groom_leptop_stiker.png',
    alt: 'Laptop and coffee',
    className: 'top-[30%] right-2.5 sm:right-[10%] md:right-[14%] w-[82px] sm:w-[114px] md:w-[128px]',
    rotate: 7,
    delay: 0.14,
    revealAtStep: 2
  },
  {
    src: '/assets/groom_hitmen_stiker.png',
    alt: 'Cricket hitman fan',
    className: 'top-[44%] left-2 sm:left-[9%] md:left-[13%] w-[68px] sm:w-[96px] md:w-[110px]',
    rotate: 5,
    delay: 0.04,
    revealAtStep: 3
  },
  {
    src: '/assets/groom_movie_stiker.png',
    alt: 'Movies and popcorn',
    className: 'top-[47%] right-2.5 sm:right-[9%] md:right-[13%] w-[84px] sm:w-[116px] md:w-[132px]',
    rotate: -6,
    delay: 0.14,
    revealAtStep: 3
  },
  {
    src: '/assets/groom_dumbbell_stiker.png',
    alt: 'Fitness dumbbell',
    className: 'bottom-[22%] left-3 sm:left-[14%] md:left-[18%] w-[66px] sm:w-[92px] md:w-[104px]',
    rotate: -10,
    delay: 0.04,
    revealAtStep: 4
  },
  {
    src: '/assets/groom_travel_stiker.png',
    alt: 'Mountain travel',
    className: 'bottom-[20%] right-3 sm:right-[13%] md:right-[17%] w-[74px] sm:w-[104px] md:w-[116px]',
    rotate: 6,
    delay: 0.14,
    revealAtStep: 4
  }
]

const COUPLE_STICKERS = [
  {
    src: '/assets/bride_butterfly_stiker.png',
    alt: 'Butterfly charm',
    className: 'top-[34%] right-4 sm:right-[15%] md:right-[19%] w-[56px] sm:w-[82px] md:w-[92px]',
    rotate: 12,
    delay: 0.1,
    revealAtStep: 2
  }
]

const SLIDE_IMAGES_TO_PRELOAD = [
  '/assets/bride_stiker.png',
  '/assets/groom_stiker.png',
  '/assets/couple_stiker.png',
  ...BRIDE_STICKERS.map((s) => s.src),
  ...GROOM_STICKERS.map((s) => s.src)
]

/**
 * MeetCoupleSection
 * Full-bleed borderless scroll-driven scrapbook story section placed directly before GallerySection.
 * Scrolling sequentially reveals per subject: Title -> Cutout -> First 2 stickers & 1st trait
 * -> Remaining stickers & remaining traits, flowing cleanly from Bride -> Groom -> Couple.
 */
export const MeetCoupleSection = () => {
  const { isBrideSide } = useLanguage()
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const currentStepRef = useRef(0)
  const gestureOriginRef = useRef(null)
  const scrollIdleTimerRef = useRef(null)

  const [slideIndex, setSlideIndex] = useState(0) // 0: bride, 1: groom, 2: couple
  const [subStep, setSubStep] = useState(0) // 0: title, 1: photo, 2+: stickers & traits

  const formatTitleName = (val) => {
    if (!val) return val
    return val
      .toLowerCase()
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
  }

  // Always lock this section to English copy & English names regardless of active page language
  const enContent = weddingData.en || {}
  const meetData = enContent.meetCouple || {}
  const enBride = formatTitleName(enContent.couple?.bride || 'Apexa')
  const enGroom = formatTitleName(enContent.couple?.groom || 'Amit')
  const coupleDisplayNames = isBrideSide ? `${enBride} & ${enGroom}` : `${enGroom} & ${enBride}`

  const slides = useMemo(() => {
    const b = meetData.brideSlide || {}
    const g = meetData.groomSlide || {}
    const c = meetData.coupleSlide || {}

    const brideTraits = b.traits || [
      'Ghar Ki Chhoti Beti',
      'Little Bit Clumsy',
      'Highly Pampered',
      "Everyone's Favourite",
      "Especially Groom's ♥"
    ]
    const groomTraits = g.traits || [
      'Ghar Ka Eklota Beta',
      'A Bit Messy',
      'Calm and Composed',
      'Loves To Spoil The Bride!'
    ]

    return [
      {
        id: 'bride',
        heading: b.heading || 'Meet The Bride',
        traits: brideTraits,
        stepCount: 2 + brideTraits.length, // 0: title, 1: cutout, 2..(1+traits): traits & stickers
        personSrc: '/assets/bride_stiker.png',
        personAlt: b.name || 'Apexa',
        personHeightClass: 'h-[60svh] sm:h-[66svh] max-h-[580px]',
        stickers: BRIDE_STICKERS
      },
      {
        id: 'groom',
        heading: g.heading || 'Meet The Groom',
        traits: groomTraits,
        stepCount: 2 + groomTraits.length,
        personSrc: '/assets/groom_stiker.png',
        personAlt: g.name || 'Amit',
        personHeightClass: 'h-[61svh] sm:h-[67svh] max-h-[590px]',
        stickers: GROOM_STICKERS
      },
      {
        id: 'couple',
        heading: c.heading || 'Meet The Couple ♥',
        traits: [],
        stepCount: 3, // 0: title, 1: cutout, 2: names + date + butterfly sticker
        coupleNames: coupleDisplayNames,
        weddingDate: c.weddingDate || '26 January 2027',
        personSrc: '/assets/couple_stiker.png',
        personAlt: coupleDisplayNames,
        personHeightClass: 'h-[58svh] sm:h-[64svh] max-h-[560px]',
        stickers: COUPLE_STICKERS
      }
    ]
  }, [meetData, coupleDisplayNames])

  // Build flat global step lookup so every single reveal beat receives an equal scroll slice
  const stepTimeline = useMemo(() => {
    const timeline = []
    slides.forEach((slide, sIdx) => {
      for (let step = 0; step < slide.stepCount; step++) {
        timeline.push({ slideIndex: sIdx, subStep: step })
      }
    })
    return timeline
  }, [slides])

  // Preload story cutouts & stickers when approaching viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          SLIDE_IMAGES_TO_PRELOAD.forEach((src) => {
            const img = new Image()
            img.src = src
          })
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Sync sequential story slide & reveal sub-step directly from scroll position
  // with per-gesture +/-1 beat clamp so one long flick never skips two sequences at once
  useEffect(() => {
    let rafId = 0

    const syncFromScroll = () => {
      rafId = 0
      const section = sectionRef.current
      if (!section || stepTimeline.length === 0) return

      const rect = section.getBoundingClientRect()
      const stageHeight = stageRef.current?.offsetHeight || window.innerHeight
      const scrollable = section.offsetHeight - stageHeight
      if (scrollable <= 0) return

      const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollable))
      const targetIdx = Math.min(
        stepTimeline.length - 1,
        Math.floor(rawProgress * stepTimeline.length)
      )

      let nextIdx = targetIdx
      if (rawProgress <= 0.01) {
        nextIdx = 0
        gestureOriginRef.current = null
        if (scrollIdleTimerRef.current) {
          window.clearTimeout(scrollIdleTimerRef.current)
          scrollIdleTimerRef.current = null
        }
      } else if (rawProgress >= 0.97) {
        nextIdx = stepTimeline.length - 1
        gestureOriginRef.current = null
        if (scrollIdleTimerRef.current) {
          window.clearTimeout(scrollIdleTimerRef.current)
          scrollIdleTimerRef.current = null
        }
      } else {
        if (gestureOriginRef.current === null) {
          gestureOriginRef.current = currentStepRef.current
        }
        const origin = gestureOriginRef.current
        if (Math.abs(targetIdx - origin) >= 5) {
          nextIdx = targetIdx
          gestureOriginRef.current = targetIdx
        } else {
          nextIdx = Math.max(origin - 1, Math.min(origin + 1, targetIdx))
        }

        if (scrollIdleTimerRef.current) {
          window.clearTimeout(scrollIdleTimerRef.current)
        }
        scrollIdleTimerRef.current = window.setTimeout(() => {
          gestureOriginRef.current = null
          scrollIdleTimerRef.current = null
        }, 150)
      }

      currentStepRef.current = nextIdx
      const currentBeat = stepTimeline[nextIdx]

      setSlideIndex((prev) => (prev === currentBeat.slideIndex ? prev : currentBeat.slideIndex))
      setSubStep((prev) => (prev === currentBeat.subStep ? prev : currentBeat.subStep))
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncFromScroll)
      }
    }

    syncFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      if (scrollIdleTimerRef.current) window.clearTimeout(scrollIdleTimerRef.current)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [stepTimeline])

  const activeSlide = slides[slideIndex]
  const activeTraitIndex =
    activeSlide.traits.length > 0 && subStep >= 2
      ? Math.min(activeSlide.traits.length - 1, subStep - 2)
      : -1
  const currentTrait = activeTraitIndex >= 0 ? activeSlide.traits[activeTraitIndex] : ''
  const sectionHeightCss = `${stepTimeline.length * 52 + 100}lvh`

  return (
    <section
      ref={sectionRef}
      id="meet-the-couple"
      className="relative w-full md:max-w-4xl mx-auto select-none"
      style={{ height: sectionHeightCss }}
      aria-label="Meet The Bride and Groom Scroll Story"
    >
      {/* Borderless Sticky Viewport Stage (100lvh avoids bottom gap when mobile browser chrome hides) */}
      <div
        ref={stageRef}
        className="sticky top-0 left-0 w-full min-h-screen h-[100lvh] overflow-hidden bg-[#C7D8EB]"
        style={{
          backgroundImage: "url('/assets/meetTheCoupleBackground.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Subtle Edge Feathering Blending Into Midnight Navy Canvas */}
        <div
          className="absolute inset-x-0 top-0 h-16 sm:h-20 bg-gradient-to-b from-[#0B1839]/40 to-transparent pointer-events-none z-[5]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#0B1839]/45 to-transparent pointer-events-none z-[5]"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#0B1839] via-[#0B1839]/45 to-transparent pointer-events-none z-[5]"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0B1839] via-[#0B1839]/45 to-transparent pointer-events-none z-[5]"
          aria-hidden="true"
        />

        {/* Stage-Corner Scrapbook Stickers */}
        <img
          src="/assets/bride_girly1_stiker.png"
          alt=""
          aria-hidden="true"
          className="absolute top-6 left-3 sm:top-6 sm:left-7 w-14 sm:w-20 md:w-22 -rotate-12 pointer-events-none z-20 drop-shadow-[0_4px_10px_rgba(11,24,57,0.22)]"
        />
        <img
          src="/assets/nazerBattu_stiker.png"
          alt=""
          aria-hidden="true"
          className="absolute top-6 right-3 sm:top-6 sm:right-7 w-12 sm:w-18 md:w-20 rotate-6 pointer-events-none z-20 drop-shadow-[0_4px_10px_rgba(11,24,57,0.24)]"
        />
        <img
          src="/assets/bride_flower1_stiker.png"
          alt=""
          aria-hidden="true"
          className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-4 w-28 sm:w-40 md:w-44 pointer-events-none z-20 drop-shadow-[0_8px_16px_rgba(11,24,57,0.25)]"
        />
        <img
          src="/assets/rightcorner.png"
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-28 sm:w-40 md:w-44 pointer-events-none z-20"
        />

        {/* Centered Full-Height Story Stage */}
        <div className="relative w-full h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="relative w-full h-full"
            >
              {/* Step 0+: Brush-Script Write-On Heading */}
              <div className="absolute top-[11%] sm:top-[9.5%] inset-x-14 sm:inset-x-24 text-center z-20 pointer-events-none">
                <motion.h3
                  initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
                  animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="text-4xl sm:text-6xl md:text-7xl font-script text-[#9E1B32] drop-shadow-[0_2px_6px_rgba(255,255,255,0.65)] leading-tight"
                >
                  {activeSlide.heading}
                </motion.h3>
              </div>

              {/* Step 2+: Scroll-Driven Traits OR Couple Names & Date */}
              <div className="absolute top-[22%] sm:top-[22%] inset-x-8 text-center z-20 pointer-events-none">
                {activeSlide.traits.length > 0 ? (
                  <AnimatePresence mode="wait">
                    {activeTraitIndex >= 0 && (
                      <motion.p
                        key={`${activeSlide.id}-trait-${activeTraitIndex}`}
                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.96 }}
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                        className="text-xl sm:text-3xl md:text-4xl font-serif-luxury italic font-bold text-[#0B1839] tracking-wide drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"
                      >
                        {currentTrait}
                      </motion.p>
                    )}
                  </AnimatePresence>
                ) : (
                  <AnimatePresence>
                    {subStep >= 2 && (
                      <motion.div
                        key="couple-details"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.38 }}
                        className="space-y-1"
                      >
                        <p className="text-2xl sm:text-4xl md:text-5xl font-serif-luxury font-bold text-[#0B1839] tracking-wide drop-shadow-[0_1px_2px_rgba(255,255,255,0.75)]">
                          {activeSlide.coupleNames}
                        </p>
                        <p className="text-base sm:text-xl md:text-2xl font-serif-luxury font-semibold italic text-[#7A1424]">
                          {activeSlide.weddingDate}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>

              {/* Step 2+: Cumulative Spring-Pop Personality Stickers */}
              <AnimatePresence>
                {activeSlide.stickers.map((st) =>
                  subStep >= st.revealAtStep ? (
                    <motion.img
                      key={st.src}
                      src={st.src}
                      alt={st.alt}
                      initial={{ opacity: 0, scale: 0.35, rotate: st.rotate - 12 }}
                      animate={{ opacity: 1, scale: 1, rotate: st.rotate }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 18,
                        delay: st.delay
                      }}
                      className={`absolute ${st.className} h-auto object-contain pointer-events-none z-10 drop-shadow-[0_8px_16px_rgba(11,24,57,0.28)]`}
                    />
                  ) : null
                )}
              </AnimatePresence>

              {/* Step 1+: Full-Body Transparent Subject Cutout Anchored at Bottom Center */}
              <AnimatePresence>
                {subStep >= 1 && (
                  <motion.div
                    key={`${activeSlide.id}-person`}
                    initial={{ opacity: 0, y: 34, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.96 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 ${activeSlide.personHeightClass} w-auto max-w-[76%] sm:max-w-[54%] z-[15] pointer-events-none flex items-end justify-center`}
                  >
                    <img
                      src={activeSlide.personSrc}
                      alt={activeSlide.personAlt}
                      className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(11,24,57,0.34)]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
