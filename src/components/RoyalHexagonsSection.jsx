import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { KapText } from './KapText'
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

// Compact mobile orbital slots: slight emphasis on the center hero hexagon (1.24x)
// while pushing flanking hexagons wide into side wings clear of header & bottom labels.
const MOBILE_SLOTS_BY_COUNT = {
  1: [{ x: 0, y: 0, scale: 1.24, opacity: 1.0, z: 50 }],
  2: [
    { x: 0,  y: 0,   scale: 1.24, opacity: 1.0,  z: 50 },
    { x: 40, y: -13, scale: 0.48, opacity: 0.58, z: 20 }
  ],
  3: [
    { x: 0,   y: 0,   scale: 1.24, opacity: 1.0,  z: 50 },
    { x: -40, y: 14,  scale: 0.46, opacity: 0.55, z: 22 },
    { x: 40,  y: -13, scale: 0.48, opacity: 0.58, z: 20 }
  ],
  4: [
    { x: 0,   y: 0,   scale: 1.24, opacity: 1.0,  z: 50 },
    { x: -40, y: 14,  scale: 0.46, opacity: 0.55, z: 25 },
    { x: -41, y: -14, scale: 0.42, opacity: 0.48, z: 18 },
    { x: 40,  y: -13, scale: 0.48, opacity: 0.58, z: 20 }
  ],
  5: [
    { x: 0,   y: 0,   scale: 1.24, opacity: 1.0,  z: 50 },
    { x: -40, y: 14,  scale: 0.46, opacity: 0.55, z: 25 },
    { x: -41, y: -14, scale: 0.42, opacity: 0.48, z: 18 },
    { x: 40,  y: -13, scale: 0.48, opacity: 0.56, z: 20 },
    { x: 40,  y: 14,  scale: 0.45, opacity: 0.54, z: 22 }
  ],
  6: [
    { x: 0,   y: 0,   scale: 1.24, opacity: 1.0,  z: 50 },
    { x: -40, y: 14,  scale: 0.46, opacity: 0.55, z: 25 },
    { x: -41, y: -13, scale: 0.42, opacity: 0.48, z: 18 },
    { x: 40,  y: -13, scale: 0.48, opacity: 0.56, z: 20 },
    { x: -45, y: 0,   scale: 0.38, opacity: 0.34, z: 12 },
    { x: 40,  y: 14,  scale: 0.45, opacity: 0.54, z: 22 }
  ],
  7: [
    { x: 0,   y: 0,   scale: 1.24, opacity: 1.0,  z: 50 },
    { x: -40, y: 14,  scale: 0.46, opacity: 0.55, z: 25 },
    { x: -41, y: -13, scale: 0.42, opacity: 0.48, z: 18 },
    { x: 40,  y: -13, scale: 0.48, opacity: 0.56, z: 20 },
    { x: -45, y: 0,   scale: 0.38, opacity: 0.34, z: 12 },
    { x: 40,  y: 14,  scale: 0.45, opacity: 0.54, z: 22 },
    { x: 45,  y: 0,   scale: 0.38, opacity: 0.34, z: 8 }
  ]
}

const OUTER_HEX_PATH =
  'M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z'

const INNER_HEX_PATH =
  'M 252.50 117.01 Q 260.00 130.00 252.50 142.99 L 212.50 212.27 Q 205.00 225.26 190.00 225.26 L 110.00 225.26 Q 95.00 225.26 87.50 212.27 L 47.50 142.99 Q 40.00 130.00 47.50 117.01 L 87.50 47.73 Q 95.00 34.74 110.00 34.74 L 190.00 34.74 Q 205.00 34.74 212.50 47.73 Z'

const SAPPHIRE_INNER_PATH =
  'M 240.00 119.61 Q 246.00 130.00 240.00 140.39 L 204.00 202.75 Q 198.00 213.14 186.00 213.14 L 114.00 213.14 Q 102.00 213.14 96.00 202.75 L 60.00 140.39 Q 54.00 130.00 60.00 119.61 L 96.00 57.25 Q 102.00 46.86 114.00 46.86 L 186.00 46.86 Q 198.00 46.86 204.00 57.25 Z'

const HEX_GLARE_ARC_PATH =
  'M 96.00 50.00 L 188.00 50.00 Q 198.00 50.00 204.00 59.00 L 222.00 88.00 Q 154.00 94.00 66.00 140.00 L 58.00 124.00 Q 52.00 113.00 58.00 103.00 L 84.00 59.00 Q 88.00 50.00 96.00 50.00 Z'

function getSlotIndex(hexIndex, centerIndex, total) {
  return (hexIndex - centerIndex + total) % total
}

