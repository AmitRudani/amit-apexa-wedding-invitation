// Whole-word dictionary for common honorifics, surnames, and iconic Gujarati names
const WORD_OVERRIDES = {
  shri: 'શ્રી',
  shree: 'શ્રી',
  smt: 'શ્રીમતી',
  mr: 'શ્રી',
  mrs: 'શ્રીમતી',
  ms: 'કુ.',
  dr: 'ડૉ.',
  late: 'સ્વ.',
  and: 'અને',
  with: 'સાથે',
  family: 'પરિવાર',
  parivar: 'પરિવાર',
  parivaar: 'પરિવાર',
  saheb: 'સાહેબ',
  ji: 'જી',
  bhai: 'ભાઈ',
  ben: 'બેન',
  kumar: 'કુમાર',
  kumari: 'કુમારી',

  // Common surnames & wedding family names
  patel: 'પટેલ',
  shah: 'શાહ',
  mehta: 'મહેતા',
  desai: 'દેસાઈ',
  joshi: 'જોશી',
  bhatt: 'ભટ્ટ',
  trivedi: 'ત્રિવેદી',
  pandya: 'પંડ્યા',
  dave: 'દવે',
  vyas: 'વ્યાસ',
  shukla: 'શુક્લા',
  parekh: 'પારેખ',
  modi: 'મોદી',
  gandhi: 'ગાંધી',
  sharma: 'શર્મા',
  agarwal: 'અગ્રવાલ',
  agrawal: 'અગ્રવાલ',
  ponkiya: 'પોંકિયા',
  rakholiya: 'રાખોલીયા',
  radadiya: 'રાદડિયા',
  usdadiya: 'ઉસદડીયા',
  jetani: 'જેતાણી',

  // Common given names & place prefixes
  ramnik: 'રમણિક',
  thaltej: 'થલતેજ',
  amit: 'અમિત',
  aditi: 'અદિતિ',
  apeksha: 'અપેક્ષા',
  kajal: 'કાજલ',
  nitesh: 'નિતેશ',
  suresh: 'સુરેશ',
  ramesh: 'રમેશ',
  mahesh: 'મહેશ',
  paresh: 'પરેશ',
  naresh: 'નરેશ',
  rajesh: 'રાજેશ',
  mukesh: 'મુકેશ',
  dinesh: 'દિનેશ',
  kamlesh: 'કમલેશ',
  hitesh: 'હિતેશ',
  jignesh: 'જીગ્નેશ',
  bhavesh: 'ભાવેશ',
  haresh: 'હરેશ',
  yogesh: 'યોગેશ',
  kalpesh: 'કલ્પેશ',
  jayesh: 'જયેશ',
  dharmesh: 'ધર્મેશ',
  pritesh: 'પ્રિતેશ',
  ritesh: 'રિતેશ',
  kiran: 'કિરણ',
  kirit: 'કિરીટ',
  dilip: 'દિલીપ',
  pradip: 'પ્રદીપ',
  sandip: 'સંદીપ',
  sandeep: 'સંદીપ',
  prakash: 'પ્રકાશ',
  vinod: 'વિનોદ',
  ashok: 'અશોક',
  manoj: 'મનોજ',
  anand: 'આનંદ',
  pratik: 'પ્રતિક',
  darshan: 'દર્શન',
  chirag: 'ચિરાગ',
  bechar: 'બેચર',
  dhiru: 'ધીરૂ',
  govind: 'ગોવિંદ',
  gopal: 'ગોપાલ',
  ramji: 'રામજી',
  jaman: 'જમન',
  pravin: 'પ્રવીણ',
  zalak: 'ઝલક',
  keval: 'કેવલ',
  yug: 'યુગ',
  dhyey: 'ધ્યેય',
  dhyan: 'ધ્યાન',
  kunj: 'કુંજ',
  dharm: 'ધર્મ',
  chhit: 'છીત',
  yash: 'યશ',
  priyank: 'પ્રિયંક',
  kamla: 'કમળા',
  savita: 'સવિતા',
  vijaya: 'વિજયા',
  manjula: 'મંજુલા',
  anusuya: 'અનસુયા',
  sarla: 'સરલા',
  bhavana: 'ભાવના',
  harsha: 'હર્ષા',
  manisha: 'મનીષા',
  mital: 'મિતલ',
  chandni: 'ચાંદની',
  aarti: 'આરતી',
  arti: 'આરતી',
  saarathi: 'સારથી',
  krishna: 'ક્રિષ્ના',
  nandani: 'નંદની',
  avanti: 'અવંતી',
  kalindi: 'કાલિન્દી',
  khushi: 'ખુશી',
  pooja: 'પૂજા',
  puja: 'પૂજા',
  neha: 'નેહા',
  priya: 'પ્રિયા',
  divya: 'દિવ્યા',
  sunita: 'સુનિતા',
  poonam: 'પૂનમ',
  bharat: 'ભરત',
  hardik: 'હાર્દિક',
  rahul: 'રાહુલ',
  rohan: 'રોહન',
  arjun: 'અર્જુન',
  harsh: 'હર્ષ',
  majevadi: 'મજેવડી',
  araniyala: 'અરણિયાળા',
  mendarda: 'મેંદરડા',
  surat: 'સુરત',
  ahmedabad: 'અમદાવાદ',
  rajkot: 'રાજકોટ',
  junagadh: 'જૂનાગઢ',
  jaipur: 'જયપુર'
}

