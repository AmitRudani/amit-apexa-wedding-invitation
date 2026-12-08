import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import '../styles/hexagons.css'

// Hand-tuned balanced orbital slots for 5, 6, 7 hexagons; dynamic elliptical ring for any other count
const SLOTS_BY_COUNT = {
  1: [{ x: 0, y: 0, scale: 1.25, opacity: 1.0, z: 50 }],
  2: [
    { x: 0,  y: 0,   scale: 1.25, opacity: 1.0,  z: 50 },
    { x: 25, y: -12, scale: 0.85, opacity: 0.90, z: 20 }
  ],
  3: [
    { x: 0,   y: 0,   scale: 1.25, opacity: 1.0,  z: 50 },
    { x: -24, y: 16,  scale: 0.85, opacity: 0.90, z: 22 },
    { x: 24,  y: -16, scale: 0.88, opacity: 0.90, z: 20 }
  ],
  4: [
    { x: 0,   y: 0,   scale: 1.25, opacity: 1.0,  z: 50 },
    { x: -23, y: 19,  scale: 0.86, opacity: 0.92, z: 25 },
    { x: -24, y: -19, scale: 0.78, opacity: 0.88, z: 18 },
    { x: 24,  y: -17, scale: 0.88, opacity: 0.90, z: 20 }
  ],
  5: [
    { x: 0,   y: 0,   scale: 1.25, opacity: 1.0,  z: 50 },
    { x: -22, y: 20,  scale: 0.86, opacity: 0.92, z: 25 },
    { x: -25, y: -18, scale: 0.78, opacity: 0.88, z: 18 },
    { x: 25,  y: -18, scale: 0.90, opacity: 0.90, z: 20 },
    { x: 22,  y: 20,  scale: 0.82, opacity: 0.90, z: 22 }
  ],
  6: [
    { x: 0,   y: 0,   scale: 1.25, opacity: 1.0,  z: 50 },
    { x: -21, y: 21,  scale: 0.88, opacity: 0.95, z: 25 },
    { x: -27, y: -18, scale: 0.76, opacity: 0.88, z: 18 },
    { x: 25,  y: -17, scale: 0.92, opacity: 0.90, z: 20 },
    { x: -5,  y: -27, scale: 0.66, opacity: 0.82, z: 12 },
    { x: 22,  y: 20,  scale: 0.82, opacity: 0.90, z: 22 }
  ],
  7: [
    { x: 0,   y: 0,   scale: 1.25, opacity: 1.0,  z: 50 },
    { x: -19, y: 22,  scale: 0.88, opacity: 0.95, z: 25 },
    { x: -28, y: -19, scale: 0.75, opacity: 0.88, z: 18 },
    { x: 26,  y: -18, scale: 0.95, opacity: 0.90, z: 20 },
    { x: -7,  y: -27, scale: 0.65, opacity: 0.82, z: 12 },
    { x: 22,  y: 19,  scale: 0.80, opacity: 0.90, z: 22 },
    { x: -36, y: 10,  scale: 0.58, opacity: 0.60, z: 8 }
  ]
}

const OUTER_HEX_PATH =
  'M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z'

const INNER_HEX_PATH =
  'M 252.50 117.01 Q 260.00 130.00 252.50 142.99 L 212.50 212.27 Q 205.00 225.26 190.00 225.26 L 110.00 225.26 Q 95.00 225.26 87.50 212.27 L 47.50 142.99 Q 40.00 130.00 47.50 117.01 L 87.50 47.73 Q 95.00 34.74 110.00 34.74 L 190.00 34.74 Q 205.00 34.74 212.50 47.73 Z'

const SAPPHIRE_INNER_PATH =
  'M 240.00 119.61 Q 246.00 130.00 240.00 140.39 L 204.00 202.75 Q 198.00 213.14 186.00 213.14 L 114.00 213.14 Q 102.00 213.14 96.00 202.75 L 60.00 140.39 Q 54.00 130.00 60.00 119.61 L 96.00 57.25 Q 102.00 46.86 114.00 46.86 L 186.00 46.86 Q 198.00 46.86 204.00 57.25 Z'

