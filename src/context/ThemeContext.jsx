import React, { createContext, useContext, useState, useEffect } from 'react'

/**
 * EXACT COLORWAYS PALETTE (Strict Source of Truth HEX & RGB values)
 * Provided in user requirements from reference image:
 * - Sapphire: #3C5070 (RGB: 48, 80, 112)
 * - Navy Blue: #0B1839 (RGB: 11, 24, 57)
 * - Quicksand: #E0C58F (RGB: 224, 197, 143)
 * - Swan Wing: #F5F0E9 (RGB: 245, 240, 233)
 * - Shellstone: #D9CBC2 (RGB: 217, 203, 194)
 */
export const COLORWAYS_PALETTE = [
  {
    name: 'Sapphire',
    hex: '#3C5070',
    rgb: '48, 80, 112',
    cmyk: '57%, 29%, 0%, 56%',
    role: 'Secondary surfaces, cards, controls, or supporting backgrounds',
    lightText: true
  },
  {
    name: 'Navy Blue',
    hex: '#0B1839',
    rgb: '11, 24, 57',
    cmyk: '81%, 58%, 0%, 78%',
    role: 'Deepest navy background, page foundation, and midnight surfaces',
    lightText: true
  },
  {
    name: 'Quicksand',
    hex: '#E0C58F',
    rgb: '224, 197, 143',
    cmyk: '0%, 19%, 36%, 12%',
    role: 'Warm accent & highlight color, filigree accents',
    lightText: false
  },
  {
    name: 'Swan Wing',
    hex: '#F5F0E9',
    rgb: '245, 240, 233',
    cmyk: '0%, 2%, 5%, 4%',
    role: 'Light backgrounds, primary light surfaces & crisp typography',
    lightText: false
  },
  {
    name: 'Shellstone',
    hex: '#D9CBC2',
    rgb: '217, 203, 194',
    cmyk: '0%, 95%, 99%, 15%',
    role: 'Secondary light surfaces, borders, muted areas & subtle accents',
    lightText: false
  }
]

export const DEFAULT_PALETTE = [
  { name: 'Royal Velvet', hex: '#4D0E13', role: 'Primary deep wine velvet accent' },
  { name: 'Velvet Night', hex: '#140204', role: 'Deepest midnight background' },
  { name: 'Warm Sand', hex: '#D8C4AC', role: 'Warm sand gold borders & accents' },
  { name: 'Paper Creme', hex: '#EEE4DA', role: 'Luminous cream typography' },
  { name: 'Rose Blush', hex: '#C8A49F', role: 'Soft champagne rose accents' }
]

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  // Default is the initial theme for users who have never selected another theme
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem('wedding_site_theme')
      return saved === 'colorways' ? 'colorways' : 'default'
    } catch {
      return 'default'
    }
  })

  // Synchronize document root attribute for CSS token switching
  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', theme)
      localStorage.setItem('wedding_site_theme', theme)
    } catch (e) {
      console.warn('Could not persist theme preference', e)
    }
  }, [theme])

  const setTheme = (newTheme) => {
    if (newTheme === 'colorways' || newTheme === 'default') {
      setThemeState(newTheme)
    }
  }

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'colorways' ? 'default' : 'colorways'))
  }

  const isColorways = theme === 'colorways'
  const isDefault = theme === 'default'

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        isColorways,
        isDefault,
        colorwaysPalette: COLORWAYS_PALETTE,
        defaultPalette: DEFAULT_PALETTE
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
