import React, { useState, useEffect } from 'react'
import { Menu, X, MailOpen, Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { AudioPlayer } from './AudioPlayer'

export const Navbar = ({ onReplayEnvelope, audioTrigger }) => {
  const { content, language, setLanguage, isGujarati } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: content.navigation.home, href: '#home' },
    { label: content.navigation.invitation || 'Invitation', href: '#invitation' },
    { label: content.navigation.vows || 'Sacred Vows', href: '#vows' },
    { label: content.navigation.story, href: '#story' },
    { label: content.navigation.events, href: '#events' },
    { label: content.navigation.venue, href: '#venue' },
    { label: content.navigation.gallery, href: '#gallery' },
    { label: content.navigation.rsvp, href: '#rsvp' }
  ]

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'gu' : 'en')
  }

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#1A0306]/95 backdrop-blur-md py-3 shadow-[0_4px_30px_rgba(0,0,0,0.85)] border-b border-[#D8C4AC]/30'
          : 'bg-gradient-to-b from-[#1A0306]/90 via-[#1A0306]/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Monogram Brand Mark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full border border-[#D8C4AC] flex items-center justify-center bg-[#4D0E13] text-[#EEE4DA] font-serif-luxury text-sm font-semibold shadow-sm group-hover:border-[#C8A49F] transition-colors">
            K&N
          </div>
          <span className="font-royal text-base sm:text-lg tracking-wider text-[#EEE4DA] group-hover:text-[#C8A49F] transition-colors">
            {content.couple.bride} & {content.couple.groom}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xs lg:text-sm uppercase tracking-[0.2em] text-[#D8C4AC] hover:text-[#EEE4DA] font-sans-refined transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-[1px] after:bg-[#C8A49F] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls: Audio + Language Toggle + Replay Envelope + Mobile Menu */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Audio Player Toggle */}
          <AudioPlayer autoPlayTrigger={audioTrigger} />

          {/* Re-Open Invitation Envelope Button */}
          <button
            onClick={onReplayEnvelope}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D8C4AC]/40 bg-[#360A0E]/80 text-[#D8C4AC] hover:text-[#EEE4DA] hover:border-[#D8C4AC] text-xs font-sans-refined uppercase tracking-widest transition-all duration-300 shadow-sm"
            title="Replay Envelope Opening"
          >
            <MailOpen className="w-3.5 h-3.5 text-[#C8A49F]" />
            <span className="hidden lg:inline">{content.navigation.replay}</span>
          </button>

          {/* Language Switcher Button (EN | ગુજરાતી) */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-[#D8C4AC] bg-[#360A0E] text-[#EEE4DA] hover:bg-[#4D0E13] hover:border-[#C8A49F] text-xs font-semibold tracking-wider transition-all duration-300 shadow-md cursor-pointer"
            aria-label="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#C8A49F]" />
            <span className={language === 'en' ? 'text-[#C8A49F] font-bold' : 'text-[#D8C4AC]/70'}>
              EN
            </span>
            <span className="text-[#D8C4AC]/50">|</span>
            <span
              className={`font-gujarati ${
                language === 'gu' ? 'text-[#C8A49F] font-bold' : 'text-[#D8C4AC]/70'
              }`}
            >
              ગુજરાતી
            </span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#EEE4DA] hover:text-[#C8A49F] hover:bg-[#360A0E] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1A0306]/98 backdrop-blur-xl border-b border-[#D8C4AC]/40 px-6 py-5 shadow-2xl transition-all">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm uppercase tracking-widest text-[#EEE4DA] hover:text-[#C8A49F] font-sans-refined py-1.5 border-b border-[#D8C4AC]/20"
              >
                {item.label}
              </a>
            ))}

            {/* Mobile Replay Envelope Button */}
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onReplayEnvelope()
              }}
              className="flex items-center gap-2 pt-2 text-sm text-[#C8A49F] uppercase tracking-widest font-sans-refined"
            >
              <MailOpen className="w-4 h-4" />
              {content.navigation.replay}
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