const WAVY_RIBBONS = [
  { d: 'M -30 -35 C 65 35, 165 -60, 330 30', width: 7.5 },
  { d: 'M -30 10 C 65 80, 165 -15, 330 75', width: 5.5 },
  { d: 'M -30 55 C 65 125, 165 30, 330 120', width: 7.5 },
  { d: 'M -30 100 C 65 170, 165 75, 330 165', width: 5.5 },
  { d: 'M -30 145 C 65 215, 165 120, 330 210', width: 7.5 },
  { d: 'M -30 190 C 65 260, 165 165, 330 255', width: 5.5 },
  { d: 'M -30 235 C 65 305, 165 210, 330 300', width: 7.5 },
  { d: 'M -30 280 C 65 350, 165 255, 330 345', width: 5.5 }
]

const HEX_VARIANTS = [
  { id: 'engagement', className: 'hex-crest-royal', needsBackdrop: false },
  { id: 'sanjina-geet', className: 'hex-solid-royal', needsBackdrop: false },
  { id: 'mandap-ropan', className: 'hex-wavy-gold', needsBackdrop: true },
  { id: 'bhojan-samarambh', className: 'hex-wire-gold-left', needsBackdrop: true },
  { id: 'dandiya-ras', className: 'hex-wire-gold-right', needsBackdrop: true },
  { id: 'jan-prasthan', className: 'hex-solid-satellite', needsBackdrop: false },
  { id: 'hast-medap', className: 'hex-solid-sapphire', needsBackdrop: false }
]

function getVariantForCeremony(ceremonyId, fallbackIdx) {
  return HEX_VARIANTS.find((v) => v.id === ceremonyId) || HEX_VARIANTS[fallbackIdx % HEX_VARIANTS.length]
}

function getSlotIndex(hexIndex, centerIndex, total) {
  return (hexIndex - centerIndex + total) % total
}

function getSlotsForCount(count) {
  if (SLOTS_BY_COUNT[count]) return SLOTS_BY_COUNT[count]
  const slots = [{ x: 0, y: 0, scale: 1.25, opacity: 1.0, z: 50 }]
  const orbitCount = Math.max(0, count - 1)
  for (let i = 0; i < orbitCount; i++) {
    const angle = (i / orbitCount) * Math.PI * 2 - Math.PI / 2
    slots.push({
      x: Math.round(Math.cos(angle) * 28),
      y: Math.round(Math.sin(angle) * 23),
      scale: i % 2 === 0 ? 0.84 : 0.72,
      opacity: i < 6 ? 0.88 : 0.65,
      z: Math.max(8, 26 - i * 2)
    })
  }
  return slots
}

/**
 * Renders the styled SVG shell matching each ceremony's visual variant.
 */
