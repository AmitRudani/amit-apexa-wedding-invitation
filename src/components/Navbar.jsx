import React from 'react'
import { Globe, Sparkles, Orbit } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { AudioPlayer } from './AudioPlayer'

/**
 * Minimalist Floating Corner Controls:
 * - Left Corner: Sacred Ganpati PNG
 * - Right Corner:
 *   1. Background Switcher: Toggle between [✨ Bokeh Stars] and [🌌 Spiral Galaxy]
 *   2. Language Switcher (EN | ગુજરાતી)
 *   3. Music Toggle (AudioPlayer)
 */
export const Navbar = ({
  onReplayEnvelope,
  audioTrigger,
  activeBackground = 'bokeh',
  onToggleBackground
}) => {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'gu' : 'en')
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* 1. LEFT CORNER: SACRED GANPATI (No border, original ratio, slightly increased size) */}
      <div className="fixed top-3 left-3 sm:top-5 sm:left-5 z-50 pointer-events-auto">
        <a
          href="#home"
          onClick={handleLogoClick}
          aria-label="Shree Ganesh - Scroll to top"
          title="Shree Ganesh - Scroll to top"
          className="block group cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          <img
            src="/assets/Ganpati.png"
            alt="Lord Ganesha"
            className="w-[42px] sm:w-[50px] md:w-[56px] h-auto aspect-[239/285] object-contain filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] select-none"
          />
        </a>
      </div>

      {/* 2. FLOATING CONTROLS DOCK (Mobile: small round buttons at bottom-right corner; Desktop: top-right pills) */}
      <div className="fixed bottom-4 right-3 sm:bottom-auto sm:top-5 sm:right-5 z-50 flex flex-col sm:flex-row items-center gap-2 pointer-events-auto">
        {/* Button 1: Cosmic Background Switcher */}
        <button
          onClick={onToggleBackground}
          className="flex items-center justify-center w-9 h-9 p-0 sm:w-auto sm:h-auto sm:gap-1.5 sm:px-3 sm:py-1.5 rounded-full border border-[#E0C58F]/50 bg-[#0B1839]/90 hover:bg-[#3C5070] hover:border-[#E0C58F] backdrop-blur-md text-[#F5F0E9] text-xs font-semibold tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.85)] cursor-pointer"
          aria-label="Switch Cosmic Background"
          title={
            activeBackground === 'bokeh'
              ? 'Current: Bokeh Stars (Click to switch to Spiral Galaxy)'
              : 'Current: Spiral Galaxy (Click to switch to Bokeh Stars)'
          }
        >
          {activeBackground === 'bokeh' ? (
            <>
              <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#E0C58F]" />
              <span className="hidden sm:inline text-[11px] font-sans-refined uppercase tracking-wider text-[#E0C58F]">
                Bokeh
              </span>
            </>
          ) : (
            <>
              <Orbit className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#D9CBC2]" />
              <span className="hidden sm:inline text-[11px] font-sans-refined uppercase tracking-wider text-[#E0C58F]">
                Galaxy
              </span>
            </>
          )}
        </button>

        {/* Button 2: Language Switcher (EN | ગુજરાતી) */}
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

        {/* Button 3: Music On/Off Toggle */}
        <AudioPlayer autoPlayTrigger={audioTrigger} />
      </div>
    </>
  )
}
