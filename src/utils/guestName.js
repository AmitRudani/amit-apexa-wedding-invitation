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

const ENGAGEMENT_TOKENS = new Set(['engagement', 'vip', 'sagai'])

function isTruthyQueryFlag(params, key) {
  if (!params.has(key)) return false
  const val = (params.get(key) || '').trim().toLowerCase()
  return val !== '0' && val !== 'false' && val !== 'no'
}

/**
 * Extracts active wedding side ('groom' | 'bride'), optional URL-specified language
 * ('en' | 'gu' | null), optional engagement unlock flag, and optional guest name.
 *
 * Examples:
 * - /                           -> { side: 'groom', isBrideSide: false, lang: null, hasEngagementFlag: false, guestName: null }
 * - /ramnikbhai                 -> { side: 'groom', isBrideSide: false, lang: null, hasEngagementFlag: false, guestName: 'Ramnikbhai' }
 * - /groom/engagement/en/guest  -> { side: 'groom', isBrideSide: false, lang: 'en', hasEngagementFlag: true,  guestName: 'Guest' }
 * - /bride/gu/guest?engagement=1-> { side: 'bride', isBrideSide: true,  lang: 'gu', hasEngagementFlag: true,  guestName: 'Guest' }
 */
export function getSiteContextFromLocation(loc = typeof window !== 'undefined' ? window.location : null) {
  if (!loc) {
    return { side: 'groom', isBrideSide: false, lang: null, hasEngagementFlag: false, guestName: null }
  }

  const params = new URLSearchParams(loc.search || '')
  const sideParam = (params.get('side') || '').toLowerCase()
  let side = sideParam === 'bride' || params.has('bride') ? 'bride' : 'groom'

  let lang = parseLangValue(params.get('lang') || params.get('language'))
  if (!lang) {
    if (params.has('gu') || params.has('gujarati')) lang = 'gu'
    else if (params.has('en') || params.has('english')) lang = 'en'
  }

  let hasEngagementFlag =
    isTruthyQueryFlag(params, 'engagement') ||
    isTruthyQueryFlag(params, 'vip') ||
    isTruthyQueryFlag(params, 'sagai')

  const pathname = (loc.pathname || '').replace(/^\/+|\/+$/g, '')
  const segments = pathname ? pathname.split('/').filter(Boolean) : []

  // Consume leading side/lang/engagement tokens in any order
  let startIdx = 0
  while (startIdx < segments.length) {
    const token = segments[startIdx].toLowerCase()
    if (token === 'bride') {
      if (sideParam !== 'groom') side = 'bride'
      startIdx++
    } else if (token === 'groom') {
      if (sideParam !== 'bride') side = 'groom'
      startIdx++
    } else if (ENGAGEMENT_TOKENS.has(token)) {
      hasEngagementFlag = true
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
  // Consume trailing lang or engagement tokens (e.g. /ramnikbhai/gu or /ramnikbhai/engagement)
  while (endIdx > startIdx) {
    const tail = segments[endIdx - 1].toLowerCase()
    const trailingLang = parseLangValue(tail)
    if (trailingLang) {
      if (!lang) lang = trailingLang
      endIdx--
    } else if (ENGAGEMENT_TOKENS.has(tail)) {
      hasEngagementFlag = true
      endIdx--
    } else {
      break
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
    hasEngagementFlag,
    guestName
  }
}

function normalizeGuestKey(val) {
  return String(val || '')
    .toLowerCase()
    .replace(/[-_+]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function isGuestSelectedForEngagement({ hasEngagementFlag, rawGuestName, selectedGuests = [] }) {
  if (hasEngagementFlag) return true
  if (!rawGuestName || !Array.isArray(selectedGuests) || selectedGuests.length === 0) return false
  const normalizedGuest = normalizeGuestKey(rawGuestName)
  if (!normalizedGuest) return false
  return selectedGuests.some((entry) => normalizeGuestKey(entry) === normalizedGuest)
}

export function getGuestNameFromLocation(loc) {
  return getSiteContextFromLocation(loc).guestName
}
