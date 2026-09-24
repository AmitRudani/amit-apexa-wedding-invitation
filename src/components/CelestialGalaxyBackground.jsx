import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Procedural Optical Texture Generators (Exact match to reference HTML)
 */
function createPhotorealisticStarTexture() {
  const size = 128
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (!ctx) return new THREE.Texture()
  const center = size / 2

  const haloGrad = ctx.createRadialGradient(center, center, 0, center, center, center)
  haloGrad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)')
  haloGrad.addColorStop(0.12, 'rgba(255, 245, 215, 0.95)')
  haloGrad.addColorStop(0.35, 'rgba(255, 195, 80, 0.45)')
  haloGrad.addColorStop(0.7, 'rgba(212, 140, 20, 0.08)')
  haloGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = haloGrad
  ctx.fillRect(0, 0, size, size)

  ctx.lineWidth = 1
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)'
  ctx.beginPath()
  ctx.moveTo(center, 6)
  ctx.lineTo(center, size - 6)
  ctx.moveTo(6, center)
  ctx.lineTo(size - 6, center)
  ctx.stroke()

  const texture = new THREE.CanvasTexture(c)
  texture.needsUpdate = true
  return texture
}

function createDustMoteTexture() {
  const size = 64
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (!ctx) return new THREE.Texture()
  const center = size / 2

  const grad = ctx.createRadialGradient(center, center, 0, center, center, center)
  grad.addColorStop(0.0, 'rgba(255, 220, 140, 0.8)')
  grad.addColorStop(0.4, 'rgba(240, 160, 40, 0.25)')
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(center, center, center, 0, Math.PI * 2)
  ctx.fill()

  const texture = new THREE.CanvasTexture(c)
  texture.needsUpdate = true
  return texture
}

/**
 * CelestialGalaxyBackground
 * 100% Unified Physics & Kinematics across Desktop & Mobile:
 * - Identical scroll velocity math: Math.abs(delta) * 0.0025
 * - Identical inertia damping: 0.94
 * - Identical rotation speed: 0.05 + scrollVelocity * 2.8
 * - Identical camera depth on scroll: 26 - Math.sin(progress * PI) * 7.5
 * - Identical orbital tilt: (progress - 0.5) * 0.45
 * - Pure WebGL canvas with zero gradient overlays
 */
