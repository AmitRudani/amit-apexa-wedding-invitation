import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GALAXY_THEMES } from '../data/galaxyThemes'


/**
 * Procedural Optical Texture Generators (Exact match to reference HTML)
 */
function createBokehDiscTexture() {
  const size = 128
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (!ctx) return new THREE.Texture()
  const center = size / 2
  const radius = size * 0.46

  const grad = ctx.createRadialGradient(center, center, radius * 0.15, center, center, radius)
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.7)')
  grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.45)')
  grad.addColorStop(0.92, 'rgba(255, 255, 255, 0.85)')
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)')

  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(center, center, radius, 0, Math.PI * 2)
  ctx.fill()

  const texture = new THREE.CanvasTexture(c)
  texture.needsUpdate = true
  return texture
}

function createSparkMoteTexture() {
  const size = 64
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (!ctx) return new THREE.Texture()
  const center = size / 2

  const grad = ctx.createRadialGradient(center, center, 0, center, center, size * 0.45)
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)')
  grad.addColorStop(0.25, 'rgba(255, 255, 255, 0.9)')
  grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.35)')
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)')

  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(center, center, size * 0.45, 0, Math.PI * 2)
  ctx.fill()

  const texture = new THREE.CanvasTexture(c)
  texture.needsUpdate = true
  return texture
}

/**
 * BokehCelestialBackground Component
 * Replicates the "Maha Vyuha - Bokeh Celestial Odyssey" Three.js engine.
 * - Floating translucent bokeh discs drifting upward
 * - Floating sharp spark motes drifting upward
 * - Mouse & touch parallax interaction
 * - Scroll velocity kinematics & camera depth tracking
 * - Royal Sapphire & Navy Blue color palette
 */
