import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { OrnateDivider, LotusFlourish } from './BotanicalOrnaments'
import { KapText } from './KapText'

const MIN_RING_SLOTS = 12
const MAX_LOCAL_GALLERY_IMAGES = 30
const RING_SPIN_MS_PER_CARD = 4000
const VELOCITY_DAMPING = 0.94
const SCROLL_IMPULSE_FACTOR = 0.02

function getInitialManifestImages() {
  const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  const manifest = typeof __GALLERY_MANIFEST__ !== 'undefined' ? __GALLERY_MANIFEST__ : []
  return manifest.map((relPath) => `${baseUrl}/${relPath}`)
}

function probeImage(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img.naturalWidth > 0 ? src : null)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

/**
 * Compute responsive 3D cylinder geometry from stage width & slot count
 */
function getRingMetrics(stageWidth, slotCount) {
  const count = Math.max(MIN_RING_SLOTS, slotCount)
  const w =
    stageWidth >= 768
      ? 252
      : stageWidth >= 640
        ? 212
        : Math.max(154, Math.min(182, Math.round(stageWidth * 0.45)))
  const h = Math.round(w / 0.8) // 4:5 portrait ratio
  const radius = Math.round(((w * count) / (2 * Math.PI)) * 1.15)
  const perspective = Math.round(radius * 2.58)
  const stageHeight = Math.round(h * 1.3 + 28)
  return { w, h, radius, perspective, stageHeight }
}

function normalizeDeg(deg) {
  return ((deg % 360) + 360) % 360
}

/**
 * GallerySection (Captured Moments • 3D Photo Memories Ring Carousel)
 * Inspired by the interactive 3D cylindrical ring carousel with Royal Navy & Quicksand Gold styling.
 */
