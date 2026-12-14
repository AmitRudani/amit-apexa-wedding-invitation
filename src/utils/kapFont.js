/**
 * Unicode Gujarati -> KAP027 (public/fonts/KAP__19_.ttf) encoder.
 *
 * KAP__19_.ttf is a legacy ASCII/Windows-1252 encoded display font (0 Unicode
 * Gujarati codepoints). This module splits text into Gujarati vs non-Gujarati
 * runs and converts Unicode Gujarati runs (including pre-base હ્રસ્વ-ઇ 'િ',
 * રેફ 'ર્', રકાર '્ર', અનુસ્વાર 'ં', half-consonants, and conjuncts) into
 * the exact glyph codepoints mapped in KAP__19_.ttf.
 */

const KAP_DIGITS = {
  '૦': ')',
  '૧': '!',
  '૨': '`',
  '૩': '#',
  '૪': '$',
  '૫': '%',
  '૬': '^',
  '૭': '&',
  '૮': 'Ã',
  '૯': '('
}

// Standalone independent Gujarati vowels
const KAP_VOWELS = {
  'અ': 'V',
  'આ': 'VF',
  'ઇ': '^',
  'ઈ': '.',
  'ઉ': 'p',
  'ઊ': '\u00F7',
  'ઋ': 'k',
  'ઍ': 'V\u00A8',
  'એ': 'V[',
  'ઐ': 'V{',
  'ઑ': 'VF\u00A8',
  'ઓ': 'VM',
  'ઔ': 'VF{'
}

// Base full consonants
const KAP_CONSONANTS = {
  'ક': 'S',
  'ખ': 'B',
  'ગ': 'U',
  'ઘ': 'n',
  'ચ': 'R',
  'છ': 'K',
  'જ': 'H',
  'ઝ': 'h',
  'ટ': '8',
  'ઠ': '9',
  'ડ': '0',
  'ઢ': '-',
  'ણ': '6',
  'ત': 'T',
  'થ': 'Y',
  'દ': 'N',
  'ધ': 'W',
  'ન': 'G',
  'પ': '5',
  'ફ': 'O',
  'બ': 'A',
  'ભ': 'E',
  'મ': 'D',
  'ય': 'I',
  'ર': 'r',
  'લ': ',',
  'ળ': '/',
  'વ': 'J',
  'શ': 'X',
  'ષ': 'Q',
  'સ': ';',
  'હ': 'C'
}

// Half-consonant glyphs available in KAP__19_.ttf (falling back to consonant + halant)
const KAP_HALF_CONSONANTS = {
  'ક': '\u0152',
  'ખ': '\u0192',
  'ગ': '\u2026',
  'ઘ': '3',
  'ચ': '\u00D5',
  'જ': '\u2013',
  'ઝ': '\u00DD',
  'ત': '\u00E0',
  'થ': 'y',
  'ધ': '\u02C6',
  'ન': 'g',
  'બ': 'q',
  'લ': '\u00FD',
  'વ': '?',
  'શ': 'x'
}

// Precomposed multi-consonant ligatures in KAP__19_.ttf
const KAP_CONJUNCTS = {
  'ક્ષ': '1',
  'જ્ઞ': '7',
  'ત્ર': '+',
  'શ્ર': 'z',
  'દ્ર': '2',
  'દ્વ': 'w',
  'પ્ર': '\u00D4',
  'ફ્ર': 'v',
  'ક્ર': 'S\u00B0',
  'મ્ર': 'D\u00B1',
  'સ્ત': '\u00D8',
  'સ્ર': '\u00D9',
  'ક્ક': '\u201A',
  'ટ્ટ': '\u00C0',
  'ઠ્ઠ': '\u00C1',
  'ડ્ડ': '\u00BF',
  'હ્મ': '\u00D0',
  'હ્ય': '\u00D1',
  'હ્વ': '\u00CC',
  'હ્ર': '\u00C9',
  'શ્વ': '\u00C6',
  'શ્ન': '\u00C5',
  'જ્ર': '\u00BD'
}