const HexagonSvgShell = ({ variantId, clipId }) => {
  switch (variantId) {
    case 'engagement':
      return (
        <svg viewBox="0 0 300 260" aria-hidden="true">
          <path d={OUTER_HEX_PATH} fill="url(#royalBlueGrad)" stroke="url(#goldMetallic)" strokeWidth="2.5" />
          <path
            d={INNER_HEX_PATH}
            fill="none"
            stroke="rgba(212, 175, 55, 0.55)"
            strokeWidth="1.5"
            strokeDasharray="6 3"
          />
        </svg>
      )
    case 'mandap-ropan':
      return (
        <svg viewBox="0 0 300 260" aria-hidden="true">
          <defs>
            <clipPath id={clipId}>
              <path d={OUTER_HEX_PATH} />
            </clipPath>
          </defs>
          <path d={OUTER_HEX_PATH} fill="#112246" stroke="rgba(212, 175, 55, 0.4)" strokeWidth="1.5" />
          <g clipPath={`url(#${clipId})`} filter="url(#ridgeShadow)">
            {WAVY_RIBBONS.map((r, i) => (
              <path key={i} d={r.d} fill="none" stroke="url(#goldMetallic)" strokeWidth={r.width} />
            ))}
          </g>
          <path d={OUTER_HEX_PATH} fill="none" stroke="url(#goldMetallic)" strokeWidth="2" />
        </svg>
      )
    case 'bhojan-samarambh':
      return (
        <svg viewBox="0 0 300 260" aria-hidden="true">
          <path d={OUTER_HEX_PATH} fill="rgba(10, 25, 58, 0.25)" />
          <path d={OUTER_HEX_PATH} fill="none" stroke="url(#goldMetallic)" strokeWidth="4.5" strokeLinejoin="round" />
        </svg>
      )
    case 'dandiya-ras':
      return (
        <svg viewBox="0 0 300 260" aria-hidden="true">
          <path d={OUTER_HEX_PATH} fill="rgba(7, 18, 44, 0.3)" />
          <path d={OUTER_HEX_PATH} fill="none" stroke="url(#goldMetallic)" strokeWidth="4" strokeLinejoin="round" />
          <path d={INNER_HEX_PATH} fill="none" stroke="rgba(247, 227, 166, 0.35)" strokeWidth="1" />
        </svg>
      )
    case 'jan-prasthan':
      return (
        <svg viewBox="0 0 300 260" aria-hidden="true">
          <path d={OUTER_HEX_PATH} fill="url(#indigoGrad)" stroke="rgba(212, 175, 55, 0.38)" strokeWidth="1.5" />
          <path d="M 105.5 21.7 L 194.5 21.7" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'hast-medap':
      return (
        <svg viewBox="0 0 300 260" aria-hidden="true">
          <path d={OUTER_HEX_PATH} fill="url(#cobaltGrad)" stroke="rgba(212, 175, 55, 0.45)" strokeWidth="1.5" />
          <path d={SAPPHIRE_INNER_PATH} fill="none" stroke="rgba(212, 175, 55, 0.25)" strokeWidth="1" />
        </svg>
      )
    case 'sanjina-geet':
    default:
      return (
        <svg viewBox="0 0 300 260" aria-hidden="true">
          <path d={OUTER_HEX_PATH} fill="url(#royalBlueGrad)" stroke="rgba(212, 175, 55, 0.42)" strokeWidth="1.5" />
          <path d="M 105.5 21.7 L 194.5 21.7" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" strokeLinecap="round" />
          <path d={INNER_HEX_PATH} fill="none" stroke="rgba(212, 175, 55, 0.22)" strokeWidth="1" />
        </svg>
      )
  }
}

export const RoyalHexagonsSection = () => {
  const { content, isGujarati, isBrideSide, isSelectedForEngagement } = useLanguage()
  const sectionRef = useRef(null)
  const hexRefs = useRef([])

  const hexData = content.ceremonyHexagons || {}
  const ceremonies = useMemo(() => {
    const rawList = Array.isArray(hexData.ceremonies) ? hexData.ceremonies : []
    return rawList.filter((item) => {
      if (!item || !item.title) return false
      if (item.onlySelectedGuest && !isSelectedForEngagement) return false
      if (item.brideExcluded && isBrideSide) return false
      return true
    })
  }, [hexData.ceremonies, isSelectedForEngagement, isBrideSide])

  const totalHexagons = ceremonies.length
  const totalRef = useRef(totalHexagons)
  totalRef.current = totalHexagons

  const [activeCenter, setActiveCenter] = useState(0)

  // Physics animation mutable states dynamically matched to any array length
  const currentCenterRef = useRef(0)
  const previousCenterRef = useRef(0)

  const isWheelActiveRef = useRef(false)
  const wheelActiveTimerRef = useRef(null)
  const isTouchActiveRef = useRef(false)
  const touchActiveTimerRef = useRef(null)

  const initialSlots = getSlotsForCount(Math.max(1, totalHexagons))
  const hexStatesRef = useRef(initialSlots.map((slot) => ({ ...slot })))
  const hexTargetsRef = useRef(initialSlots.map((slot) => ({ ...slot })))

  // Re-sync orbital arrays & clamped active index whenever ceremony list changes
  useEffect(() => {
    if (totalHexagons <= 0) return
    const clampedCenter = Math.min(currentCenterRef.current, totalHexagons - 1)
    currentCenterRef.current = clampedCenter
    setActiveCenter(clampedCenter)
    const slots = getSlotsForCount(totalHexagons)
    hexTargetsRef.current = Array.from({ length: totalHexagons }, (_, i) => ({
      ...slots[getSlotIndex(i, clampedCenter, totalHexagons)]
    }))
    hexStatesRef.current = Array.from({ length: totalHexagons }, (_, i) => ({
      ...slots[getSlotIndex(i, clampedCenter, totalHexagons)]
    }))
    hexRefs.current.length = totalHexagons
  }, [totalHexagons])

  // Transition to specific hexagon (strictly clamped within 0 .. totalHexagons - 1)
  const goToHexagon = useCallback((targetIndex, syncScroll = false) => {
    const count = totalRef.current
    targetIndex = Math.max(0, Math.min(count - 1, targetIndex))
    if (targetIndex === currentCenterRef.current) return

    previousCenterRef.current = currentCenterRef.current
    currentCenterRef.current = targetIndex
    setActiveCenter(targetIndex)

    const slots = getSlotsForCount(count)
    for (let i = 0; i < count; i++) {
      const slot = slots[getSlotIndex(i, targetIndex, count)]
      hexTargetsRef.current[i].x = slot.x
      hexTargetsRef.current[i].y = slot.y
      hexTargetsRef.current[i].scale = slot.scale
      hexTargetsRef.current[i].opacity = slot.opacity

      if (i === targetIndex) {
        hexStatesRef.current[i].z = 55
      } else if (i === previousCenterRef.current) {
        hexStatesRef.current[i].z = 35
      } else {
        hexStatesRef.current[i].z = slot.z
      }
    }

    if (syncScroll && sectionRef.current && count > 1) {
      const rect = sectionRef.current.getBoundingClientRect()
      const currentScrollY = window.scrollY || document.documentElement.scrollTop
      const sectionTop = rect.top + currentScrollY
      const totalScrollable = sectionRef.current.offsetHeight - window.innerHeight
      if (totalScrollable > 0) {
        const targetScrollY = sectionTop + (targetIndex / (count - 1)) * totalScrollable
        window.scrollTo({ top: targetScrollY, behavior: 'auto' })
      }
    }
  }, [])

  const jumpTo = useCallback((index) => {
    isWheelActiveRef.current = true
    isTouchActiveRef.current = true
    clearTimeout(wheelActiveTimerRef.current)
    clearTimeout(touchActiveTimerRef.current)
    wheelActiveTimerRef.current = setTimeout(() => {
      isWheelActiveRef.current = false
    }, 450)
    touchActiveTimerRef.current = setTimeout(() => {
      isTouchActiveRef.current = false
    }, 450)
    goToHexagon(index, true)
  }, [goToHexagon])

  // Wheel Controller (1-Gesture = 1-Step)
  useEffect(() => {
    let accumulatedDelta = 0
    let flickLock = false
    let flickTimer = null
    let lastStepTime = 0

    const handleWheel = (e) => {
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const isPinned = rect.top <= 30 && rect.bottom >= vh - 30

      if (!isPinned) {
        accumulatedDelta = 0
        flickLock = false
        return
      }

      const absY = Math.abs(e.deltaY)
      const absX = Math.abs(e.deltaX)
      const delta = absY >= absX ? e.deltaY : e.deltaX
      const sign = Math.sign(delta)
      const current = currentCenterRef.current
      const count = totalRef.current

      if (current >= count - 1 && sign > 0) {
        accumulatedDelta = 0
        flickLock = false
        return
      }

      if (current <= 0 && sign < 0) {
        accumulatedDelta = 0
        flickLock = false
        return
      }

      e.preventDefault()

      isWheelActiveRef.current = true
      clearTimeout(wheelActiveTimerRef.current)
      wheelActiveTimerRef.current = setTimeout(() => {
        isWheelActiveRef.current = false
      }, 450)

      clearTimeout(flickTimer)
      flickTimer = setTimeout(() => {
        flickLock = false
        accumulatedDelta = 0
      }, 160)

      const now = performance.now()
      const timeSinceLastStep = now - lastStepTime

      if (accumulatedDelta !== 0 && Math.sign(accumulatedDelta) !== sign) {
        accumulatedDelta = 0
        flickLock = false
      }

      if (flickLock) {
        if (timeSinceLastStep < 420) return
        flickLock = false
        accumulatedDelta = 0
      }

      if (timeSinceLastStep < 380) return

      accumulatedDelta += delta

      if (Math.abs(accumulatedDelta) >= 25) {
        const stepDir = Math.sign(accumulatedDelta)
        const nextTarget = Math.max(0, Math.min(count - 1, current + stepDir))

        if (nextTarget !== current) {
          flickLock = true
          accumulatedDelta = 0
          lastStepTime = now
          goToHexagon(nextTarget, true)
        } else {
          accumulatedDelta = 0
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      window.removeEventListener('wheel', handleWheel)
      clearTimeout(flickTimer)
      clearTimeout(wheelActiveTimerRef.current)
    }
  }, [goToHexagon])

  const sectionTopRef = useRef(0)
  const totalScrollableRef = useRef(0)
  const isSectionVisibleRef = useRef(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const updateMetrics = () => {
      const rect = section.getBoundingClientRect()
      const scrollY = window.scrollY || document.documentElement.scrollTop
      sectionTopRef.current = rect.top + scrollY
      totalScrollableRef.current = section.offsetHeight - window.innerHeight
    }

    updateMetrics()
    window.addEventListener('resize', updateMetrics, { passive: true })
    window.addEventListener('orientationchange', updateMetrics, { passive: true })

    const observer = new IntersectionObserver(
      ([entry]) => {
        isSectionVisibleRef.current = entry.isIntersecting
        if (entry.isIntersecting) updateMetrics()
      },
      { rootMargin: '200px 0px' }
    )
    observer.observe(section)

    return () => {
      window.removeEventListener('resize', updateMetrics)
      window.removeEventListener('orientationchange', updateMetrics)
      observer.disconnect()
    }
  }, [totalHexagons])

  // Native Scroll Fallback
  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (ticking || isWheelActiveRef.current || isTouchActiveRef.current) return
      ticking = true

      requestAnimationFrame(() => {
        const totalScrollable = totalScrollableRef.current
        const count = totalRef.current
        if (totalScrollable <= 0 || count <= 1) {
          ticking = false
          return
        }

        const scrollY = window.scrollY || document.documentElement.scrollTop
        const sectionTop = sectionTopRef.current

        if (scrollY >= sectionTop && scrollY <= sectionTop + totalScrollable) {
          const progress = Math.max(0, Math.min(1, (scrollY - sectionTop) / totalScrollable))
          const rawTarget = Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1))))

          if (rawTarget !== currentCenterRef.current) {
            goToHexagon(rawTarget, false)
          }
        }

        ticking = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [goToHexagon])

  // Mobile Touch Swipe Controller
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let startX = 0
    let startY = 0
    let hasSteppedThisGesture = false
    let lastTouchStepTime = 0

    const handleTouchStart = (e) => {
      if (e.touches.length !== 1) return
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
      hasSteppedThisGesture = false
    }

    const handleTouchMove = (e) => {
      if (e.touches.length !== 1) return

      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const isPinned = rect.top <= 40 && rect.bottom >= vh - 40
      if (!isPinned) return

      const currentX = e.touches[0].clientX
      const currentY = e.touches[0].clientY
      const deltaX = startX - currentX
      const deltaY = startY - currentY
      const absX = Math.abs(deltaX)
      const absY = Math.abs(deltaY)
      const current = currentCenterRef.current
      const count = totalRef.current

      if (deltaY > 0 && current >= count - 1 && absY >= absX) return
      if (deltaY < 0 && current <= 0 && absY >= absX) return

      if (e.cancelable && (absY > 6 || absX > 6)) {
        e.preventDefault()
      }

      if (hasSteppedThisGesture) return

      const now = performance.now()
      if (now - lastTouchStepTime < 380) return

      const isHorizontal = absX > absY
      const stepDelta = isHorizontal ? deltaX : deltaY
      if (Math.abs(stepDelta) > 24) {
        const nextIdx = stepDelta > 0 ? current + 1 : current - 1
        if (nextIdx >= 0 && nextIdx < count) {
          hasSteppedThisGesture = true
          lastTouchStepTime = now
          isTouchActiveRef.current = true
          clearTimeout(touchActiveTimerRef.current)
          touchActiveTimerRef.current = setTimeout(() => {
            isTouchActiveRef.current = false
          }, 450)
          goToHexagon(nextIdx, true)
        }
      }
    }

    const handleTouchEnd = () => {
      hasSteppedThisGesture = false
    }

    section.addEventListener('touchstart', handleTouchStart, { passive: true })
    section.addEventListener('touchmove', handleTouchMove, { passive: false })
    section.addEventListener('touchend', handleTouchEnd, { passive: true })
    section.addEventListener('touchcancel', handleTouchEnd, { passive: true })

    return () => {
      section.removeEventListener('touchstart', handleTouchStart)
      section.removeEventListener('touchmove', handleTouchMove)
      section.removeEventListener('touchend', handleTouchEnd)
      section.removeEventListener('touchcancel', handleTouchEnd)
      clearTimeout(touchActiveTimerRef.current)
    }
  }, [goToHexagon])

  // Keyboard navigation
  useEffect(() => {
    let lastKeyTime = 0
    const handleKeyDown = (e) => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const isVisible = rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25
      if (!isVisible) return

      const now = performance.now()
      if (now - lastKeyTime < 300) return

      const current = currentCenterRef.current
      const count = totalRef.current
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        if (current < count - 1) {
          e.preventDefault()
          lastKeyTime = now
          jumpTo(current + 1)
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        if (current > 0) {
          e.preventDefault()
          lastKeyTime = now
          jumpTo(current - 1)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [jumpTo])

  // Physics Animation Loop
  useEffect(() => {
    let rafId
    let lastTime = performance.now()

    const render = (now) => {
      if (!isSectionVisibleRef.current) {
        lastTime = now
        rafId = requestAnimationFrame(render)
        return
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const factor = 1 - Math.exp(-3.4 * dt)
      const vw = window.innerWidth
      const vh = window.innerHeight
      const floatTime = now * 0.001
      const isMobile = vw < 768
      const count = totalRef.current
      const slots = getSlotsForCount(count)

      for (let i = 0; i < count; i++) {
        const state = hexStatesRef.current[i]
        const target = hexTargetsRef.current[i]
        if (!state || !target) continue

        state.x += (target.x - state.x) * factor
        state.y += (target.y - state.y) * factor
        state.scale += (target.scale - state.scale) * factor
        state.opacity += (target.opacity - state.opacity) * factor

        const floatOffset = Math.sin(floatTime + i * 1.05) * 3.0
        const pxX = (state.x / 100) * vw
        const pxY = (state.y / 100) * vh + floatOffset

        const hexElem = hexRefs.current[i]
        if (hexElem) {
          if (isMobile) {
            hexElem.style.transform = `translate3d(${pxX.toFixed(1)}px, ${pxY.toFixed(1)}px, 0) scale(${state.scale.toFixed(3)})`
          } else {
            const vx = target.x - state.x
            const tiltY = Math.max(-7, Math.min(7, vx * 0.22))
            const tiltZ = Math.max(-3.5, Math.min(3.5, -vx * 0.12))
            hexElem.style.transform = `translate3d(${pxX.toFixed(2)}px, ${pxY.toFixed(2)}px, 0) perspective(900px) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg) scale(${state.scale.toFixed(3)})`
          }

          hexElem.style.opacity = state.opacity.toFixed(3)
          hexElem.style.zIndex = state.z

          const distFromCenter = Math.hypot(state.x - slots[0].x, state.y - slots[0].y)
          const shouldFocus = distFromCenter < 4.5 && i === currentCenterRef.current
          const isFocused = hexElem.classList.contains('is-center-focus')
          if (shouldFocus && !isFocused) {
            hexElem.classList.add('is-center-focus')
          } else if (!shouldFocus && isFocused) {
            hexElem.classList.remove('is-center-focus')
          }
        }
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafId)
  }, [])

  if (totalHexagons === 0) {
    return null
  }

  const currentCeremony = ceremonies[activeCenter] || ceremonies[0]

  return (
    <section
      ref={sectionRef}
      id="celebrations-stack"
      className="relative w-full bg-transparent"
      style={{ height: totalHexagons <= 1 ? '100svh' : `${Math.max(180, totalHexagons * 72)}svh` }}
      aria-label="Royal Navy & Gold Hexagons Celebrations Orbit"
    >
      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 left-0 w-full h-[100svh] overflow-hidden select-none flex items-center justify-center">
        {/* Top Floating Mangalik Prasang Header */}
        <div className="hex-section-header">
          <div className="hex-section-pill">
            <span className="hex-section-title">
              {hexData.sectionTitle || (isGujarati ? '|| માંગલિક પ્રસંગ ||' : '|| Mangalik Prasang ||')}
            </span>
            <span className="hex-section-subtitle">
              {hexData.sectionSubtitle ||
                (isGujarati
                  ? isBrideSide
                    ? 'કન્યા પક્ષ • મંગલ લગ્ન પ્રસંગો'
                    : 'વર પક્ષ • મંગલ લગ્ન પ્રસંગો'
                  : isBrideSide
                    ? 'Bride Side • Auspicious Wedding Ceremonies'
                    : 'Groom Side • Auspicious Wedding Ceremonies')}
            </span>
          </div>
        </div>

        {/* Central Radiant Gold Aura behind Center Stage */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[440px] sm:h-[440px] rounded-full bg-gradient-to-tr from-[#d4af37]/14 via-[#214380]/12 to-transparent pointer-events-none blur-xl sm:blur-3xl -z-10 transform-gpu" />

        {/* Side Navigation Dots */}
        <nav className="hex-nav-dots" aria-label="Ceremony Hexagon Navigation Dots">
          {ceremonies.map((ceremony, idx) => (
            <button
              key={ceremony.id}
              type="button"
              className={`hex-dot ${idx === activeCenter ? 'active' : ''}`}
              data-label={`${idx + 1}. ${ceremony.shortName || ceremony.title}`}
              onClick={() => jumpTo(idx)}
              aria-label={`Jump to ${ceremony.shortName || ceremony.title}`}
            />
          ))}
        </nav>

        {/* Active Bottom Hexagon Details Panel */}
        {currentCeremony && (
          <div className="hex-active-label">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCeremony.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="badge">
                  {isGujarati
                    ? `મંગલ પ્રસંગ ${activeCenter + 1} • ${hexData.sideLabel || (isBrideSide ? 'કન્યા પક્ષ' : 'વર પક્ષ')}`
                    : `Ceremony ${activeCenter + 1} • ${hexData.sideLabel || (isBrideSide ? 'Bride Side' : 'Groom Side')}`}
                </span>
                <h2 className="name">{currentCeremony.title}</h2>
                <div className="celebration-detail">
                  {[currentCeremony.tithiDay, currentCeremony.date, currentCeremony.time].filter(Boolean).join(' • ')}
                </div>
                {currentCeremony.venue && (
                  <div className="celebration-detail opacity-85">{currentCeremony.venue}</div>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="hint">
              {isGujarati
                ? 'ક્લિક કરી સ્પોટલાઇટ કરો • સ્ક્રોલ કરી ક્રમબદ્ધ ફેરવો'
                : 'Click any hexagon to spotlight • Scroll or swipe to cycle'}
            </div>
          </div>
        )}

        {/* 3D Stage with Dynamic Luxury Event Hexagons */}
        <div className="hex-stage" id="hexStage">
          {/* Global SVG Shared Gradients and Filters */}
          <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
            <defs>
              <linearGradient id="goldMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff4c9" />
                <stop offset="25%" stopColor="#d4af37" />
                <stop offset="50%" stopColor="#f8e5a7" />
                <stop offset="75%" stopColor="#aa7c28" />
                <stop offset="100%" stopColor="#f5d688" />
              </linearGradient>

              <linearGradient id="royalBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2a4e94" />
                <stop offset="50%" stopColor="#1e3a75" />
                <stop offset="100%" stopColor="#122750" />
              </linearGradient>

              <linearGradient id="indigoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1d386e" />
                <stop offset="100%" stopColor="#0e1f3d" />
              </linearGradient>

              <linearGradient id="cobaltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#264b91" />
                <stop offset="60%" stopColor="#19376d" />
                <stop offset="100%" stopColor="#0f2247" />
              </linearGradient>

              <filter id="ridgeShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#020817" floodOpacity="0.85" />
              </filter>
            </defs>
          </svg>

          {ceremonies.map((ceremony, idx) => {
            const variant = getVariantForCeremony(ceremony.id, idx)
            return (
              <div
                key={ceremony.id || idx}
                ref={(el) => (hexRefs.current[idx] = el)}
                className={`hexagon-item ${variant.className}`}
                id={`hex-${ceremony.id || idx}`}
                onClick={() => jumpTo(idx)}
                title={ceremony.shortName || ceremony.title}
              >
                <HexagonSvgShell variantId={variant.id} clipId={`hexWavyClip-${ceremony.id || idx}`} />
                <div className={`hex-ceremony-content ${variant.needsBackdrop ? 'hex-ceremony-backdrop' : ''}`}>
                  <h3 className="hex-ceremony-title">{ceremony.title}</h3>
                  <div className="hex-ceremony-divider" aria-hidden="true">
                    <span className="hex-ceremony-divider-line" />
                    <span className="hex-ceremony-divider-dot">✦</span>
                    <span className="hex-ceremony-divider-line" />
                  </div>
                  <p className="hex-ceremony-tithi">{ceremony.tithiDay}</p>
                  <p className="hex-ceremony-date">{ceremony.date}</p>
                  <p className="hex-ceremony-time">{ceremony.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default RoyalHexagonsSection
