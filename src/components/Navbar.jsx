import React, { useEffect, useRef, useState } from 'react'
import { Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { AudioPlayer } from './AudioPlayer'

/**
 * Minimalist Floating Corner Controls:
 * - Sacred Ganpati PNG: Starts centered inside HeroBanner above "Shree Ganeshay Namah"
 *   and smoothly glides & scales down to the Top-Left Corner as the user scrolls.
 * - Right Corner:
 *   1. Language Switcher (EN | ગુજરાતી)
 *   2. Music Toggle (AudioPlayer)
 */
export const Navbar = ({
  onReplayEnvelope,
  audioTrigger
}) => {
  const { language, setLanguage } = useLanguage()
  const cornerSlotRef = useRef(null)
  const ganpatiRef = useRef(null)
  const [heroGanpatiWidth, setHeroGanpatiWidth] = useState(100)

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'gu' : 'en')
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    let rafId = 0
    let cachedStart = null
    let cachedEnd = null

    const measureSlots = () => {
      const heroEl = document.getElementById('hero-ganpati-slot')
      const cornerEl = cornerSlotRef.current
      if (!heroEl || !cornerEl) return

      const heroRect = heroEl.getBoundingClientRect()
      const cornerRect = cornerEl.getBoundingClientRect()
      const scrollY = window.scrollY || 0

      cachedStart = {
        left: heroRect.left,
        docTop: heroRect.top + scrollY,
        width: heroRect.width || 100
      }
      cachedEnd = {
        left: cornerRect.left,
        top: cornerRect.top,
        width: cornerRect.width || 50
      }
      setHeroGanpatiWidth(cachedStart.width)
    }

    const updatePosition = () => {
      rafId = 0
      const el = ganpatiRef.current
      if (!el) return
      const scrollY = Math.max(0, window.scrollY || 0)
      if (!cachedStart || !cachedEnd || scrollY < 4) measureSlots()
      if (!cachedStart || !cachedEnd) return
      const travelDist = Math.max(200, window.innerHeight * 0.56)
      const rawProgress = Math.min(1, Math.max(0, scrollY / travelDist))
      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      const t = prefersReduced
        ? (rawProgress > 0.35 ? 1 : 0)
        : rawProgress * rawProgress * (3 - 2 * rawProgress)

      const startX = cachedStart.left
      const startY = cachedStart.docTop
      const endX = cachedEnd.left
      const endY = cachedEnd.top
      const endScale = cachedEnd.width / cachedStart.width

      const x = startX + (endX - startX) * t
      const y = startY + (endY - startY) * t
      const scale = 1 + (endScale - 1) * t

      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
    }

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition)
      }
    }

    const handleResize = () => {
      measureSlots()
      scheduleUpdate()
    }

    measureSlots()
    updatePosition()

    const heroEl = document.getElementById('hero-ganpati-slot')
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null
    if (ro) {
      if (heroEl) ro.observe(heroEl)
      if (heroEl?.parentElement) ro.observe(heroEl.parentElement)
      if (cornerSlotRef.current) ro.observe(cornerSlotRef.current)
    }
    document.fonts?.ready?.then(handleResize).catch(() => {})

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', handleResize)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      if (ro) ro.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <>
      {/* Invisible Target Anchor Defining Top-Left Corner Destination Geometry */}
      <div
        ref={cornerSlotRef}
        className="fixed top-3 left-3 sm:top-5 sm:left-5 w-[42px] sm:w-[50px] md:w-[56px] aspect-[239/285] pointer-events-none select-none opacity-0"
        aria-hidden="true"
      />

      {/* 1. FLOATING SACRED GANPATI: Center of Hero on load -> glides to Top-Left Corner on scroll */}
      <a
        ref={ganpatiRef}
        href="#home"
        onClick={handleLogoClick}
        aria-label="Shree Ganesh - Scroll to top"
        title="Shree Ganesh - Scroll to top"
        style={{ width: `${heroGanpatiWidth}px`, transformOrigin: 'top left' }}
        className="fixed top-0 left-0 z-40 pointer-events-auto will-change-transform block group cursor-pointer aspect-[239/285]"
      >
        <img
          src="/assets/Ganpati.png"
          alt="Lord Ganesha"
          loading="eager"
          fetchPriority="high"
          className="w-full h-full object-contain filter drop-shadow-[0_6px_22px_rgba(0,0,0,0.92)] select-none transition-transform duration-300 group-hover:scale-105 active:scale-95"
        />
      </a>

      {/* 2. FLOATING CONTROLS DOCK (Mobile: small round buttons at bottom-right corner; Desktop: top-right pills) */}
      <div className="fixed bottom-4 right-3 sm:bottom-auto sm:top-5 sm:right-5 z-40 flex flex-col sm:flex-row items-center gap-2 pointer-events-auto">
        {/* Button 1: Language Switcher (EN | ગુજરાતી) */}
        <button
          onClick={toggleLanguage}
          className="flex items-center justify-center w-9 h-9 p-0 sm:w-auto sm:h-auto sm:gap-1.5 sm:px-3 sm:py-1.5 rounded-full border border-[#E0C58F]/50 bg-[#0B1839]/90 hover:bg-[#3C5070] hover:border-[#E0C58F] backdrop-blur-md text-[#F5F0E9] text-xs font-semibold tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.85)] cursor-pointer"
          aria-label="Switch Language"
          title="Switch Language (English / ગુજરાતી)"
        >
          <span className="sm:hidden text-[10px] font-bold text-[#E0C58F] leading-none">
            {language === 'en' ? 'EN' : 'ગુ'}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#D9CBC2]" />
            <span className={language === 'en' ? 'text-[#E0C58F] font-bold' : 'text-[#D9CBC2]/70'}>
              EN
            </span>
            <span className="text-[#E0C58F]/40">|</span>
            <span
              className={`font-gujarati ${
                language === 'gu' ? 'text-[#E0C58F] font-bold' : 'text-[#D9CBC2]/70'
              }`}
            >
              ગુજરાતી
            </span>
          </span>
        </button>

        {/* Button 2: Music On/Off Toggle */}
        <AudioPlayer autoPlayTrigger={audioTrigger} />
      </div>
    </>
  )
}
