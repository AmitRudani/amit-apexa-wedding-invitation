import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palette, Check, Sparkles, X, ChevronRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

/**
 * ThemeSwitcher Component
 * 
 * Elegant, accessible theme switcher allowing users to toggle between:
 * 1. Default (Classic Royal Burgundy & Sand Gold)
 * 2. Colorways (Sapphire #3C5070, Navy Blue #0B1839, Quicksand #E0C58F, Swan Wing #F5F0E9, Shellstone #D9CBC2)
 * 
 * Features:
 * - Full keyboard accessibility (Tab, Enter, Space, Escape)
 * - Accessible label "Change theme" / "Switch theme"
 * - Clear active theme indication
 * - Responsive on desktop, tablet, and mobile
 * - Displays exact Colorway names, visual swatches, and exact HEX codes as required by Section 8
 */
export const ThemeSwitcher = ({ className = '' }) => {
  const { theme, setTheme, isColorways, isDefault, colorwaysPalette, defaultPalette } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)
  const triggerRef = useRef(null)

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <div className={`relative ${className}`} ref={menuRef}>
      {/* 1. Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Change theme"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title={isColorways ? 'Current theme: Colorways (Click to change)' : 'Current theme: Default (Click to change)'}
        className={`group flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border backdrop-blur-md text-xs font-semibold tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.85)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          isColorways
            ? 'border-[#E0C58F]/60 bg-[#0B1839]/90 text-[#F5F0E9] hover:bg-[#3C5070] hover:border-[#E0C58F] focus:ring-[#E0C58F] focus:ring-offset-[#0B1839]'
            : 'border-[#D8C4AC]/50 bg-[#1A0306]/85 text-[#EEE4DA] hover:bg-[#360A0E] hover:border-[#C8A49F] focus:ring-[#D8C4AC] focus:ring-offset-[#140204]'
        }`}
      >
        {/* Dynamic Dual-Color Swatch Icon */}
        <div className="relative flex items-center justify-center">
          <Palette className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''} ${
            isColorways ? 'text-[#E0C58F]' : 'text-[#D8C4AC]'
          }`} />
          {/* Active color pip */}
          <span
            className="absolute -top-1 -right-1 w-2 h-2 rounded-full border border-white/60 shadow-sm"
            style={{ backgroundColor: isColorways ? '#3C5070' : '#4D0E13' }}
          />
        </div>

        <span className="hidden xs:inline-block font-sans-refined uppercase text-[10px] sm:text-[11px] tracking-wider">
          {isColorways ? 'Colorways' : 'Theme'}
        </span>

        {/* Small Active Tag */}
        <span
          className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold uppercase tracking-wider hidden sm:inline-block ${
            isColorways
              ? 'bg-[#E0C58F]/20 text-[#E0C58F] border border-[#E0C58F]/40'
              : 'bg-[#D8C4AC]/20 text-[#D8C4AC] border border-[#D8C4AC]/30'
          }`}
        >
          {isColorways ? 'Sapphire' : 'Default'}
        </span>
      </button>

      {/* 2. Theme Modal / Popover Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            role="dialog"
            aria-label="Theme Selection"
            className="fixed inset-x-3 top-16 sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:mt-2.5 w-auto sm:w-[380px] md:w-[410px] rounded-3xl border shadow-[0_20px_60px_rgba(0,0,0,0.95),0_0_40px_rgba(0,0,0,0.7)] backdrop-blur-2xl p-4 sm:p-5 z-50 text-left select-none overflow-hidden theme-dialog-panel"
            style={{
              backgroundColor: isColorways ? 'rgba(11, 24, 57, 0.98)' : 'rgba(20, 2, 4, 0.98)',
              borderColor: isColorways ? 'rgba(224, 197, 143, 0.45)' : 'rgba(216, 196, 172, 0.45)'
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-white/10">
              <div>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E0C58F]" />
                  <h3 className="font-royal text-sm sm:text-base tracking-wider text-[#FFFFFF] font-bold">
                    Theme Selection
                  </h3>
                </div>
                <p className="text-[10px] sm:text-[11px] font-serif-luxury italic text-[#D9CBC2]/80 mt-0.5">
                  Switch between the original Royal Velvet theme and the Editorial Colorways collection.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close theme switcher"
                className="w-6 h-6 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Theme Options Container */}
            <div className="space-y-3 max-h-[70vh] sm:max-h-[500px] overflow-y-auto pr-1">

              {/* ----------------- OPTION 1: DEFAULT THEME ----------------- */}
              <button
                type="button"
                onClick={() => {
                  setTheme('default')
                  setIsOpen(false)
                }}
                className={`w-full text-left rounded-2xl p-3 sm:p-3.5 border transition-all duration-300 cursor-pointer flex flex-col gap-2 relative ${
                  isDefault
                    ? 'border-[#D8C4AC] bg-[#360A0E]/80 shadow-[0_4px_16px_rgba(216,196,172,0.25)] ring-1 ring-[#D8C4AC]'
                    : 'border-white/10 bg-black/25 hover:border-white/30 hover:bg-black/40'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      isDefault ? 'border-[#D8C4AC] bg-[#4D0E13]' : 'border-white/40'
                    }`}>
                      {isDefault && <Check className="w-2.5 h-2.5 text-[#F4E2BB]" />}
                    </span>
                    <div>
                      <span className="text-xs sm:text-sm font-royal font-bold text-[#FFFFFF] tracking-wider block">
                        Default Theme
                      </span>
                      <span className="text-[9.5px] sm:text-[10.5px] font-serif-luxury italic text-[#D8C4AC]/80">
                        Classic Royal Burgundy & Warm Sand Gold
                      </span>
                    </div>
                  </div>

                  {isDefault && (
                    <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#D8C4AC]/20 text-[#F4E2BB] border border-[#D8C4AC]/40 font-semibold shrink-0">
                      Active
                    </span>
                  )}
                </div>

                {/* Swatches preview for Default */}
                <div className="flex items-center gap-1.5 pt-1">
                  {defaultPalette.map((c, i) => (
                    <div
                      key={i}
                      className="flex-1 h-5 rounded-md border border-white/20 shadow-sm relative group/swatch"
                      style={{ backgroundColor: c.hex }}
                      title={`${c.name}: ${c.hex}`}
                    />
                  ))}
                </div>
              </button>

              {/* ----------------- OPTION 2: COLORWAYS THEME ----------------- */}
              <button
                type="button"
                onClick={() => {
                  setTheme('colorways')
                  setIsOpen(false)
                }}
                className={`w-full text-left rounded-2xl p-3 sm:p-3.5 border transition-all duration-300 cursor-pointer flex flex-col gap-2 relative ${
                  isColorways
                    ? 'border-[#E0C58F] bg-[#0B1839]/85 shadow-[0_4px_20px_rgba(224,197,143,0.3)] ring-1 ring-[#E0C58F]'
                    : 'border-white/10 bg-black/25 hover:border-white/30 hover:bg-black/40'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      isColorways ? 'border-[#E0C58F] bg-[#3C5070]' : 'border-white/40'
                    }`}>
                      {isColorways && <Check className="w-2.5 h-2.5 text-[#E0C58F]" />}
                    </span>
                    <div>
                      <span className="text-xs sm:text-sm font-royal font-bold text-[#FFFFFF] tracking-wider block">
                        Colorways Theme
                      </span>
                      <span className="text-[9.5px] sm:text-[10.5px] font-serif-luxury italic text-[#E0C58F]/90">
                        Editorial Sapphire & Navy Blue Collection
                      </span>
                    </div>
                  </div>

                  {isColorways && (
                    <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#E0C58F]/20 text-[#E0C58F] border border-[#E0C58F]/40 font-semibold shrink-0">
                      Active
                    </span>
                  )}
                </div>

                {/* 5 Exact Colorways Swatches matching Section 8 Specification */}
                <div className="mt-1 space-y-1.5 w-full bg-black/35 rounded-xl p-2.5 border border-white/10">
                  <div className="text-[9px] font-sans-refined uppercase tracking-widest text-[#E0C58F] font-bold mb-1">
                    Exact Palette Specification:
                  </div>

                  {colorwaysPalette.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-2 px-2 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {/* Visual Swatch Pill */}
                        <span
                          className="w-5 h-5 rounded-md border border-white/30 shrink-0 shadow-sm"
                          style={{ backgroundColor: item.hex }}
                        />
                        <span className="text-xs font-semibold text-[#FFFFFF] tracking-wide truncate">
                          {item.name}
                        </span>
                      </div>

                      {/* Exact HEX value as source of truth */}
                      <span className="font-mono text-xs font-bold text-[#E0C58F] bg-black/40 px-2 py-0.5 rounded border border-white/10 shrink-0">
                        {item.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </button>

            </div>

            {/* Footer note */}
            <div className="mt-3 pt-2.5 border-t border-white/10 text-center">
              <span className="text-[10px] font-serif-luxury italic text-white/60">
                Selection is persisted automatically across visits.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