const HALANT = '\u0ACD'
const NUKTA = '\u0ABC'
const CHANDRABINDU = '\u0A81'
const ANUSVARA = '\u0A82'
const VISARGA = '\u0A83'
const OM_SIGN = '\u0AD0'

const PRE_MATRA_I = '\u0ABF' // હ્રસ્વ ઇ (િ) placed BEFORE consonant cluster
const POST_MATRAS = {
  '\u0ABE': 'F',       // ા
  '\u0AC0': 'L',       // ી
  '\u0AC1': ']',       // ુ
  '\u0AC2': '}',       // ૂ
  '\u0AC3': '\u00B4',  // ૃ
  '\u0AC5': '\u00A8',  // ૅ
  '\u0AC7': '[',       // ે
  '\u0AC8': '{',       // ૈ
  '\u0AC9': 'F\u00A8', // ૉ
  '\u0ACB': 'M',       // ો
  '\u0ACC': 'F{'       // ૌ
}

function isGujaratiChar(ch) {
  if (!ch) return false
  const code = ch.charCodeAt(0)
  return code >= 0x0A80 && code <= 0x0AFF
}

/**
 * Converts a contiguous Unicode Gujarati string into KAP__19_.ttf character codes.
 */
export function unicodeGujaratiToKap(input) {
  if (!input || typeof input !== 'string') return ''

  const chars = Array.from(input)
  const out = []
  let i = 0

  while (i < chars.length) {
    const ch = chars[i]

    // Direct standalone signs & digits
    if (ch === OM_SIGN) {
      out.push('\u00F8')
      i++
      continue
    }
    if (KAP_DIGITS[ch]) {
      out.push(KAP_DIGITS[ch])
      i++
      continue
    }
    if (KAP_VOWELS[ch]) {
      let piece = KAP_VOWELS[ch]
      i++
      if (chars[i] === ANUSVARA) {
        piece += '\\'
        i++
      } else if (chars[i] === CHANDRABINDU) {
        piece += '\u00AA'
        i++
      }
      if (chars[i] === VISARGA) {
        piece += 'o'
        i++
      }
      out.push(piece)
      continue
    }

    // Consonant syllable cluster: [ર્ reph]? (C ્)* C (િ | postMatra)? (ં | ઁ)? (ઃ)?
    if (KAP_CONSONANTS[ch]) {
      let hasReph = false

      // Leading ર્ + C... (reph on top of following cluster)
      if (
        ch === 'ર' &&
        chars[i + 1] === HALANT &&
        chars[i + 2] &&
        KAP_CONSONANTS[chars[i + 2]]
      ) {
        hasReph = true
        i += 2
      }

      // Parse consonant chain joined by halant (C1 ્ C2 ...)
      const consCluster = []
      while (i < chars.length && KAP_CONSONANTS[chars[i]]) {
        consCluster.push(chars[i])
        i++
        if (chars[i] === NUKTA) i++
        if (chars[i] === HALANT && chars[i + 1] && KAP_CONSONANTS[chars[i + 1]]) {
          i++ // consume halant and continue cluster
        } else {
          break
        }
      }

      let trailingHalant = false
      if (chars[i] === HALANT) {
        trailingHalant = true
        i++
      }

      // Build glyph string for consonant cluster using known conjuncts or half forms
      let core = ''
      let k = 0
      while (k < consCluster.length) {
        const two = k + 1 < consCluster.length ? consCluster[k] + HALANT + consCluster[k + 1] : null
        if (two && KAP_CONJUNCTS[two] && k + 2 === consCluster.length) {
          core += KAP_CONJUNCTS[two]
          k += 2
        } else if (two && KAP_CONJUNCTS[two] && k + 2 < consCluster.length) {
          // Use conjunct base when followed by more consonants (e.g. ક્ષ્મ)
          core += KAP_CONJUNCTS[two]
          k += 2
        } else if (k + 1 < consCluster.length) {
          // Half consonant for non-final cluster members
          const c = consCluster[k]
          if (consCluster[k + 1] === 'ર' && k + 2 === consCluster.length) {
            core += KAP_CONSONANTS[c] + '\u00B0'
            k += 2
          } else {
            core += KAP_HALF_CONSONANTS[c] || (KAP_CONSONANTS[c] + '\u00AE')
            k += 1
          }
        } else {
          const c = consCluster[k]
          core += trailingHalant
            ? (KAP_HALF_CONSONANTS[c] || (KAP_CONSONANTS[c] + '\u00AE'))
            : KAP_CONSONANTS[c]
          k += 1
        }
      }

      // Check vowel matra after cluster
      let preI = ''
      let postMatra = ''
      if (chars[i] === PRE_MATRA_I) {
        preI = 'l'
        i++
      } else if (chars[i] && POST_MATRAS[chars[i]]) {
        postMatra = POST_MATRAS[chars[i]]
        i++
      }

      // Anusvara / Chandrabindu / Visarga
      let nasal = ''
      if (chars[i] === ANUSVARA) {
        nasal = '\\'
        i++
      } else if (chars[i] === CHANDRABINDU) {
        nasal = '\u00AA'
        i++
      }

      let visarga = ''
      if (chars[i] === VISARGA) {
        visarga = 'o'
        i++
      }

      // Special single-glyph ligature shortcuts
      if (core === 'r' && postMatra === ']' && !preI && !hasReph) {
        out.push('\u00DA' + nasal + visarga)
        continue
      }
      if (core === 'r' && postMatra === '}' && !preI && !hasReph) {
        out.push(':' + nasal + visarga)
        continue
      }
      if (core === 'S' && !postMatra && !preI && nasal && !hasReph) {
        out.push('\u00E5' + visarga)
        continue
      }

      const rephMark = hasReph ? '"' : ''
      out.push(`${preI}${core}${postMatra}${rephMark}${nasal}${visarga}`)
      continue
    }

    // Fallback for rare marks (e.g. standalone anusvara / visarga / danda)
    if (ch === ANUSVARA) out.push('\\')
    else if (ch === VISARGA) out.push('o')
    else if (ch === CHANDRABINDU) out.push('\u00AA')
    else if (ch === '\u0964') out.push('|')
    else if (ch === '\u0965') out.push('||')
    i++
  }

  return out.join('')
}