export const GallerySection = () => {
  const { content, isGujarati } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  const [activeImageIndex, setActiveImageIndex] = useState(null)
  const [isGrabbing, setIsGrabbing] = useState(false)
  const [localImages, setLocalImages] = useState(() => getInitialManifestImages())
  const [loadedMap, setLoadedMap] = useState({})
  const [stageWidth, setStageWidth] = useState(() =>
    typeof window !== 'undefined' ? Math.min(window.innerWidth - 32, 1120) : 960
  )

  const stageRef = useRef(null)
  const ringRef = useRef(null)
  const cardRefs = useRef([])
  const lightboxSwipeStartX = useRef(null)

  const stateRef = useRef({
    angle: 0,
    targetDelta: 0,
    velocity: -30 / (RING_SPIN_MS_PER_CARD / 16.6667),
    isDragging: false,
    isInView: false,
    startX: 0,
    lastX: 0,
    dragDistance: 0,
    lastTime: 0
  })

  // Discover any newly added sequential local images beyond the initial manifest
  useEffect(() => {
    let cancelled = false
    const baseUrl = import.meta.env.BASE_URL || '/'
    const startIndex = getInitialManifestImages().length + 1

    async function discoverExtraGalleryImages() {
      const found = []
      let misses = 0
      for (let i = startIndex; i <= MAX_LOCAL_GALLERY_IMAGES; i++) {
        if (cancelled) return
        const candidate = `${baseUrl}assets/gallery/IMG${i}.jpg`
        const validSrc = await probeImage(candidate)
        if (validSrc) {
          found.push(validSrc)
          misses = 0
        } else {
          misses += 1
          if (misses >= 2) break
        }
      }
      if (!cancelled && found.length > 0) {
        setLocalImages((prev) => Array.from(new Set([...prev, ...found])))
      }
    }

    discoverExtraGalleryImages()
    return () => {
      cancelled = true
    }
  }, [])

  const markImageLoaded = useCallback((src) => {
    setLoadedMap((prev) => (prev[src] ? prev : { ...prev, [src]: true }))
  }, [])

  const gallery = content.gallery || {}
  const galleryItems = useMemo(() => {
    const metadataItems = gallery.items || []
    return localImages.map((imageSrc, idx) => {
      const meta = metadataItems[idx] || {}
      return {
        title: meta.title || `Memory ${idx + 1}`,
        alt: meta.alt || meta.title || `Cherished Memory ${idx + 1}`,
        imageSrc
      }
    })
  }, [gallery.items, localImages])

  const slotCount = Math.max(MIN_RING_SLOTS, galleryItems.length)
  const slotAngle = 360 / slotCount
  const baseDriftPerFrame = -slotAngle / (RING_SPIN_MS_PER_CARD / 16.6667)

  // Arrange cylindrical slots evenly around 360deg
  const ringSlots = useMemo(() => {
    if (!galleryItems.length) return []
    return Array.from({ length: slotCount }, (_, slotIdx) => {
      const photoIndex = slotIdx % galleryItems.length
      return {
        slotIdx,
        photoIndex,
        baseAngle: slotIdx * slotAngle,
        item: galleryItems[photoIndex]
      }
    })
  }, [galleryItems, slotCount, slotAngle])

  const metrics = useMemo(() => getRingMetrics(stageWidth, slotCount), [stageWidth, slotCount])

  // Track stage container width cleanly with ResizeObserver
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const updateWidth = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0) setStageWidth(rect.width)
    }
    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Apply 3D ring transforms & reference back-arc depth opacity directly inside RAF
  const applyTransforms = useCallback(() => {
    const ringEl = ringRef.current
    if (!ringEl) return
    const currentAngle = stateRef.current.angle

    ringEl.style.transform = `translateZ(-${metrics.radius}px) rotateX(-9deg) rotateY(${currentAngle.toFixed(3)}deg)`

    ringSlots.forEach((slot, idx) => {
      const cardEl = cardRefs.current[idx]
      if (!cardEl) return
      const worldAngle = normalizeDeg(slot.baseAngle + currentAngle)
      const isBack = worldAngle > 95 && worldAngle < 265

      cardEl.style.opacity = isBack ? '0.32' : '1'
      cardEl.style.pointerEvents = isBack ? 'none' : 'auto'
    })
  }, [metrics.radius, ringSlots])

  // Viewport Visibility Gating (IntersectionObserver) + Scroll-Driven Impulse + Damped RAF Loop
  useEffect(() => {
    applyTransforms()
    const stageEl = stageRef.current
    if (!stageEl) return

    let rafId = 0
    let prevScrollY = window.scrollY

    const runLoop = () => {
      if (rafId) return
      stateRef.current.lastTime = performance.now()
      rafId = window.requestAnimationFrame(tick)
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const tick = (now) => {
      const s = stateRef.current
      if (!s.isInView || document.hidden || activeImageIndex !== null) {
        rafId = 0
        return
      }

      if (!s.lastTime) s.lastTime = now
      const dt = Math.min((now - s.lastTime) / 1000, 0.05)
      s.lastTime = now
      const frameScale = dt * 60

      if (!s.isDragging) {
        if (Math.abs(s.targetDelta) > 0.05) {
          const step = s.targetDelta * Math.min(1, dt * 8.5)
          s.angle += step
          s.targetDelta -= step
        } else {
          s.targetDelta = 0
        }

        const targetBaseline = shouldReduceMotion ? 0 : baseDriftPerFrame
        s.angle += s.velocity * frameScale
        s.velocity = targetBaseline + (s.velocity - targetBaseline) * Math.pow(VELOCITY_DAMPING, frameScale)
      }

      applyTransforms()
      rafId = window.requestAnimationFrame(tick)
    }

    const handleScroll = () => {
      const currY = window.scrollY
      const deltaY = currY - prevScrollY
      prevScrollY = currY
      const s = stateRef.current
      if (!s.isInView || shouldReduceMotion || s.isDragging || activeImageIndex !== null) return
      const clampedDelta = Math.max(-40, Math.min(40, deltaY))
      s.velocity -= SCROLL_IMPULSE_FACTOR * clampedDelta
      runLoop()
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else if (stateRef.current.isInView && activeImageIndex === null) {
        runLoop()
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        stateRef.current.isInView = Boolean(entry?.isIntersecting)
        if (stateRef.current.isInView && !document.hidden && activeImageIndex === null) {
          prevScrollY = window.scrollY
          runLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0 }
    )

    io.observe(stageEl)
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      io.disconnect()
      stopLoop()
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [applyTransforms, baseDriftPerFrame, shouldReduceMotion, activeImageIndex])

  // Drag-to-spin pointer handlers
  const handleStagePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    const s = stateRef.current
    s.isDragging = true
    s.startX = e.clientX
    s.lastX = e.clientX
    s.dragDistance = 0
    s.velocity = 0
    s.targetDelta = 0
    setIsGrabbing(true)
  }

  useEffect(() => {
    const handlePointerMove = (e) => {
      const s = stateRef.current
      if (!s.isDragging) return
      const dx = e.clientX - s.lastX
      s.lastX = e.clientX
      s.dragDistance += Math.abs(dx)
      const deltaDeg = dx * 0.28
      s.angle += deltaDeg
      s.velocity = deltaDeg * 0.45
      applyTransforms()
    }

    const handlePointerUp = () => {
      const s = stateRef.current
      if (!s.isDragging) return
      s.isDragging = false
      setIsGrabbing(false)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [applyTransforms])

  const handleCardTap = (photoIndex) => {
    if (stateRef.current.dragDistance > 8) return
    setActiveImageIndex(photoIndex)
  }

  const handleSpinStep = (direction) => {
    stateRef.current.velocity = 0
    stateRef.current.targetDelta += direction === 'prev' ? slotAngle : -slotAngle
  }

  // Lightbox lock scroll & keyboard navigation
  useEffect(() => {
    if (activeImageIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveImageIndex(null)
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : galleryItems.length - 1))
      } else if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev < galleryItems.length - 1 ? prev + 1 : 0))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeImageIndex, galleryItems.length])

  const handleLightboxPrev = (e) => {
    e?.stopPropagation()
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : galleryItems.length - 1))
  }

  const handleLightboxNext = (e) => {
    e?.stopPropagation()
    setActiveImageIndex((prev) => (prev < galleryItems.length - 1 ? prev + 1 : 0))
  }

  const handleLightboxTouchStart = (e) => {
    lightboxSwipeStartX.current = e.touches?.[0]?.clientX ?? e.clientX
  }

  const handleLightboxTouchEnd = (e) => {
    if (lightboxSwipeStartX.current === null) return
    const endX = e.changedTouches?.[0]?.clientX ?? e.clientX
    const diff = endX - lightboxSwipeStartX.current
    lightboxSwipeStartX.current = null
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleLightboxPrev()
      else handleLightboxNext()
    }
  }

  if (!galleryItems.length) return null

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 px-3 sm:px-6 relative bg-transparent overflow-hidden select-none"
      aria-label="Photo Memories 3D Ring Carousel"
    >
      {/* Subtle Ambient Sapphire & Champagne Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[440px] bg-[radial-gradient(ellipse_at_center,rgba(60,80,112,0.34)_0%,transparent_72%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* ================= 1. SECTION HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center mb-6 sm:mb-10"
        >
          <div className="flex justify-center mb-2 sm:mb-3">
            <LotusFlourish className="w-8 h-5 sm:w-10 sm:h-6 text-[#D9CBC2]" />
          </div>

          <h2
            className={`text-2xl sm:text-4xl md:text-5xl font-royal tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#F5F0E9] to-[#E0C58F] mb-2 ${
              isGujarati ? 'font-gujarati font-bold leading-normal' : ''
            }`}
          >
            <KapText text={gallery.sectionTitle || (isGujarati ? 'મધુર સ્મૃતિઓ' : 'Photo Memories')} />
          </h2>

          <div className="flex justify-center mt-2">
            <OrnateDivider className="max-w-xs scale-90 sm:scale-100" />
          </div>
        </motion.div>

        {/* ================= 2. 3D CYLINDRICAL PHOTO RING STAGE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          ref={stageRef}
          onPointerDown={handleStagePointerDown}
          style={{
            height: `${metrics.stageHeight}px`,
            perspective: `${metrics.perspective}px`,
            perspectiveOrigin: '50% 20%',
            touchAction: 'pan-y'
          }}
          className={`relative w-full overflow-visible ${
            isGrabbing ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Centered 3D Cylinder Ring */}
          <div
            ref={ringRef}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 0,
              height: 0,
              transformStyle: 'preserve-3d'
            }}
          >
            {ringSlots.map(({ slotIdx, photoIndex, baseAngle, item }) => (
              <button
                key={slotIdx}
                ref={(el) => {
                  cardRefs.current[slotIdx] = el
                }}
                type="button"
                tabIndex={slotIdx < galleryItems.length ? 0 : -1}
                onClick={() => handleCardTap(photoIndex)}
                aria-label={item.alt || item.title || `Photo ${photoIndex + 1}`}
                style={{
                  position: 'absolute',
                  width: `${metrics.w}px`,
                  height: `${metrics.h}px`,
                  marginLeft: `-${metrics.w / 2}px`,
                  marginTop: `-${metrics.h / 2}px`,
                  transform: `rotateY(${baseAngle}deg) translateZ(${metrics.radius}px)`,
                  transition: 'opacity 0.3s ease',
                  backfaceVisibility: 'visible'
                }}
                className="group rounded-[18px] p-[3.5px] bg-[#F5F0E9] border border-[#E0C58F]/75 shadow-[0_20px_42px_-12px_rgba(2,6,20,0.88)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0C58F]"
              >
                <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-[#0B1839]">
                  {!loadedMap[item.imageSrc] && (
                    <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#0F204D] via-[#1B316B] to-[#0B1839]" />
                  )}
                  <img
                    ref={(el) => {
                      if (el?.complete && el.naturalWidth > 0 && !loadedMap[item.imageSrc]) {
                        markImageLoaded(item.imageSrc)
                      }
                    }}
                    src={item.imageSrc}
                    alt={item.alt || item.title}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    onLoad={() => markImageLoaded(item.imageSrc)}
                    onError={() => markImageLoaded(item.imageSrc)}
                    className={`w-full h-full object-cover object-center pointer-events-none select-none transition-all duration-500 group-hover:scale-[1.04] ${
                      loadedMap[item.imageSrc] ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  {/* Subtle Top Specular Edge */}
                  <div className="absolute inset-0 rounded-[14px] ring-1 ring-inset ring-white/25 pointer-events-none" />
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* ================= 3. PREVIOUS / HINT / NEXT CONTROLS ================= */}
        <div className="relative z-20 mt-3 sm:mt-5 flex items-center justify-center gap-5 sm:gap-7">
          <button
            type="button"
            onClick={() => handleSpinStep('prev')}
            aria-label="Previous photo"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full neo-tactile-pill border border-[#E0C58F]/55 text-[#E0C58F] flex items-center justify-center transition-all duration-200 hover:scale-105 hover:border-[#E0C58F] active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-[18px] h-[18px]" />
          </button>

          <p className="text-[12px] sm:text-[13px] tracking-[0.04em] text-[#E0C58F]/85 font-sans-refined">
            {isGujarati ? 'ફેરવવા માટે ખેંચો · ફોટો પર ટચ કરો' : 'Drag to spin · tap a photo'}
          </p>

          <button
            type="button"
            onClick={() => handleSpinStep('next')}
            aria-label="Next photo"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full neo-tactile-pill border border-[#E0C58F]/55 text-[#E0C58F] flex items-center justify-center transition-all duration-200 hover:scale-105 hover:border-[#E0C58F] active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-[18px] h-[18px]" />
          </button>
        </div>

        {/* ================= 4. SWIPEABLE FULLSCREEN LIGHTBOX ================= */}
        <AnimatePresence>
          {activeImageIndex !== null && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Photo gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setActiveImageIndex(null)}
              onTouchStart={handleLightboxTouchStart}
              onTouchEnd={handleLightboxTouchEnd}
              className="fixed inset-0 z-50 bg-[#050C20]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 select-none"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveImageIndex(null)}
                aria-label="Close gallery"
                className="fixed top-5 right-5 sm:top-7 sm:right-7 w-10 h-10 sm:w-11 sm:h-11 rounded-full neo-tactile-pill border border-[#E0C58F]/60 text-[#F5F0E9] hover:text-[#E0C58F] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Previous Button */}
              <button
                type="button"
                onClick={handleLightboxPrev}
                aria-label="Previous image"
                className="fixed left-3 sm:left-8 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full neo-tactile-pill border border-[#E0C58F]/55 text-[#F5F0E9] hover:text-[#E0C58F] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-50 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Active Framed Image */}
              <motion.div
                key={activeImageIndex}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full max-h-[82vh] flex flex-col items-center"
              >
                <div className="relative rounded-3xl p-1.5 sm:p-2 bg-[#0B1839]/90 border border-[#E0C58F]/60 shadow-[0_28px_70px_rgba(0,0,0,0.85)]">
                  <img
                    src={galleryItems[activeImageIndex]?.imageSrc}
                    alt={galleryItems[activeImageIndex]?.alt || galleryItems[activeImageIndex]?.title}
                    className="max-h-[72vh] w-auto max-w-full object-contain rounded-[18px]"
                  />
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                type="button"
                onClick={handleLightboxNext}
                aria-label="Next image"
                className="fixed right-3 sm:right-8 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full neo-tactile-pill border border-[#E0C58F]/55 text-[#F5F0E9] hover:text-[#E0C58F] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-50 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Bottom Pill Counter (e.g. 1 / 6) */}
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full neo-tactile-pill border border-[#E0C58F]/45 text-xs font-sans-refined tracking-widest text-[#E0C58F] z-50">
                {activeImageIndex + 1} / {galleryItems.length}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