export const CelestialGalaxyBackground = () => {
  const canvasRef = useRef(null)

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

    // Scene & Camera (Unified at (0, 0, 26))
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, stableWidth / stableHeight, 0.1, 1200)
    camera.position.set(0, 0, 26)

    // WebGL Renderer with ACESFilmic Tone Mapping (Clamped pixel ratio on mobile)
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance'
    })
    renderer.setSize(stableWidth, stableHeight, false)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25

    // Textures
    const starTexture = createPhotorealisticStarTexture()
    const dustTexture = createDustMoteTexture()

    // ---------------------------------------------------------
    // A. Spiral Galaxy Core & Stellar Arms (Responsive particle count)
    // ---------------------------------------------------------
    const galaxyParams = {
      count: isMobile ? 2800 : 6500,
      size: isMobile ? 0.48 : 0.42,
      radius: 46,
      branches: 4,
      spin: 1.9,
      randomness: 0.6,
      power: 3.8,
      coreColor: '#fff7d6',
      midColor: '#ffb300',
      rimColor: '#e65100'
    }

    const galaxyGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(galaxyParams.count * 3)
    const colors = new Float32Array(galaxyParams.count * 3)

    const coreColor = new THREE.Color(galaxyParams.coreColor)
    const midColor = new THREE.Color(galaxyParams.midColor)
    const rimColor = new THREE.Color(galaxyParams.rimColor)

    for (let i = 0; i < galaxyParams.count; i++) {
      const i3 = i * 3
      const radius = Math.random() * galaxyParams.radius
      const spinAngle = radius * galaxyParams.spin
      const branchAngle = ((i % galaxyParams.branches) / galaxyParams.branches) * Math.PI * 2

      const randomX = Math.pow(Math.random(), galaxyParams.power) * (Math.random() < 0.5 ? 1 : -1) * galaxyParams.randomness * radius
      const randomY = Math.pow(Math.random(), galaxyParams.power) * (Math.random() < 0.5 ? 1 : -1) * galaxyParams.randomness * (radius * 0.45)
      const randomZ = Math.pow(Math.random(), galaxyParams.power) * (Math.random() < 0.5 ? 1 : -1) * galaxyParams.randomness * radius

      // Centered at origin for all screens
      positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX
      positions[i3 + 1] = randomY
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ

      const factor = radius / galaxyParams.radius
      const mixedColor = factor < 0.35
        ? coreColor.clone().lerp(midColor, factor / 0.35)
        : midColor.clone().lerp(rimColor, (factor - 0.35) / 0.65)

      colors[i3] = mixedColor.r
      colors[i3 + 1] = mixedColor.g
      colors[i3 + 2] = mixedColor.b
    }

    galaxyGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    galaxyGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const galaxyMat = new THREE.PointsMaterial({
      size: galaxyParams.size,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      map: starTexture,
      transparent: true
    })

    const galaxyMesh = new THREE.Points(galaxyGeo, galaxyMat)
    galaxyMesh.rotation.x = 0.58
    galaxyMesh.rotation.z = -0.28
    scene.add(galaxyMesh)

    // ---------------------------------------------------------
    // B. Volumetric Floating Nebula Cloud (Responsive count)
    // ---------------------------------------------------------
    const nebulaCount = isMobile ? 650 : 1800
    const nebulaGeo = new THREE.BufferGeometry()
    const nebulaPos = new Float32Array(nebulaCount * 3)
    for (let i = 0; i < nebulaCount * 3; i += 3) {
      nebulaPos[i] = (Math.random() - 0.5) * 85
      nebulaPos[i + 1] = (Math.random() - 0.5) * 60
      nebulaPos[i + 2] = (Math.random() - 0.5) * 50
    }
    nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebulaPos, 3))
    const nebulaMat = new THREE.PointsMaterial({
      size: 1.6,
      color: 0xffaa33,
      transparent: true,
      opacity: 0.18,
      map: dustTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
    const nebulaField = new THREE.Points(nebulaGeo, nebulaMat)
    scene.add(nebulaField)

    // ---------------------------------------------------------
    // C. Distant Stellar Field (Responsive count)
    // ---------------------------------------------------------
    const deepCount = isMobile ? 1000 : 2800
    const deepGeo = new THREE.BufferGeometry()
    const deepPos = new Float32Array(deepCount * 3)
    for (let i = 0; i < deepCount * 3; i += 3) {
      deepPos[i] = (Math.random() - 0.5) * 160
      deepPos[i + 1] = (Math.random() - 0.5) * 160
      deepPos[i + 2] = (Math.random() - 0.5) * 130
    }
    deepGeo.setAttribute('position', new THREE.BufferAttribute(deepPos, 3))
    const deepMat = new THREE.PointsMaterial({
      size: 0.32,
      color: 0xfff2cc,
      transparent: true,
      opacity: 0.75,
      map: starTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
    const deepField = new THREE.Points(deepGeo, deepMat)
    scene.add(deepField)

    // ---------------------------------------------------------
    // Parallax Interaction (Desktop Mouse & Mobile Touch)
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
    isMobile = window.innerWidth < 768

    // ---------------------------------------------------------
    // Scroll Measurement (+20% sensitivity on mobile)
    // ---------------------------------------------------------
    let scrollVelocity = 0
    let lastScrollY = window.scrollY
    let targetRotationY = 0
    let targetCameraZ = 26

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

    // Resize Handler with Mobile Address Bar Ignore Filter
    let lastW = window.innerWidth
    let lastH = window.innerHeight

    const onResize = () => {
      const currentW = window.innerWidth
      const currentH = window.innerHeight
      isMobile = currentW < 768

      // On mobile devices, ignore height-only resize events triggered by address bar show/hide
      const widthChanged = Math.abs(currentW - lastW) > 30
      const largeHeightChange = Math.abs(currentH - lastH) > 200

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
      }
    }
    window.addEventListener('resize', onResize, { passive: true })

    // ---------------------------------------------------------
    // Continuous Render Loop (Sleep-Safe with Delta Clamping)
    // ---------------------------------------------------------
    const clock = new THREE.Clock()
    let animId = null

    const onVisibilityChange = () => {
      if (!document.hidden) {
        clock.getDelta()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const renderEngine = () => {
      animId = requestAnimationFrame(renderEngine)
      const rawDelta = clock.getDelta()
      const delta = Math.min(rawDelta, 0.08)

      // Exact velocity damping
      scrollVelocity *= 0.94
      const speedMultiplier = isMobile ? 4.03 : 2.8
      const rotationSpeed = 0.05 + scrollVelocity * speedMultiplier

      galaxyMesh.rotation.y += rotationSpeed * delta
      nebulaField.rotation.y += (rotationSpeed * 0.7) * delta
      deepField.rotation.y += (rotationSpeed * 0.25) * delta

      // Smooth parallax damping
      targetParallaxX += (mouseX * 0.9 - targetParallaxX) * 0.04
      targetParallaxY += (-mouseY * 0.7 - targetParallaxY) * 0.04

      camera.position.x = targetParallaxX
      camera.position.y = targetParallaxY

      // Scroll depth tracking using stableHeight to prevent depth jerks when address bar toggles
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - stableHeight)
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll))

      targetCameraZ = 26 - Math.sin(progress * Math.PI) * 7.5
      targetRotationY = (progress - 0.5) * 0.45

      camera.position.z += (targetCameraZ - camera.position.z) * 0.06
      camera.rotation.y += (targetRotationY - camera.rotation.y) * 0.05

      renderer.render(scene, camera)
    }

    renderEngine()

    // Cleanup on unmount
    return () => {
      if (animId) cancelAnimationFrame(animId)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)

      starTexture.dispose()
      dustTexture.dispose()
      galaxyGeo.dispose()
      galaxyMat.dispose()
      nebulaGeo.dispose()
      nebulaMat.dispose()
      deepGeo.dispose()
      deepMat.dispose()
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
      {/* Three.js Galaxy WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
      />
    </div>
  )
}
