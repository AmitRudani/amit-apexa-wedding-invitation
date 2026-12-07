const RESERVED_SEGMENTS = new Set(['index.html', 'assets', 'favicon.ico', 'robots.txt', 'sitemap.xml'])

const LANG_ALIASES = {
  en: 'en',
  eng: 'en',
  english: 'en',
  gu: 'gu',
  guj: 'gu',
  gujarati: 'gu'
}

function parseLangValue(value) {
  if (!value) return null
  return LANG_ALIASES[String(value).trim().toLowerCase()] || null
}

/**
 * Formats a raw URL guest slug (e.g. "ramnikbhai-patel" or "ramnikbhai")
 * into a clean display name (e.g. "Ramnikbhai Patel" or "Ramnikbhai").
 */
export function formatGuestName(raw) {
  if (!raw || typeof raw !== 'string') return null

  let decoded = raw
  try {
    decoded = decodeURIComponent(raw)
  } catch {
    decoded = raw
  }

  const cleaned = decoded
    .replace(/[-_+]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (!cleaned) return null

  // Prevent overly long garbage paths from breaking UI
  const limited = cleaned.slice(0, 60).trim()

  // Capitalize ASCII words cleanly while preserving Unicode (e.g. Gujarati) text
  return limited
    .split(' ')
    .filter(Boolean)
    .map((word) => word.replace(/^[a-z]/, (ch) => ch.toUpperCase()))
    .join(' ')
}

/**
 * Extracts active wedding side ('groom' | 'bride'), optional URL-specified language
 * ('en' | 'gu' | null), and optional personalized guest name from the URL.
 *
 * Examples:
 * - /                           -> { side: 'groom', isBrideSide: false, lang: null, guestName: null }
 * - /ramnikbhai                 -> { side: 'groom', isBrideSide: false, lang: null, guestName: 'Ramnikbhai' }
 * - /gu/ramnikbhai              -> { side: 'groom', isBrideSide: false, lang: 'gu', guestName: 'Ramnikbhai' }
 * - /en/ramnikbhai              -> { side: 'groom', isBrideSide: false, lang: 'en', guestName: 'Ramnikbhai' }
 * - /bride/gu/ramnikbhai        -> { side: 'bride', isBrideSide: true,  lang: 'gu', guestName: 'Ramnikbhai' }
 * - /gu/bride/ramnikbhai        -> { side: 'bride', isBrideSide: true,  lang: 'gu', guestName: 'Ramnikbhai' }
 * - /bride/ramnikbhai?lang=en   -> { side: 'bride', isBrideSide: true,  lang: 'en', guestName: 'Ramnikbhai' }
 * - /groom/thaltejbhai?lang=en  -> { side: 'groom', isBrideSide: false, lang: 'en', guestName: 'Thaltejbhai' }
 */
export function getSiteContextFromLocation(loc = typeof window !== 'undefined' ? window.location : null) {
  if (!loc) {
    return { side: 'groom', isBrideSide: false, lang: null, guestName: null }
  }

  const params = new URLSearchParams(loc.search || '')
  const sideParam = (params.get('side') || '').toLowerCase()
  let side = sideParam === 'bride' || params.has('bride') ? 'bride' : 'groom'

  let lang = parseLangValue(params.get('lang') || params.get('language'))
  if (!lang) {
    if (params.has('gu') || params.has('gujarati')) lang = 'gu'
    else if (params.has('en') || params.has('english')) lang = 'en'
  }

  const pathname = (loc.pathname || '').replace(/^\/+|\/+$/g, '')
  const segments = pathname ? pathname.split('/').filter(Boolean) : []

  // Consume leading side/lang tokens in any order (e.g. /bride/gu/name or /gu/bride/name)
  let startIdx = 0
  while (startIdx < segments.length) {
    const token = segments[startIdx].toLowerCase()
    if (token === 'bride') {
      if (sideParam !== 'groom') side = 'bride'
      startIdx++
    } else if (token === 'groom') {
      if (sideParam !== 'bride') side = 'groom'
      startIdx++
    } else {
      const matchedLang = parseLangValue(token)
      if (matchedLang) {
        if (!lang) lang = matchedLang
        startIdx++
      } else {
        break
      }
    }
  }

  let endIdx = segments.length
  // Also allow trailing lang token when guest name comes before it (e.g. /ramnikbhai/gu)
  if (endIdx - startIdx >= 2) {
    const trailingLang = parseLangValue(segments[endIdx - 1])
    if (trailingLang) {
      if (!lang) lang = trailingLang
      endIdx--
    }
  }

  const guestSegments = segments.slice(startIdx, endIdx)

  let guestName = null
  const queryRaw = params.get('name') || params.get('guest') || params.get('to')
  if (queryRaw) {
    guestName = formatGuestName(queryRaw)
  } else if (guestSegments.length > 0) {
    const firstGuestSeg = guestSegments[0]
    if (!RESERVED_SEGMENTS.has(firstGuestSeg.toLowerCase()) && !/\.[a-z0-9]{1,6}$/i.test(firstGuestSeg)) {
      guestName = formatGuestName(guestSegments.join(' '))
    }
  }

  return {
    side,
    isBrideSide: side === 'bride',
    lang,
    guestName
  }
}

export function getGuestNameFromLocation(loc) {
  return getSiteContextFromLocation(loc).guestName
}