// Common trailing honorific/compound suffixes that attach cleanly in Gujarati
const SUFFIX_SPLITS = [
  ['kumar', 'કુમાર'],
  ['kumari', 'કુમારી'],
  ['bhai', 'ભાઈ'],
  ['ben', 'બેન'],
  ['sinh', 'સિંહ'],
  ['singh', 'સિંહ'],
  ['lal', 'લાલ'],
  ['das', 'દાસ'],
  ['chand', 'ચંદ'],
  ['kant', 'કાંત'],
  ['nath', 'નાથ'],
  ['ji', 'જી']
]

const INDEPENDENT_VOWELS = [
  ['aa', 'આ'],
  ['ee', 'ઈ'],
  ['ii', 'ઈ'],
  ['oo', 'ઊ'],
  ['uu', 'ઊ'],
  ['ai', 'ઐ'],
  ['au', 'ઔ'],
  ['ou', 'ઔ'],
  ['a', 'અ'],
  ['i', 'ઇ'],
  ['u', 'ઉ'],
  ['e', 'એ'],
  ['o', 'ઓ']
]

const MATRA_VOWELS = [
  ['aa', 'ા'],
  ['ee', 'ી'],
  ['ii', 'ી'],
  ['oo', 'ૂ'],
  ['uu', 'ૂ'],
  ['ai', 'ૈ'],
  ['au', 'ૌ'],
  ['ou', 'ૌ'],
  ['a', ''],
  ['i', 'િ'],
  ['u', 'ુ'],
  ['e', 'ે'],
  ['o', 'ો']
]

const CONSONANTS = [
  ['ksh', 'ક્ષ'],
  ['dny', 'જ્ઞ'],
  ['gny', 'જ્ઞ'],
  ['chh', 'છ'],
  ['shh', 'ષ'],
  ['kh', 'ખ'],
  ['gh', 'ઘ'],
  ['ch', 'ચ'],
  ['jh', 'ઝ'],
  ['th', 'થ'],
  ['dh', 'ધ'],
  ['ph', 'ફ'],
  ['bh', 'ભ'],
  ['sh', 'શ'],
  ['k', 'ક'],
  ['q', 'ક'],
  ['c', 'ક'],
  ['g', 'ગ'],
  ['j', 'જ'],
  ['z', 'ઝ'],
  ['t', 'ત'],
  ['d', 'દ'],
  ['n', 'ન'],
  ['p', 'પ'],
  ['f', 'ફ'],
  ['b', 'બ'],
  ['m', 'મ'],
  ['y', 'ય'],
  ['r', 'ર'],
  ['l', 'લ'],
  ['v', 'વ'],
  ['w', 'વ'],
  ['s', 'સ'],
  ['h', 'હ'],
  ['x', 'ક્ષ']
]

