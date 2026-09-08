import React, { createContext, useContext, useState, useEffect } from 'react'
import weddingData from '../data/weddingContent.json'

const LanguageContext = createContext(null)

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('weddingLanguage')
      return saved === 'gu' || saved === 'en' ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  const setLanguage = (lang) => {
    if (lang === 'en' || lang === 'gu') {
      setLanguageState(lang)
      try {
        localStorage.setItem('weddingLanguage', lang)
      } catch (err) {
        console.warn('Unable to persist language to localStorage', err)
      }
    }
  }

  useEffect(() => {
    document.documentElement.lang = language === 'gu' ? 'gu' : 'en'
  }, [language])

  // Helper to safely resolve nested dot notation keys: t('invitation.ganeshMantra')
  const t = (path) => {
    const keys = path.split('.')
    let current = weddingData[language]
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key]
      } else {
        // Fallback to English if not present
        let fallback = weddingData['en']
        for (const fbKey of keys) {
          if (fallback && fallback[fbKey] !== undefined) {
            fallback = fallback[fbKey]
          } else {
            return path
          }
        }
        return fallback
      }
    }
    return current
  }

  const value = {
    language,
    setLanguage,
    t,
    content: weddingData[language] || weddingData.en,
    meta: weddingData.meta,
    isGujarati: language === 'gu'
  }

  return (
    <LanguageContext.Provider value={value}>
      <div className={language === 'gu' ? 'font-gujarati' : 'font-serif-luxury'}>
        {children}
      </div>
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