function getSlotsForCount(count, isMobile = false) {
  const palette = isMobile ? MOBILE_SLOTS_BY_COUNT : SLOTS_BY_COUNT
  if (palette[count]) return palette[count]
  const slots = [{ x: 0, y: 0, scale: isMobile ? 1.24 : 1.25, opacity: 1.0, z: 50 }]
  const orbitCount = Math.max(0, count - 1)
  for (let i = 0; i < orbitCount; i++) {
    const angle = (i / orbitCount) * Math.PI * 2 - Math.PI / 2
    slots.push({
      x: Math.round(Math.cos(angle) * (isMobile ? 42 : 28)),
      y: Math.round(Math.sin(angle) * (isMobile ? 14 : 23)),
      scale: isMobile ? (i % 2 === 0 ? 0.46 : 0.41) : i % 2 === 0 ? 0.84 : 0.72,
      opacity: isMobile ? 0.52 : i < 6 ? 0.88 : 0.65,
      z: Math.max(8, 26 - i * 2)
    })
  }
  return slots
}

/**
 * Renders the unified 3D Neo-Tactile Frosted Sapphire & Gold Hexagon pedestal.
 */
const HexagonSvgShell = () => (
  <svg viewBox="0 0 300 265" aria-hidden="true">
    {/* 1. Ground Ambient Contact Shadow */}
    <path d={OUTER_HEX_PATH} transform="translate(3, 15)" fill="rgba(1, 5, 16, 0.52)" />

    {/* 2. Deep 3D Extruded Underside Slab */}
    <path
      d={OUTER_HEX_PATH}
      transform="translate(0, 10)"
      fill="url(#neoHexSidewall)"
      stroke="rgba(224, 197, 143, 0.34)"
      strokeWidth="1.2"
    />

    {/* 3. Sculpted Mid-Bevel Step */}
    <path
      d={OUTER_HEX_PATH}
      transform="translate(0, 4.5)"
      fill="url(#neoHexMidBevel)"
      stroke="rgba(90, 118, 162, 0.45)"
      strokeWidth="1"
    />

    {/* 4. Primary Frosted Sapphire Glass Body */}
    <path
      d={OUTER_HEX_PATH}
      fill="url(#neoHexGlassFace)"
      stroke="url(#neoHexTopSpecularRim)"
      strokeWidth="1.8"
    />

    {/* Bottom-Right Neo-Tactile Luminous Quicksand Gold Rim */}
    <path d={OUTER_HEX_PATH} fill="none" stroke="url(#neoHexBottomGoldRim)" strokeWidth="1.8" />

    {/* 5. Machined Chamfer Channel */}
    <path d={INNER_HEX_PATH} fill="none" stroke="rgba(2, 8, 24, 0.72)" strokeWidth="2.4" />
    <path d={INNER_HEX_PATH} fill="none" stroke="rgba(245, 240, 233, 0.18)" strokeWidth="0.9" />

    {/* 6. Raised Inner 3D Crystal Plinth */}
    <path d={SAPPHIRE_INNER_PATH} transform="translate(0, 3.5)" fill="rgba(2, 7, 20, 0.75)" />
    <path
      d={SAPPHIRE_INNER_PATH}
      transform="translate(0, -1.5)"
      fill="url(#neoHexInnerPlinth)"
      stroke="url(#neoHexPlinthRim)"
      strokeWidth="1.35"
    />

    {/* Upper-Left Directional Glass Reflection */}
    <path d={HEX_GLARE_ARC_PATH} transform="translate(0, -1.5)" fill="url(#neoHexGlareGrad)" />
  </svg>
)