/**
 * Splits a mixed string into runs so only Gujarati Unicode characters are
 * rendered with KAP__19_.ttf while ASCII punctuation/numbers/spaces keep
 * crisp Unicode fallback fonts.
 *
 * Returns array of { isKap: boolean, text: string }.
 */
export function splitKapRuns(text) {
  if (typeof text !== 'string' || !text) return []

  const runs = []
  let buffer = ''
  let currentIsGuj = null

  for (const ch of text) {
    // Keep spaces in standard non-KAP runs because KAP__19_.ttf space glyph has minimal width
    const charIsGuj = isGujaratiChar(ch)

    if (currentIsGuj === null) {
      currentIsGuj = charIsGuj
      buffer = ch
    } else if (charIsGuj === currentIsGuj) {
      buffer += ch
    } else {
      runs.push({
        isKap: currentIsGuj,
        text: currentIsGuj ? unicodeGujaratiToKap(buffer) : buffer
      })
      currentIsGuj = charIsGuj
      buffer = ch
    }
  }

  if (buffer) {
    runs.push({
      isKap: Boolean(currentIsGuj),
      text: currentIsGuj ? unicodeGujaratiToKap(buffer) : buffer
    })
  }

  return runs
}

export function hasGujaratiChars(text) {
  if (typeof text !== 'string') return false
  for (const ch of text) {
    if (isGujaratiChar(ch)) return true
  }
  return false
}