function matchPrefix(str, pos, table) {
  for (const [roman, guj] of table) {
    if (str.startsWith(roman, pos)) {
      return { roman, guj, len: roman.length }
    }
  }
  return null
}

function isVowelAt(str, pos) {
  if (pos >= str.length) return false
  return 'aeiou'.includes(str[pos])
}

/**
 * Phonetic transliteration for an arbitrary lowercase Latin word into Gujarati script.
 */
function transliteratePhonetic(word) {
  let out = ''
  let i = 0
  const n = word.length

  while (i < n) {
    // Handle nasal 'n' before non-n/r/h/y/v consonants -> anusvara (ં)
    if (
      word[i] === 'n' &&
      i > 0 &&
      i + 1 < n &&
      !isVowelAt(word, i + 1) &&
      !word.startsWith('ndr', i) &&
      !'nrhvy'.includes(word[i + 1])
    ) {
      out += 'ં'
      i += 1
      continue
    }

    // Check consonant match
    const cons = matchPrefix(word, i, CONSONANTS)
    if (cons) {
      out += cons.guj
      i += cons.len

      // Check vowel matra right after consonant
      if (i < n && isVowelAt(word, i)) {
        const vow = matchPrefix(word, i, MATRA_VOWELS)
        if (vow) {
          // Final single '-a' after a consonant in multi-letter Indian names is typically long 'ા' (except '-ndra')
          const isWordEndSingleA = vow.roman === 'a' && i + 1 === n && !word.endsWith('ndra')
          out += isWordEndSingleA ? 'ા' : vow.guj
          i += vow.len
        }
      } else if (i < n) {
        // Consonant followed directly by another consonant -> halant (virama)
        const nextCons = matchPrefix(word, i, CONSONANTS)
        if (nextCons) {
          out += '્'
        }
      }
      continue
    }

    // Check independent vowel (word start or vowel hiatus)
    const indep = matchPrefix(word, i, INDEPENDENT_VOWELS)
    if (indep) {
      out += indep.guj
      i += indep.len
      continue
    }

    // Keep any non-Latin character (numbers, punctuation) as-is
    out += word[i]
    i += 1
  }

  return out
}

function transliterateWord(rawWord) {
  if (!rawWord) return ''

  // Already contains Gujarati Unicode characters -> keep untouched
  if (/[\u0A80-\u0AFF]/.test(rawWord)) {
    return rawWord
  }

  // Strip surrounding punctuation while preserving inner letters
  const match = rawWord.match(/^([^a-zA-Z0-9]*)([a-zA-Z]+)([^a-zA-Z0-9]*)$/)
  if (!match) return rawWord

  const [, lead, core, trail] = match
  const lower = core.toLowerCase()

  if (WORD_OVERRIDES[lower]) {
    return lead + WORD_OVERRIDES[lower] + trail
  }

  // Try splitting known honorific suffixes (e.g. ramnik + bhai, kamla + ben, yash + kumar)
  for (const [suffix, gujSuffix] of SUFFIX_SPLITS) {
    if (lower.length > suffix.length + 1 && lower.endsWith(suffix)) {
      const stem = lower.slice(0, -suffix.length)
      const gujStem = WORD_OVERRIDES[stem] || transliteratePhonetic(stem)
      return lead + gujStem + gujSuffix + trail
    }
  }

  return lead + transliteratePhonetic(lower) + trail
}

/**
 * Converts an English/Romanized guest name (e.g. "Ramnikbhai Patel", "Thaltejbhai")
 * into Gujarati script ("રમણિકભાઈ પટેલ", "થલતેજભાઈ").
 * Already-Gujarati text is preserved untouched.
 */
export function transliterateToGujarati(name) {
  if (!name || typeof name !== 'string') return name

  return name
    .split(/\s+/)
    .filter(Boolean)
    .map(transliterateWord)
    .join(' ')
}
