import React, { createContext, useContext, useState, useEffect, useMemo } from 'react'
import weddingData from '../data/weddingContent.json'
import { getSiteContextFromLocation, isGuestSelectedForEngagement } from '../utils/guestName'
import { transliterateToGujarati } from '../utils/transliterateGujarati'

const LanguageContext = createContext(null)

/**
 * Recursively merges brideSide overrides onto the base language content.
 * Plain objects are deep-merged; arrays and primitives replace the base value.
 */
function mergeContent(base, override) {
  if (!override || typeof override !== 'object' || Array.isArray(override)) {
    return override !== undefined ? override : base
  }
  const result = { ...base }
  for (const key of Object.keys(override)) {
    const val = override[key]
    if (val && typeof val === 'object' && !Array.isArray(val) && base?.[key] && typeof base[key] === 'object' && !Array.isArray(base[key])) {
      result[key] = mergeContent(base[key], val)
    } else if (val !== undefined) {
      result[key] = val
    }
  }
  return result
}

export const LanguageProvider = ({ children }) => {
  const [siteContext, setSiteContext] = useState(() => getSiteContextFromLocation())

  const [language, setLanguageState] = useState(() => {
    const initialContext = getSiteContextFromLocation()
    if (initialContext.lang) {
      return initialContext.lang
    }
    try {
      const saved = localStorage.getItem('weddingLanguage')
      return saved === 'gu' || saved === 'en' ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    const syncContext = () => {
      const nextContext = getSiteContextFromLocation()
      setSiteContext(nextContext)
      if (nextContext.lang) {
        setLanguageState(nextContext.lang)
      }
    }
    window.addEventListener('popstate', syncContext)
    return () => window.removeEventListener('popstate', syncContext)
  }, [])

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

  const { side, isBrideSide, hasEngagementFlag, guestName: rawGuestName } = siteContext

  const isSelectedForEngagement = useMemo(() => {
    return isGuestSelectedForEngagement({
      hasEngagementFlag,
      rawGuestName,
      selectedGuests: weddingData.meta?.engagementSelectedGuests || []
    })
  }, [hasEngagementFlag, rawGuestName])

  const guestName = useMemo(() => {
    if (!rawGuestName) return null
    return language === 'gu' ? transliterateToGujarati(rawGuestName) : rawGuestName
  }, [rawGuestName, language])

  const content = useMemo(() => {
    const baseLang = weddingData[language] || weddingData.en
    if (!isBrideSide) return baseLang
    const brideOverride = weddingData.brideSide?.[language] || weddingData.brideSide?.en
    return mergeContent(baseLang, brideOverride)
  }, [language, isBrideSide])

  // Update browser document title dynamically for side (Bride vs Groom), language & personalized guest
  useEffect(() => {
    const coupleLabel = isBrideSide
      ? `${content?.couple?.bride || 'Kajal'} & ${content?.couple?.groom || 'Nitesh'}`
      : `${content?.couple?.groom || 'Nitesh'} & ${content?.couple?.bride || 'Kajal'}`
    const invitationTitle = language === 'gu' ? 'શાહી લગ્ન આમંત્રણ' : 'Royal Wedding Invitation'
    const baseTitle = `${coupleLabel} | ${invitationTitle}`
    if (guestName) {
      const greeting = language === 'gu' ? `નમસ્તે ${guestName}` : `Hello ${guestName}`
      document.title = `${greeting} | ${baseTitle}`
    } else {
      document.title = baseTitle
    }
  }, [guestName, isBrideSide, language, content])

  // Helper to safely resolve nested dot notation keys: t('invitation.ganeshMantra')
  const t = (path) => {
    const keys = path.split('.')
    let current = content
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key]
      } else {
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
    content,
    meta: weddingData.meta,
    isGujarati: language === 'gu',
    side,
    isBrideSide,
    isSelectedForEngagement,
    guestName,
    rawGuestName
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
