import React, { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import '../styles/hexagons.css'

const TOTAL_HEXAGONS = 7

// 7 Orbital Slots in viewport percentage coordinates (vw, vh)
// Slot 0 is CENTER STAGE
const SLOTS = [
  { x: 0,   y: 0,   scale: 1.25, opacity: 1.0,  z: 50 }, // Slot 0: Center Stage
  { x: -19, y: 22,  scale: 0.88, opacity: 0.95, z: 25 }, // Slot 1: Bottom-Left (Wavy gold)
  { x: -28, y: -19, scale: 0.75, opacity: 0.88, z: 18 }, // Slot 2: Top-Left (Gold halo)
  { x: 26,  y: -18, scale: 0.95, opacity: 0.90, z: 20 }, // Slot 3: Top-Right (Grand gold)
  { x: -7,  y: -27, scale: 0.65, opacity: 0.82, z: 12 }, // Slot 4: Top-Center (Satellite)
  { x: 22,  y: 19,  scale: 0.80, opacity: 0.90, z: 22 }, // Slot 5: Bottom-Right (Sapphire)
  { x: -36, y: 10,  scale: 0.58, opacity: 0.60, z: 8  }  // Slot 6: Reserve / Far-Orbit
]

const HEX_INFO = [
  {
    badgeEn: 'Hexagon I • Center Spotlight',
    badgeGu: 'હેક્સાગોન ૧ • સેન્ટર સ્પોટલાઇટ',
    nameEn: 'The Royal Core',
    nameGu: 'ધ રોયલ કોર',
    celebrationEn: 'Mehndi Night • The Royal Garden',
    celebrationGu: 'મહેંદી ઉત્સવ • ધ રોયલ ગાર્ડન',
    dotLabelEn: '1. Royal Core',
    dotLabelGu: '૧. રોયલ કોર'
  },
  {
    badgeEn: 'Hexagon II • Center Spotlight',
    badgeGu: 'હેક્સાગોન ૨ • સેન્ટર સ્પોટલાઇટ',
    nameEn: 'Gilded Waves',
    nameGu: 'ગિલ્ડેડ વેવ્ઝ',
    celebrationEn: 'Barat Ceremony • Pearl Continental',
    celebrationGu: 'જાન આગમન • પર્લ કોન્ટિનેન્ટલ',
    dotLabelEn: '2. Golden Waves',
    dotLabelGu: '૨. ગોલ્ડન વેવ્ઝ'
  },
  {
    badgeEn: 'Hexagon III • Center Spotlight',
    badgeGu: 'હેક્સાગોન ૩ • સેન્ટર સ્પોટલાઇટ',
    nameEn: 'Gold Halo Wireframe',
    nameGu: 'ગોલ્ડ હાલો વાયરફ્રેમ',
    celebrationEn: 'Reception • Grand Palace Hall',
    celebrationGu: 'સ્વાગત સમારોહ • ગ્રાન્ડ પેલેસ હોલ',
    dotLabelEn: '3. Gold Halo',
    dotLabelGu: '૩. ગોલ્ડ હાલો'
  },
  {
    badgeEn: 'Hexagon IV • Center Spotlight',
    badgeGu: 'હેક્સાગોન ૪ • સેન્ટર સ્પોટલાઇટ',
    nameEn: 'Grand Gold Outline',
    nameGu: 'ગ્રાન્ડ ગોલ્ડ આઉટલાઇન',
    celebrationEn: 'Wedding Ceremony • Royal Ballroom',
    celebrationGu: 'શુભ વિવાહ મુહૂર્ત • રોયલ બૉલરૂમ',
    dotLabelEn: '4. Grand Gold',
    dotLabelGu: '૪. ગ્રાન્ડ ગોલ્ડ'
  },
  {
    badgeEn: 'Hexagon V • Center Spotlight',
    badgeGu: 'હેક્સાગોન ૫ • સેન્ટર સ્પોટલાઇટ',
    nameEn: 'Midnight Satellite',
    nameGu: 'મિડનાઇટ સેટેલાઇટ',
    celebrationEn: 'Family Dinner • The Grand Garden',
    celebrationGu: 'કૌટુંબિક ભોજન • ધ ગ્રાન્ડ ગાર્ડન',
    dotLabelEn: '5. Midnight Satellite',
    dotLabelGu: '૫. મિડનાઇટ સેટેલાઇટ'
  },
  {
    badgeEn: 'Hexagon VI • Center Spotlight',
    badgeGu: 'હેક્સાગોન ૬ • સેન્ટર સ્પોટલાઇટ',
    nameEn: 'Sapphire Pedestal',
    nameGu: 'સેફાયર પેડેસ્ટલ',
    celebrationEn: 'Celebration Night • Imperial Hall',
    celebrationGu: 'સંગીત સંધ્યા • ઇમ્પિરિયલ હોલ',
    dotLabelEn: '6. Sapphire Pedestal',
    dotLabelGu: '૬. સેફાયર પેડેસ્ટલ'
  },
  {
    badgeEn: 'Hexagon VII • Center Spotlight',
    badgeGu: 'હેક્સાગોન ૭ • સેન્ટર સ્પોટલાઇટ',
    nameEn: 'Imperial Crest',
    nameGu: 'ઇમ્પિરિયલ ક્રેસ્ટ',
    celebrationEn: 'Farewell Brunch • The Royal Garden',
    celebrationGu: 'વિદાય સત્કાર • ધ રોયલ ગાર્ડન',
    dotLabelEn: '7. Imperial Crest',
    dotLabelGu: '૭. ઇમ્પિરિયલ ક્રેસ્ટ'
  }
]

function getSlotIndex(hexIndex, centerIndex) {
  return (hexIndex - centerIndex + TOTAL_HEXAGONS) % TOTAL_HEXAGONS
}

export const RoyalHexagonsSection = () => {
  const { isGujarati } = useLanguage()
  const sectionRef = useRef(null)
  const hexRefs = useRef([])

  const [activeCenter, setActiveCenter] = useState(0)

  // Physics animation mutable states (avoids React re-render overhead on 60/120Hz RAF)
  const currentCenterRef = useRef(0)
  const previousCenterRef = useRef(0)

  const isWheelActiveRef = useRef(false)
  const wheelActiveTimerRef = useRef(null)
  const isTouchActiveRef = useRef(false)
  const touchActiveTimerRef = useRef(null)

  const hexStatesRef = useRef(
    Array.from({ length: TOTAL_HEXAGONS }, (_, i) => {
      const slot = SLOTS[getSlotIndex(i, 0)]
      return { x: slot.x, y: slot.y, scale: slot.scale, opacity: slot.opacity, z: slot.z }
    })
  )

  const hexTargetsRef = useRef(
    Array.from({ length: TOTAL_HEXAGONS }, (_, i) => {
      const slot = SLOTS[getSlotIndex(i, 0)]
      return { x: slot.x, y: slot.y, scale: slot.scale, opacity: slot.opacity, z: slot.z }
    })
  )

  // Transition to specific hexagon (strictly clamped within 0..6)
  const goToHexagon = useCallback((targetIndex, syncScroll = false) => {
    targetIndex = Math.max(0, Math.min(TOTAL_HEXAGONS - 1, targetIndex))
    if (targetIndex === currentCenterRef.current) return

    previousCenterRef.current = currentCenterRef.current
    currentCenterRef.current = targetIndex
    setActiveCenter(targetIndex)

    // Update target slot for all 7 hexagons
    for (let i = 0; i < TOTAL_HEXAGONS; i++) {
      const slotIdx = getSlotIndex(i, targetIndex)
      const slot = SLOTS[slotIdx]
      hexTargetsRef.current[i].x = slot.x
      hexTargetsRef.current[i].y = slot.y
      hexTargetsRef.current[i].scale = slot.scale
      hexTargetsRef.current[i].opacity = slot.opacity

      // Dynamic z-index layering during flight
      if (i === targetIndex) {
        hexStatesRef.current[i].z = 55 // Elevated to top layer immediately
      } else if (i === previousCenterRef.current) {
        hexStatesRef.current[i].z = 35 // Gracefully recedes
      } else {
        hexStatesRef.current[i].z = slot.z
      }
    }

    // Optionally synchronize section scroll position (instantaneous to avoid smooth-scroll browser fighting)
    if (syncScroll && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect()
      const currentScrollY = window.scrollY || document.documentElement.scrollTop
      const sectionTop = rect.top + currentScrollY
      const totalScrollable = sectionRef.current.offsetHeight - window.innerHeight
      if (totalScrollable > 0) {
        const targetScrollY = sectionTop + (targetIndex / (TOTAL_HEXAGONS - 1)) * totalScrollable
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

  const nextHexagon = useCallback(() => {
    jumpTo(currentCenterRef.current + 1)
  }, [jumpTo])

  const prevHexagon = useCallback(() => {
    jumpTo(currentCenterRef.current - 1)
  }, [jumpTo])

  // Rock-Solid 1-Gesture = 1-Step Wheel Controller (Virtual Delta Accumulator)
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

      // Check if sticky stage is pinned to viewport with generous 30px boundary tolerance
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

      // Boundary Pass-Through:
      // At last hexagon (6) and scrolling DOWN (sign > 0): allow native scroll down to FamilyTribute
      if (current >= TOTAL_HEXAGONS - 1 && sign > 0) {
        accumulatedDelta = 0
        flickLock = false
        return
      }

      // At first hexagon (0) and scrolling UP (sign < 0): allow native scroll up to CountdownTimer
      if (current <= 0 && sign < 0) {
        accumulatedDelta = 0
        flickLock = false
        return
      }

      // Inside 7-celebrations orbit: prevent native scroll
      e.preventDefault()

      isWheelActiveRef.current = true
      clearTimeout(wheelActiveTimerRef.current)
      wheelActiveTimerRef.current = setTimeout(() => {
        isWheelActiveRef.current = false
      }, 450)

      // Reset the flick lock when wheel events pause for 160ms (user paused flick or mouse stopped)
      clearTimeout(flickTimer)
      flickTimer = setTimeout(() => {
        flickLock = false
        accumulatedDelta = 0
      }, 160)

      const now = performance.now()
      const timeSinceLastStep = now - lastStepTime

      // If user reverses scroll direction, IMMEDIATELY release flick lock and reset accumulator!
      if (accumulatedDelta !== 0 && Math.sign(accumulatedDelta) !== sign) {
        accumulatedDelta = 0
        flickLock = false
      }

      // If locked from active flick momentum:
      if (flickLock) {
        if (timeSinceLastStep < 420) {
          return // Absorb remaining momentum from the same flick
        }
        flickLock = false
        accumulatedDelta = 0
      }

      // Minimum step cooldown (380ms)
      if (timeSinceLastStep < 380) {
        return
      }

      accumulatedDelta += delta

      // Responsive step threshold (25px) - mouse wheel clicks (100px) trigger instantly
      if (Math.abs(accumulatedDelta) >= 25) {
        const stepDir = Math.sign(accumulatedDelta)
        const nextTarget = Math.max(0, Math.min(TOTAL_HEXAGONS - 1, current + stepDir))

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

  // Cache section layout metrics to eliminate getBoundingClientRect() forced reflow on scroll
  const sectionTopRef = useRef(0)
  const totalScrollableRef = useRef(0)
  const isSectionVisibleRef = useRef(false)

  // Track visibility and metrics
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
        if (entry.isIntersecting) {
          updateMetrics()
        }
      },
      { rootMargin: '200px 0px' }
    )
    observer.observe(section)

    return () => {
      window.removeEventListener('resize', updateMetrics)
      window.removeEventListener('orientationchange', updateMetrics)
      observer.disconnect()
    }
  }, [])

  // Native Scroll Fallback (e.g. scrollbar thumb drag)
  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (ticking || isWheelActiveRef.current || isTouchActiveRef.current) return
      ticking = true

      requestAnimationFrame(() => {
        const totalScrollable = totalScrollableRef.current
        if (totalScrollable <= 0) {
          ticking = false
          return
        }

        const scrollY = window.scrollY || document.documentElement.scrollTop
        const sectionTop = sectionTopRef.current

        // Check if within pinned range
        if (scrollY >= sectionTop && scrollY <= sectionTop + totalScrollable) {
          const progress = Math.max(0, Math.min(1, (scrollY - sectionTop) / totalScrollable))
          const rawTarget = Math.min(
            TOTAL_HEXAGONS - 1,
            Math.max(0, Math.round(progress * (TOTAL_HEXAGONS - 1)))
          )

          if (rawTarget !== currentCenterRef.current) {
            goToHexagon(rawTarget, false)
          }
        }

        ticking = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [goToHexagon])

  // Mobile Touch Swipe Controller (Vertical & Horizontal Swipes)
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
      // Check pinning dynamically during touchmove with 40px tolerance
      const isPinned = rect.top <= 40 && rect.bottom >= vh - 40
      if (!isPinned) return

      const currentX = e.touches[0].clientX
      const currentY = e.touches[0].clientY
      const deltaX = startX - currentX
      const deltaY = startY - currentY
      const absX = Math.abs(deltaX)
      const absY = Math.abs(deltaY)
      const current = currentCenterRef.current

      // Boundary conditions:
      // Swiping UP (deltaY > 0) at last hexagon (6): allow native scroll down to FamilyTribute
      if (deltaY > 0 && current >= TOTAL_HEXAGONS - 1 && absY >= absX) {
        return
      }
      // Swiping DOWN (deltaY < 0) at first hexagon (0): allow native scroll up to CountdownTimer
      if (deltaY < 0 && current <= 0 && absY >= absX) {
        return
      }

      // Inside stage: prevent native page scroll
      if (e.cancelable && (absY > 6 || absX > 6)) {
        e.preventDefault()
      }

      if (hasSteppedThisGesture) return

      const now = performance.now()
      if (now - lastTouchStepTime < 380) return

      // Responsive swipe threshold: 24px
      const isHorizontal = absX > absY
      if (isHorizontal) {
        if (deltaX > 24 && current < TOTAL_HEXAGONS - 1) {
          hasSteppedThisGesture = true
          lastTouchStepTime = now
          isTouchActiveRef.current = true
          clearTimeout(touchActiveTimerRef.current)
          touchActiveTimerRef.current = setTimeout(() => {
            isTouchActiveRef.current = false
          }, 450)
          goToHexagon(current + 1, true)
        } else if (deltaX < -24 && current > 0) {
          hasSteppedThisGesture = true
          lastTouchStepTime = now
          isTouchActiveRef.current = true
          clearTimeout(touchActiveTimerRef.current)
          touchActiveTimerRef.current = setTimeout(() => {
            isTouchActiveRef.current = false
          }, 450)
          goToHexagon(current - 1, true)
        }
      } else {
        // Vertical swipe
        if (deltaY > 24 && current < TOTAL_HEXAGONS - 1) {
          hasSteppedThisGesture = true
          lastTouchStepTime = now
          isTouchActiveRef.current = true
          clearTimeout(touchActiveTimerRef.current)
          touchActiveTimerRef.current = setTimeout(() => {
            isTouchActiveRef.current = false
          }, 450)
          goToHexagon(current + 1, true)
        } else if (deltaY < -24 && current > 0) {
          hasSteppedThisGesture = true
          lastTouchStepTime = now
          isTouchActiveRef.current = true
          clearTimeout(touchActiveTimerRef.current)
          touchActiveTimerRef.current = setTimeout(() => {
            isTouchActiveRef.current = false
          }, 450)
          goToHexagon(current - 1, true)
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

  // Keyboard navigation when section is in view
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
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        if (current < TOTAL_HEXAGONS - 1) {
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

  // Continuous Framerate-Independent Silky Physics Engine (Delta-time calibrated for 60/120Hz)
  useEffect(() => {
    let rafId
    let lastTime = performance.now()

    const render = (now) => {
      // Sleep if section is offscreen to save mobile GPU/CPU fill-rate and battery
      if (!isSectionVisibleRef.current) {
        lastTime = now
        rafId = requestAnimationFrame(render)
        return
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      // Royal framerate-independent exponential damping lambda = 3.4 (~750ms stately glide)
      const factor = 1 - Math.exp(-3.4 * dt)
      const vw = window.innerWidth
      const vh = window.innerHeight
      const floatTime = now * 0.0010
      const isMobile = vw < 768

      for (let i = 0; i < TOTAL_HEXAGONS; i++) {
        const state = hexStatesRef.current[i]
        const target = hexTargetsRef.current[i]

        // Silky physics damping towards target slot
        state.x += (target.x - state.x) * factor
        state.y += (target.y - state.y) * factor
        state.scale += (target.scale - state.scale) * factor
        state.opacity += (target.opacity - state.opacity) * factor

        // Subtle ambient floating drift
        const floatOffset = Math.sin(floatTime + i * 1.05) * 3.0

        const pxX = (state.x / 100) * vw
        const pxY = (state.y / 100) * vh + floatOffset

        const hexElem = hexRefs.current[i]
        if (hexElem) {
          if (isMobile) {
            // Pure 2D GPU compositor plane on mobile (locked 60/120fps with zero layout thrash)
            hexElem.style.transform = `translate3d(${pxX.toFixed(1)}px, ${pxY.toFixed(1)}px, 0) scale(${state.scale.toFixed(3)})`
          } else {
            // Full 3D perspective banking on desktop
            const vx = target.x - state.x
            const tiltY = Math.max(-7, Math.min(7, vx * 0.22))
            const tiltZ = Math.max(-3.5, Math.min(3.5, -vx * 0.12))
            hexElem.style.transform = `translate3d(${pxX.toFixed(2)}px, ${pxY.toFixed(2)}px, 0) perspective(900px) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg) scale(${state.scale.toFixed(3)})`
          }

          hexElem.style.opacity = state.opacity.toFixed(3)
          hexElem.style.zIndex = state.z

          // Spotlight glow for the centered hexagon - optimized DOM toggle
          const distFromCenter = Math.hypot(state.x - SLOTS[0].x, state.y - SLOTS[0].y)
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
    return () => {
      cancelAnimationFrame(rafId)
    }
  }, [])

  const currentInfo = HEX_INFO[activeCenter]

  return (
    <section
      ref={sectionRef}
      id="celebrations-stack"
      className="relative w-full h-[500svh] sm:h-[550vh] bg-transparent"
      aria-label="Royal Navy & Gold Hexagons Celebrations Orbit"
    >
      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 left-0 w-full h-[100svh] overflow-hidden select-none flex items-center justify-center">

        {/* Central Radiant Gold Aura behind Center Stage */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[440px] sm:h-[440px] rounded-full bg-gradient-to-tr from-[#d4af37]/14 via-[#214380]/12 to-transparent pointer-events-none blur-xl sm:blur-3xl -z-10 transform-gpu" />

        {/* 3. Side Navigation Dots (7 Hexagons) */}
        <nav className="hex-nav-dots" aria-label="Hexagon Navigation Dots">
          {HEX_INFO.map((info, idx) => (
            <button
              key={idx}
              type="button"
              className={`hex-dot ${idx === activeCenter ? 'active' : ''}`}
              data-label={isGujarati ? info.dotLabelGu : info.dotLabelEn}
              onClick={() => jumpTo(idx)}
              aria-label={`Jump to ${info.nameEn}`}
            />
          ))}
        </nav>

        {/* 4. Active Bottom Hexagon Label Indicator with Smooth Crossfade */}
        <div className="hex-active-label">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCenter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="badge">
                {isGujarati ? currentInfo.badgeGu : currentInfo.badgeEn}
              </span>
              <h2 className="name">
                {isGujarati ? currentInfo.nameGu : currentInfo.nameEn}
              </h2>
              <div className="celebration-detail">
                {isGujarati ? currentInfo.celebrationGu : currentInfo.celebrationEn}
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="hint">
            {isGujarati
              ? 'ક્લિક કરી સ્પોટલાઇટ કરો • સ્ક્રોલ કરી ક્રમબદ્ધ ફેરવો'
              : 'Click any hexagon to spotlight • Scroll or swipe to cycle'}
          </div>
        </div>

        {/* 5. 3D Stage with All 7 Luxury Hexagon Items */}
        <div className="hex-stage" id="hexStage">
          {/* Global SVG Shared Gradients and Filters */}
          <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
            <defs>
              {/* Metallic Gold Gradient */}
              <linearGradient id="goldMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff4c9" />
                <stop offset="25%" stopColor="#d4af37" />
                <stop offset="50%" stopColor="#f8e5a7" />
                <stop offset="75%" stopColor="#aa7c28" />
                <stop offset="100%" stopColor="#f5d688" />
              </linearGradient>

              {/* Solid Royal Blue Gradient */}
              <linearGradient id="royalBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2a4e94" />
                <stop offset="50%" stopColor="#1e3a75" />
                <stop offset="100%" stopColor="#122750" />
              </linearGradient>

              {/* Deep Indigo Gradient */}
              <linearGradient id="indigoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1d386e" />
                <stop offset="100%" stopColor="#0e1f3d" />
              </linearGradient>

              {/* Cobalt Satin Gradient */}
              <linearGradient id="cobaltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#264b91" />
                <stop offset="60%" stopColor="#19376d" />
                <stop offset="100%" stopColor="#0f2247" />
              </linearGradient>

              {/* Wavy Ribbon Shadow Filter */}
              <filter id="ridgeShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#020817" floodOpacity="0.85" />
              </filter>
            </defs>
          </svg>

          {/* HEXAGON 1: Solid Royal Blue Centerpiece */}
          <div
            ref={(el) => (hexRefs.current[0] = el)}
            className="hexagon-item hex-solid-royal"
            id="hex-0"
            onClick={() => jumpTo(0)}
            title="Hexagon 1: Royal Core"
          >
            <svg viewBox="0 0 300 260">
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="url(#royalBlueGrad)"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.5"
              />
              <path d="M 105.5 21.7 L 194.5 21.7" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M 252.50 117.01 Q 260.00 130.00 252.50 142.99 L 212.50 212.27 Q 205.00 225.26 190.00 225.26 L 110.00 225.26 Q 95.00 225.26 87.50 212.27 L 47.50 142.99 Q 40.00 130.00 47.50 117.01 L 87.50 47.73 Q 95.00 34.74 110.00 34.74 L 190.00 34.74 Q 205.00 34.74 212.50 47.73 Z"
                fill="none"
                stroke="rgba(255, 255, 255, 0.05)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* HEXAGON 2: Wavy Gold Ribbons & Navy */}
          <div
            ref={(el) => (hexRefs.current[1] = el)}
            className="hexagon-item hex-wavy-gold"
            id="hex-1"
            onClick={() => jumpTo(1)}
            title="Hexagon 2: Golden Waves"
          >
            <svg viewBox="0 0 300 260">
              <defs>
                <clipPath id="hex2Clip">
                  <path d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z" />
                </clipPath>
              </defs>
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="#112246"
                stroke="rgba(212, 175, 55, 0.4)"
                strokeWidth="1.5"
              />
              <g clipPath="url(#hex2Clip)" filter="url(#ridgeShadow)">
                <path d="M -30 -35 C 65 35, 165 -60, 330 30" fill="none" stroke="url(#goldMetallic)" strokeWidth="7.5" />
                <path d="M -30 10 C 65 80, 165 -15, 330 75" fill="none" stroke="url(#goldMetallic)" strokeWidth="5.5" />
                <path d="M -30 55 C 65 125, 165 30, 330 120" fill="none" stroke="url(#goldMetallic)" strokeWidth="7.5" />
                <path d="M -30 100 C 65 170, 165 75, 330 165" fill="none" stroke="url(#goldMetallic)" strokeWidth="5.5" />
                <path d="M -30 145 C 65 215, 165 120, 330 210" fill="none" stroke="url(#goldMetallic)" strokeWidth="7.5" />
                <path d="M -30 190 C 65 260, 165 165, 330 255" fill="none" stroke="url(#goldMetallic)" strokeWidth="5.5" />
                <path d="M -30 235 C 65 305, 165 210, 330 300" fill="none" stroke="url(#goldMetallic)" strokeWidth="7.5" />
                <path d="M -30 280 C 65 350, 165 255, 330 345" fill="none" stroke="url(#goldMetallic)" strokeWidth="5.5" />
              </g>
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="none"
                stroke="url(#goldMetallic)"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* HEXAGON 3: Gold Wireframe Halo */}
          <div
            ref={(el) => (hexRefs.current[2] = el)}
            className="hexagon-item hex-wire-gold-left"
            id="hex-2"
            onClick={() => jumpTo(2)}
            title="Hexagon 3: Gold Halo"
          >
            <svg viewBox="0 0 300 260">
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="rgba(10, 25, 58, 0.25)"
              />
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="none"
                stroke="url(#goldMetallic)"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* HEXAGON 4: Grand Gold Outline */}
          <div
            ref={(el) => (hexRefs.current[3] = el)}
            className="hexagon-item hex-wire-gold-right"
            id="hex-3"
            onClick={() => jumpTo(3)}
            title="Hexagon 4: Grand Gold"
          >
            <svg viewBox="0 0 300 260">
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="rgba(7, 18, 44, 0.3)"
              />
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="none"
                stroke="url(#goldMetallic)"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M 252.50 117.01 Q 260.00 130.00 252.50 142.99 L 212.50 212.27 Q 205.00 225.26 190.00 225.26 L 110.00 225.26 Q 95.00 225.26 87.50 212.27 L 47.50 142.99 Q 40.00 130.00 47.50 117.01 L 87.50 47.73 Q 95.00 34.74 110.00 34.74 L 190.00 34.74 Q 205.00 34.74 212.50 47.73 Z"
                fill="none"
                stroke="rgba(247, 227, 166, 0.35)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* HEXAGON 5: Midnight Satellite */}
          <div
            ref={(el) => (hexRefs.current[4] = el)}
            className="hexagon-item hex-solid-satellite"
            id="hex-4"
            onClick={() => jumpTo(4)}
            title="Hexagon 5: Midnight Satellite"
          >
            <svg viewBox="0 0 300 260">
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="url(#indigoGrad)"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.5"
              />
              <path d="M 105.5 21.7 L 194.5 21.7" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          {/* HEXAGON 6: Sapphire Pedestal */}
          <div
            ref={(el) => (hexRefs.current[5] = el)}
            className="hexagon-item hex-solid-sapphire"
            id="hex-5"
            onClick={() => jumpTo(5)}
            title="Hexagon 6: Sapphire Pedestal"
          >
            <svg viewBox="0 0 300 260">
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="url(#cobaltGrad)"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1.5"
              />
              <path
                d="M 240.00 119.61 Q 246.00 130.00 240.00 140.39 L 204.00 202.75 Q 198.00 213.14 186.00 213.14 L 114.00 213.14 Q 102.00 213.14 96.00 202.75 L 60.00 140.39 Q 54.00 130.00 60.00 119.61 L 96.00 57.25 Q 102.00 46.86 114.00 46.86 L 186.00 46.86 Q 198.00 46.86 204.00 57.25 Z"
                fill="none"
                stroke="rgba(255, 255, 255, 0.06)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* HEXAGON 7: Imperial Monogram Crest */}
          <div
            ref={(el) => (hexRefs.current[6] = el)}
            className="hexagon-item hex-crest-royal"
            id="hex-6"
            onClick={() => jumpTo(6)}
            title="Hexagon 7: Imperial Crest"
          >
            <svg viewBox="0 0 300 260">
              <path
                d="M 266.00 114.41 Q 275.00 130.00 266.00 145.59 L 221.50 222.66 Q 212.50 238.25 194.50 238.25 L 105.50 238.25 Q 87.50 238.25 78.50 222.66 L 34.00 145.59 Q 25.00 130.00 34.00 114.41 L 78.50 37.34 Q 87.50 21.75 105.50 21.75 L 194.50 21.75 Q 212.50 21.75 221.50 37.34 Z"
                fill="url(#royalBlueGrad)"
                stroke="url(#goldMetallic)"
                strokeWidth="2.5"
              />
              <path
                d="M 252.50 117.01 Q 260.00 130.00 252.50 142.99 L 212.50 212.27 Q 205.00 225.26 190.00 225.26 L 110.00 225.26 Q 95.00 225.26 87.50 212.27 L 47.50 142.99 Q 40.00 130.00 47.50 117.01 L 87.50 47.73 Q 95.00 34.74 110.00 34.74 L 190.00 34.74 Q 205.00 34.74 212.50 47.73 Z"
                fill="none"
                stroke="rgba(212, 175, 55, 0.55)"
                strokeWidth="1.5"
                strokeDasharray="6 3"
              />
              <g transform="translate(150, 130)">
                <circle cx="0" cy="0" r="42" fill="none" stroke="url(#goldMetallic)" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="37" fill="rgba(8, 20, 48, 0.6)" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="0.8" />
                <text x="0" y="5" fontFamily="'Cinzel', serif" fontSize="19" fontWeight="600" fill="url(#goldMetallic)" textAnchor="middle" letterSpacing="2">A &amp; P</text>
                <text x="0" y="20" fontFamily="'Montserrat', sans-serif" fontSize="6" fontWeight="500" fill="#f7e3af" textAnchor="middle" letterSpacing="3">2026</text>
              </g>
            </svg>
          </div>

        </div>

      </div>
    </section>
  )
}
export default RoyalHexagonsSection