export const RoyalHexagonsSection = () => {
  const { content, isGujarati, isBrideSide, isSelectedForEngagement } = useLanguage()
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const headerRef = useRef(null)
  const footerLabelRef = useRef(null)
  const mobileCenterOffsetRef = useRef(0)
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

  const initialIsMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const initialSlots = getSlotsForCount(Math.max(1, totalHexagons), initialIsMobile)
  const hexStatesRef = useRef(initialSlots.map((slot) => ({ ...slot })))
  const hexTargetsRef = useRef(initialSlots.map((slot) => ({ ...slot })))

  // Re-sync orbital arrays & clamped active index whenever ceremony list changes
  useEffect(() => {
    if (totalHexagons <= 0) return
    const clampedCenter = Math.min(currentCenterRef.current, totalHexagons - 1)
    currentCenterRef.current = clampedCenter
    setActiveCenter(clampedCenter)
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
    const slots = getSlotsForCount(totalHexagons, isMobile)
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

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
    const slots = getSlotsForCount(count, isMobile)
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
  const lastIsMobileRef = useRef(typeof window !== 'undefined' && window.innerWidth < 768)

  const syncCenterOffset = useCallback(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
    if (!isMobile || !stageRef.current || !headerRef.current) {
      mobileCenterOffsetRef.current = 0
      return
    }
    const stageRect = stageRef.current.getBoundingClientRect()
    const headerRect = headerRef.current.getBoundingClientRect()
    const headerBottom = Math.max(0, headerRect.bottom - stageRect.top)
    const footerTop = footerLabelRef.current
      ? Math.min(stageRect.height, footerLabelRef.current.getBoundingClientRect().top - stageRect.top)
      : stageRect.height - 96
    const safeMidY = (headerBottom + footerTop) / 2
    mobileCenterOffsetRef.current = safeMidY - stageRect.height / 2
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const updateMetrics = () => {
      const rect = section.getBoundingClientRect()
      const scrollY = window.scrollY || document.documentElement.scrollTop
      sectionTopRef.current = rect.top + scrollY
      totalScrollableRef.current = section.offsetHeight - window.innerHeight

      const isMobile = window.innerWidth < 768
      if (isMobile !== lastIsMobileRef.current) {
        lastIsMobileRef.current = isMobile
        const count = totalRef.current
        const center = currentCenterRef.current
        const slots = getSlotsForCount(count, isMobile)
        for (let i = 0; i < count; i++) {
          const slot = slots[getSlotIndex(i, center, count)]
          if (hexTargetsRef.current[i]) {
            hexTargetsRef.current[i].x = slot.x
            hexTargetsRef.current[i].y = slot.y
            hexTargetsRef.current[i].scale = slot.scale
            hexTargetsRef.current[i].opacity = slot.opacity
          }
        }
      }
      syncCenterOffset()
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
  }, [totalHexagons, syncCenterOffset])

  useEffect(() => {
    const id = requestAnimationFrame(syncCenterOffset)
    return () => cancelAnimationFrame(id)
  }, [activeCenter, isGujarati, syncCenterOffset])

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
      const stageEl = stageRef.current
      const vw = stageEl ? stageEl.clientWidth : window.innerWidth
      const vh = stageEl ? stageEl.clientHeight : window.innerHeight
      const floatTime = now * 0.001
      const isMobile = window.innerWidth < 768
      const count = totalRef.current
      const slots = getSlotsForCount(count, isMobile)
      const mobileShiftY = isMobile ? mobileCenterOffsetRef.current : 0

      for (let i = 0; i < count; i++) {
        const state = hexStatesRef.current[i]
        const target = hexTargetsRef.current[i]
        if (!state || !target) continue

        state.x += (target.x - state.x) * (isMobile ? Math.min(1, factor * 1.45) : factor)
        state.y += (target.y - state.y) * (isMobile ? Math.min(1, factor * 1.45) : factor)
        state.scale += (target.scale - state.scale) * (isMobile ? Math.min(1, factor * 1.45) : factor)
        state.opacity += (target.opacity - state.opacity) * (isMobile ? Math.min(1, factor * 1.45) : factor)

        const floatOffset = isMobile
          ? Math.sin(floatTime + i * 1.05) * 1.8
          : Math.sin(floatTime + i * 1.05) * 3.0
        const pxX = (state.x / 100) * vw
        const pxY = (state.y / 100) * vh + floatOffset + mobileShiftY

        const hexElem = hexRefs.current[i]
        if (hexElem) {
          if (isMobile) {
            hexElem.style.transform = `translate3d(${pxX.toFixed(1)}px, ${pxY.toFixed(1)}px, 0) scale(${state.scale.toFixed(3)})`
          } else {
            const vx = target.x - state.x
            const orbitTiltY = Math.max(-14, Math.min(14, -state.x * 0.34 + vx * 0.24))
            const orbitTiltX = Math.max(-9, Math.min(9, state.y * 0.24 + 2.5))
            const tiltZ = Math.max(-3.5, Math.min(3.5, -vx * 0.12))
            hexElem.style.transform = `translate3d(${pxX.toFixed(2)}px, ${pxY.toFixed(2)}px, 0) perspective(950px) rotateX(${orbitTiltX.toFixed(2)}deg) rotateY(${orbitTiltY.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg) scale(${state.scale.toFixed(3)})`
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
        <div className="hex-section-header" ref={headerRef}>
          <div className="hex-section-pill">
            <span className="hex-section-title">
              <KapText text={hexData.sectionTitle || (isGujarati ? '|| માંગલિક પ્રસંગ ||' : '|| Mangalik Prasang ||')} />
            </span>
          </div>
        </div>

        {/* Central Radiant Gold Aura behind Center Stage (pure gradient on mobile for zero blur lag) */}
        <div
          className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full bg-gradient-to-tr from-[#d4af37]/14 via-[#214380]/12 to-transparent pointer-events-none blur-3xl -z-10 transform-gpu"
          aria-hidden="true"
        />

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
          <div className="hex-active-label" ref={footerLabelRef}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCeremony.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className="name">
                  <KapText text={currentCeremony.title} />
                </h2>
                <div className="celebration-detail">
                  {[currentCeremony.tithiDay, currentCeremony.date, currentCeremony.time].filter(Boolean).join(' • ')}
                </div>
                {currentCeremony.venue && (
                  <div className="celebration-detail opacity-85">{currentCeremony.venue}</div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* 3D Stage with Uniform Neo-Tactile Frosted Event Hexagons */}
        <div className="hex-stage" ref={stageRef} id="hexStage">
          {/* Global SVG Shared 3D Neo-Tactile Gradients */}
          <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
            <defs>
              {/* Deep Extruded Sidewall Pedestal */}
              <linearGradient id="neoHexSidewall" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#16294f" />
                <stop offset="45%" stopColor="#08132d" />
                <stop offset="100%" stopColor="#030817" />
              </linearGradient>

              {/* Chamfered Mid-Bevel Sapphire Step */}
              <linearGradient id="neoHexMidBevel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3c5070" />
                <stop offset="55%" stopColor="#172c56" />
                <stop offset="100%" stopColor="#091530" />
              </linearGradient>

              {/* Translucent Neo-Tactile Frosted Glass Slab */}
              <linearGradient id="neoHexGlassFace" x1="8%" y1="4%" x2="94%" y2="96%">
                <stop offset="0%" stopColor="#5a76a1" stopOpacity="0.68" />
                <stop offset="32%" stopColor="#274478" stopOpacity="0.82" />
                <stop offset="72%" stopColor="#122752" stopOpacity="0.90" />
                <stop offset="100%" stopColor="#081530" stopOpacity="0.95" />
              </linearGradient>

              {/* Top-Left Specular Frost Rim */}
              <linearGradient id="neoHexTopSpecularRim" x1="0%" y1="0%" x2="85%" y2="85%">
                <stop offset="0%" stopColor="#f5f0e9" stopOpacity="0.88" />
                <stop offset="38%" stopColor="#a7bddb" stopOpacity="0.48" />
                <stop offset="75%" stopColor="#3c5070" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#3c5070" stopOpacity="0.06" />
              </linearGradient>

              {/* Signature Bottom-Right Luminous Quicksand Gold Rim */}
              <linearGradient id="neoHexBottomGoldRim" x1="20%" y1="20%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e0c58f" stopOpacity="0" />
                <stop offset="52%" stopColor="#e0c58f" stopOpacity="0.12" />
                <stop offset="82%" stopColor="#e0c58f" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#fff3d1" stopOpacity="0.98" />
              </linearGradient>

              {/* Raised Inner Sapphire Crystal Plinth */}
              <linearGradient id="neoHexInnerPlinth" x1="10%" y1="5%" x2="90%" y2="95%">
                <stop offset="0%" stopColor="#435f8c" stopOpacity="0.52" />
                <stop offset="48%" stopColor="#1b3464" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#0b1a3d" stopOpacity="0.92" />
              </linearGradient>

              {/* Inner Plinth Facet Bevel */}
              <linearGradient id="neoHexPlinthRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5f0e9" stopOpacity="0.58" />
                <stop offset="50%" stopColor="#e0c58f" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#e0c58f" stopOpacity="0.78" />
              </linearGradient>

              {/* Soft Glass Reflection Arc */}
              <linearGradient id="neoHexGlareGrad" x1="0%" y1="0%" x2="65%" y2="95%">
                <stop offset="0%" stopColor="#f5f0e9" stopOpacity="0.24" />
                <stop offset="55%" stopColor="#f5f0e9" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#f5f0e9" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {ceremonies.map((ceremony, idx) => (
            <div
              key={ceremony.id || idx}
              ref={(el) => (hexRefs.current[idx] = el)}
              className="hexagon-item hex-neo-3d"
              id={`hex-${ceremony.id || idx}`}
              onClick={() => jumpTo(idx)}
              title={ceremony.shortName || ceremony.title}
            >
              <HexagonSvgShell />
              <div className="hex-ceremony-content">
                <span className="hex-ceremony-node" aria-hidden="true" />
                <h3 className="hex-ceremony-title">
                  <KapText text={ceremony.title} />
                </h3>
                <div className="hex-ceremony-glow-bar" aria-hidden="true">
                  <span className="hex-ceremony-glow-track" />
                  <span className="hex-ceremony-glow-thumb" />
                </div>
                {ceremony.tithiDay && <p className="hex-ceremony-tithi">{ceremony.tithiDay}</p>}
                {ceremony.date && <p className="hex-ceremony-date">{ceremony.date}</p>}
                {ceremony.time && <p className="hex-ceremony-time">{ceremony.time}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RoyalHexagonsSection
