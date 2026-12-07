import React, { useState, useRef, useEffect } from 'react'
import { Globe, Sparkles, Orbit, Check } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { AudioPlayer } from './AudioPlayer'
import { ThemeSwitcher } from './ThemeSwitcher'
import { GALAXY_THEMES } from '../data/galaxyThemes'

/**
 * Minimalist Floating Corner Controls:
 * - Left Corner: Sacred Ganpati PNG
 * - Right Corner:
 *   1. Background Switcher: Toggle between [✨ Bokeh Stars] and [🌌 Spiral Galaxy]
 *   2. Bokeh Palette Menu (when Bokeh is active): Pick from 5 authentic color themes
 *   3. Language Switcher (EN | ગુજરાતી)
 *   4. Music Toggle (AudioPlayer)
 */
export const Navbar = ({
  onReplayEnvelope,
  audioTrigger,
  activeBackground = 'bokeh',
  onToggleBackground,
  bokehTheme = 'theme-gold',
  onSelectBokehTheme
}) => {
  const { content, language, setLanguage } = useLanguage()
  const [showPaletteMenu, setShowPaletteMenu] = useState(false)
  const paletteMenuRef = useRef(null)

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'gu' : 'en')
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Close palette menu if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (paletteMenuRef.current && !paletteMenuRef.current.contains(e.target)) {
        setShowPaletteMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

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

      {/* 2. RIGHT CORNER: FLOATING CONTROLS DOCK */}
      <div className="fixed top-3 right-3 sm:top-5 sm:right-5 z-50 flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
        {/* Button 0: Luxury Theme Switcher (Default / Colorways) */}
        <ThemeSwitcher />

        {/* Button 1: Cosmic Background Switcher */}
        <div className="relative flex items-center gap-1" ref={paletteMenuRef}>
          <button
            onClick={onToggleBackground}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-[#D8C4AC]/50 bg-[#1A0306]/85 hover:bg-[#360A0E] hover:border-[#C8A49F] backdrop-blur-md text-[#EEE4DA] text-xs font-semibold tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.85)] cursor-pointer"
            aria-label="Switch Cosmic Background"
            title={
              activeBackground === 'bokeh'
                ? 'Current: Bokeh Stars (Click to switch to Spiral Galaxy)'
                : 'Current: Spiral Galaxy (Click to switch to Bokeh Stars)'
            }
          >
            {activeBackground === 'bokeh' ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#F4E2BB]" />
                <span className="text-[10px] sm:text-[11px] font-sans-refined uppercase tracking-wider text-[#D8C4AC]">
                  Bokeh
                </span>
              </>
            ) : (
              <>
                <Orbit className="w-3.5 h-3.5 text-[#C8A49F]" />
                <span className="text-[10px] sm:text-[11px] font-sans-refined uppercase tracking-wider text-[#D8C4AC]">
                  Galaxy
                </span>
              </>
            )}
          </button>

          {/* Optional Palette Selector for Bokeh Mode */}
          {activeBackground === 'bokeh' && (
            <div className="relative">
              <button
                onClick={() => setShowPaletteMenu((prev) => !prev)}
                className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-300 cursor-pointer backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.8)] ${
                  showPaletteMenu
                    ? 'border-[#EEE4DA] bg-[#360A0E] scale-105'
                    : 'border-[#D8C4AC]/50 bg-[#1A0306]/85 hover:border-[#C8A49F]'
                }`}
                aria-label="Select Bokeh Colors"
                title="Select Bokeh Color Palette"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full shadow-sm"
                  style={{ backgroundColor: GALAXY_THEMES[bokehTheme]?.accentColor || '#ffb300' }}
                />
              </button>

              {/* Dropdown Floating Palette Bar */}
              {showPaletteMenu && (
                <div className="absolute right-0 top-full mt-2 p-2 rounded-2xl bg-[#140204]/95 border border-[#D8C4AC]/60 shadow-[0_12px_35px_rgba(0,0,0,0.95)] backdrop-blur-lg flex items-center gap-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                  <span className="text-[9px] font-sans-refined uppercase tracking-widest text-[#D8C4AC]/70 px-1 hidden sm:inline">
                    Palettes:
                  </span>
                  {Object.values(GALAXY_THEMES).map((theme) => {
                    const isSelected = bokehTheme === theme.id
                    return (
                      <button
                        key={theme.id}
                        onClick={() => {
                          onSelectBokehTheme(theme.id)
                          setShowPaletteMenu(false)
                        }}
                        title={theme.name}
                        className={`relative w-5 h-5 rounded-full bg-gradient-to-tr ${theme.previewGradient} transition-transform duration-200 cursor-pointer shadow-md ${
                          isSelected
                            ? 'ring-2 ring-white ring-offset-2 ring-offset-[#140204] scale-110'
                            : 'hover:scale-110 opacity-80 hover:opacity-100'
                        }`}
                      >
                        {isSelected && (
                          <Check className="w-3 h-3 text-white absolute inset-0 m-auto drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Button 2: Language Switcher (EN | ગુજરાતી) */}
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-[#D8C4AC]/50 bg-[#1A0306]/85 hover:bg-[#360A0E] hover:border-[#C8A49F] backdrop-blur-md text-[#EEE4DA] text-xs font-semibold tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.85)] cursor-pointer"
          aria-label="Switch Language"
          title="Switch Language (English / ગુજરાતી)"
        >
          <Globe className="w-3.5 h-3.5 text-[#C8A49F]" />
          <span className={language === 'en' ? 'text-[#C8A49F] font-bold' : 'text-[#D8C4AC]/70'}>
            EN
          </span>
          <span className="text-[#D8C4AC]/40">|</span>
          <span
            className={`font-gujarati ${
              language === 'gu' ? 'text-[#C8A49F] font-bold' : 'text-[#D8C4AC]/70'
            }`}
          >
            ગુજરાતી
          </span>
        </button>

        {/* Button 3: Music On/Off Toggle */}
        <AudioPlayer autoPlayTrigger={audioTrigger} />
      </div>
    </>
  )
}