export const BokehCelestialBackground = ({ paused = false }) => {
  const canvasRef = useRef(null)
  const pausedRef = useRef(paused)
  const syncLoopRef = useRef(() => {})

  useEffect(() => {
    pausedRef.current = paused
    syncLoopRef.current()
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Responsive detection
    let isMobile = window.innerWidth < 768

    // Stable viewport dimensions (avoids mobile address-bar resize jitter)
    let stableWidth = window.innerWidth
    let stableHeight = isMobile
      ? Math.max(window.innerHeight, window.screen?.height || window.innerHeight)
      : window.innerHeight

    // Scene & Camera initialized with stable dimensions
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, stableWidth / stableHeight, 0.1, 1000)
    camera.position.set(0, 0, 30)

    // Renderer (Clamped pixel ratio on mobile to drastically reduce GPU fill-rate)
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance'
    })
    renderer.setSize(stableWidth, stableHeight, false)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75))

    // Textures
    const bokehDiscTexture = createBokehDiscTexture()
    const sparkMoteTexture = createSparkMoteTexture()

    // ---------------------------------------------------------
    // A. Floating Translucent Bokeh Discs (Responsive count)
    // ---------------------------------------------------------
    const bokehCount = isMobile ? 140 : 320
    const bokehGeo = new THREE.BufferGeometry()
    const bokehPos = new Float32Array(bokehCount * 3)
    const bokehColors = new Float32Array(bokehCount * 3)

    for (let i = 0; i < bokehCount; i++) {
      const i3 = i * 3
      bokehPos[i3] = (Math.random() - 0.5) * 55
      bokehPos[i3 + 1] = (Math.random() - 0.5) * 65
      bokehPos[i3 + 2] = (Math.random() - 0.5) * 45

      // Default Surya Imperial Gold
      bokehColors[i3] = 1.0
      bokehColors[i3 + 1] = 0.72
      bokehColors[i3 + 2] = 0.22
    }

    bokehGeo.setAttribute('position', new THREE.BufferAttribute(bokehPos, 3))
    bokehGeo.setAttribute('color', new THREE.BufferAttribute(bokehColors, 3))

    const bokehMat = new THREE.PointsMaterial({
      size: isMobile ? 3.2 : 2.8,
      sizeAttenuation: true,
      map: bokehDiscTexture,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true
    })

    const bokehField = new THREE.Points(bokehGeo, bokehMat)
    scene.add(bokehField)

    // ---------------------------------------------------------
    // B. Floating Sharp Sparks (Responsive count)
    // ---------------------------------------------------------
    const sparkCount = isMobile ? 420 : 950
    const sparkGeo = new THREE.BufferGeometry()
    const sparkPos = new Float32Array(sparkCount * 3)
    const sparkColors = new Float32Array(sparkCount * 3)

    for (let i = 0; i < sparkCount; i++) {
      const i3 = i * 3
      sparkPos[i3] = (Math.random() - 0.5) * 65
      sparkPos[i3 + 1] = (Math.random() - 0.5) * 75
      sparkPos[i3 + 2] = (Math.random() - 0.5) * 55

      sparkColors[i3] = 1.0
      sparkColors[i3 + 1] = 0.88
      sparkColors[i3 + 2] = 0.55
    }

    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3))
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3))

    const sparkMat = new THREE.PointsMaterial({
      size: 0.38,
      sizeAttenuation: true,
      map: sparkMoteTexture,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true
    })

    const sparkField = new THREE.Points(sparkGeo, sparkMat)
    scene.add(sparkField)

    // ---------------------------------------------------------
    // Color Palette Interpolation (Sapphire & Navy Blue)
    // ---------------------------------------------------------
    const t = GALAXY_THEMES['theme-colorways']
    const bCore = new THREE.Color(t.bokehCore)
    const bMid = new THREE.Color(t.bokehMid)
    const bRim = new THREE.Color(t.bokehRim)

    const sCore = new THREE.Color(t.sparkCore)
    const sMid = new THREE.Color(t.sparkMid)

    const bColorAttr = bokehGeo.attributes.color
    for (let i = 0; i < bokehCount; i++) {
      const i3 = i * 3
      const dist = Math.sqrt(bokehPos[i3] * bokehPos[i3] + bokehPos[i3 + 1] * bokehPos[i3 + 1])
      const factor = Math.min(1.0, dist / 35.0)

      const mixed =
        factor < 0.4
          ? bCore.clone().lerp(bMid, factor / 0.4)
          : bMid.clone().lerp(bRim, (factor - 0.4) / 0.6)

      bColorAttr.array[i3] = mixed.r
      bColorAttr.array[i3 + 1] = mixed.g
      bColorAttr.array[i3 + 2] = mixed.b
    }
    bColorAttr.needsUpdate = true

    const sColorAttr = sparkGeo.attributes.color
    for (let i = 0; i < sparkCount; i++) {
      const i3 = i * 3
      const factor = Math.random()
      const mixed = sCore.clone().lerp(sMid, factor)

      sColorAttr.array[i3] = mixed.r
      sColorAttr.array[i3 + 1] = mixed.g
      sColorAttr.array[i3 + 2] = mixed.b
    }
    sColorAttr.needsUpdate = true

    // ---------------------------------------------------------
    // Parallax & Touch Tracking
    // ---------------------------------------------------------
    let mouseX = 0
    let mouseY = 0
    let targetParallaxX = 0
    let targetParallaxY = 0

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const onTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        const touch = e.touches[0]
        mouseX = (touch.clientX / window.innerWidth - 0.5) * 2
        mouseY = (touch.clientY / window.innerHeight - 0.5) * 2
      }
    }
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    // ---------------------------------------------------------
    // Responsive Viewport Detection (Exact match to Galaxy Background)
    // ---------------------------------------------------------
    isMobile = window.innerWidth < 768

    // ---------------------------------------------------------
    // Scroll Physics & Opacity Handoff
    // ---------------------------------------------------------
    let scrollVelocity = 0
    let lastScrollY = window.scrollY
    let targetCameraZ = 30
    let targetRotationY = 0

    const onScroll = () => {
      const currentScrollY = window.scrollY
      const deltaScroll = Math.abs(currentScrollY - lastScrollY)
      // Ignore single-frame scroll jumps caused by address bar collapse
      if (deltaScroll < 250) {
        const boost = isMobile ? 0.0036 : 0.0025
        scrollVelocity = deltaScroll * boost
      }
      lastScrollY = currentScrollY
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // Resize Handler with Mobile Address Bar Ignore Filter & Cached Scroll Height
    let lastW = window.innerWidth
    let lastH = window.innerHeight
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - stableHeight)

    const measureMaxScroll = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - stableHeight)
    }

    const bodyResizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureMaxScroll) : null
    if (bodyResizeObserver) {
      bodyResizeObserver.observe(document.documentElement)
    }

    const onResize = () => {
      const currentW = window.innerWidth
      const currentH = window.innerHeight
      isMobile = currentW < 768

      // On mobile devices, the browser address bar causes window.innerHeight to constantly
      // fluctuate by 60-80px while width remains strictly constant.
      // We ignore these height-only changes to prevent GPU canvas re-allocations and camera aspect jumps.
      const widthChanged = Math.abs(currentW - lastW) > 30
      const largeHeightChange = Math.abs(currentH - lastH) > 200 // genuine orientation or keyboard toggle

      if (!isMobile || widthChanged || largeHeightChange) {
        lastW = currentW
        lastH = currentH
        stableWidth = currentW
        stableHeight = isMobile
          ? Math.max(currentH, window.screen?.height || currentH)
          : currentH

        camera.aspect = stableWidth / stableHeight
        camera.updateProjectionMatrix()
        renderer.setSize(stableWidth, stableHeight, false)
        measureMaxScroll()
      }
    }
    window.addEventListener('resize', onResize, { passive: true })

    // ---------------------------------------------------------
    // Visibility & Pause-Aware Render Loop (Zero Idle Drain)
    // ---------------------------------------------------------
    const clock = new THREE.Clock()
    let animId = null

    const stopLoop = () => {
      if (animId !== null) {
        cancelAnimationFrame(animId)
        animId = null
      }
    }

    const renderEngine = () => {
      if (document.hidden || pausedRef.current) {
        animId = null
        return
      }
      animId = requestAnimationFrame(renderEngine)

      // Clamp delta to max 0.08s (12.5 FPS minimum step)
      // Prevents massive delta spikes when tab wakes from sleep or background throttling
      const rawDelta = clock.getDelta()
      const delta = Math.min(rawDelta, 0.08)

      // Exact velocity damping & mobile speed multiplier from Galaxy background
      scrollVelocity *= 0.94
      const speedMultiplier = isMobile ? 4.03 : 2.8
      const speed = 0.05 + scrollVelocity * speedMultiplier

      // Bokeh discs float upward with continuous boundary wrapping and scroll boost
      const upwardBoost = isMobile ? 4.8 : 3.5
      const bPositions = bokehGeo.attributes.position.array
      for (let i = 1; i < bPositions.length; i += 3) {
        bPositions[i] += (0.6 + speed * upwardBoost) * delta
        if (bPositions[i] > 35) {
          bPositions[i] -= 70
        }
      }
      bokehGeo.attributes.position.needsUpdate = true

      // Tiny spark motes float upward with continuous boundary wrapping and scroll boost
      const sparkUpwardBoost = isMobile ? 6.0 : 4.5
      const sPositions = sparkGeo.attributes.position.array
      for (let i = 1; i < sPositions.length; i += 3) {
        sPositions[i] += (0.9 + speed * sparkUpwardBoost) * delta
        if (sPositions[i] > 38) {
          sPositions[i] -= 76
        }
      }
      sparkGeo.attributes.position.needsUpdate = true

      // Dynamic orbital field rotations matching Galaxy background responsiveness
      bokehField.rotation.y += speed * delta
      sparkField.rotation.y += (speed * 0.7) * delta

      // Parallax damping
      targetParallaxX += (mouseX * 1.2 - targetParallaxX) * 0.04
      targetParallaxY += (-mouseY * 0.8 - targetParallaxY) * 0.04

      camera.position.x = targetParallaxX
      camera.position.y = targetParallaxY

      // Scroll depth tracking using cached maxScroll (no per-frame DOM reflow)
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll))

      targetCameraZ = 30 - Math.sin(progress * Math.PI) * 7.5
      targetRotationY = (progress - 0.5) * 0.45

      camera.position.z += (targetCameraZ - camera.position.z) * 0.06
      camera.rotation.y += (targetRotationY - camera.rotation.y) * 0.05

      renderer.render(scene, camera)
    }

    const syncLoop = () => {
      if (document.hidden || pausedRef.current) {
        stopLoop()
      } else if (animId === null) {
        clock.getDelta()
        animId = requestAnimationFrame(renderEngine)
      }
    }

    syncLoopRef.current = syncLoop
    document.addEventListener('visibilitychange', syncLoop)
    syncLoop()

    // Cleanup on unmount
    return () => {
      syncLoopRef.current = () => {}
      stopLoop()
      if (bodyResizeObserver) bodyResizeObserver.disconnect()
      document.removeEventListener('visibilitychange', syncLoop)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)

      bokehDiscTexture.dispose()
      sparkMoteTexture.dispose()
      bokehGeo.dispose()
      bokehMat.dispose()
      sparkGeo.dispose()
      sparkMat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      className="fixed top-0 left-0 w-full pointer-events-none select-none z-0 overflow-hidden"
      style={{
        height: '100lvh',
        minHeight: '100vh',
        WebkitTransform: 'translate3d(0,0,0)',
        transform: 'translate3d(0,0,0)'
      }}
      aria-hidden="true"
    >
      {/* Three.js Bokeh WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
      />
    </div>
  )
}
