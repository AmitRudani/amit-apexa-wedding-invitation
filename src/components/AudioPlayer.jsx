import React, { useState, useEffect, useRef } from 'react'
import { Volume2, VolumeX, Music } from 'lucide-react'

export const AudioPlayer = ({ autoPlayTrigger = false }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioInitialized, setAudioInitialized] = useState(false)
  const audioCtxRef = useRef(null)
  const masterGainRef = useRef(null)
  const oscillatorsRef = useRef([])
  const intervalRef = useRef(null)

  // Synthesizes a warm Indian classical Tanpura drone + meditative temple chimes
  const initSynthAudio = () => {
    if (audioCtxRef.current) return

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioContext()
      audioCtxRef.current = ctx

      const masterGain = ctx.createGain()
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime)
      masterGain.connect(ctx.destination)
      masterGainRef.current = masterGain

      // Tanpura Fundamental Frequencies (Base D3 ~ 146.83 Hz)
      // Pa (A3 220Hz), Sa (D3 146.83Hz), Sa (D3), Sa (D2 73.41Hz)
      const freqs = [146.83, 220.00, 293.66, 440.00]

      const oscList = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        
        // Warm harmonic overtone
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine'
        osc.frequency.setValueAtTime(freq, ctx.currentTime)

        // Add subtle detuning for natural acoustic chorus
        osc.detune.setValueAtTime((idx - 1.5) * 4, ctx.currentTime)

        gain.gain.setValueAtTime(0.04 / (idx + 1), ctx.currentTime)
        osc.connect(gain)
        gain.connect(masterGain)
        osc.start()
        return { osc, gain }
      })

      oscillatorsRef.current = oscList

      // Gentle acoustic bell / chime interval (Raag Yaman notes: Sa Re Ga Ma# Pa Dha Ni Sa)
      const ragaNotes = [293.66, 329.63, 369.99, 415.30, 440.00, 493.88, 554.37, 587.33]
      intervalRef.current = setInterval(() => {
        if (
          document.hidden ||
          ctx.state !== 'running' ||
          !masterGainRef.current ||
          masterGainRef.current.gain.value < 0.05
        ) {
          return
        }

        const note = ragaNotes[Math.floor(Math.random() * ragaNotes.length)]
        const chimeOsc = ctx.createOscillator()
        const chimeGain = ctx.createGain()
        
        chimeOsc.type = 'sine'
        chimeOsc.frequency.setValueAtTime(note, ctx.currentTime)
        
        // Soft envelope
        chimeGain.gain.setValueAtTime(0.0001, ctx.currentTime)
        chimeGain.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 0.1)
        chimeGain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 3.0)

        chimeOsc.connect(chimeGain)
        chimeGain.connect(masterGainRef.current)
        chimeOsc.start()
        chimeOsc.stop(ctx.currentTime + 3.2)
      }, 3500)

      setAudioInitialized(true)
    } catch (err) {
      console.warn('Web Audio playback error:', err)
    }
  }

  const stopImmediately = () => {
    const ctx = audioCtxRef.current
    const masterGain = masterGainRef.current
    if (masterGain && ctx) {
      const now = ctx.currentTime
      masterGain.gain.cancelScheduledValues(now)
      masterGain.gain.setValueAtTime(0.0001, now)
    }
    if (ctx && ctx.state === 'running') {
      ctx.suspend().catch(() => {})
    }
    setIsPlaying(false)
  }

  const togglePlay = () => {
    if (!audioCtxRef.current) {
      initSynthAudio()
    }

    const ctx = audioCtxRef.current
    const masterGain = masterGainRef.current

    if (ctx?.state === 'suspended') {
      ctx.resume()
    }

    if (isPlaying) {
      if (masterGain && ctx) {
        const now = ctx.currentTime
        masterGain.gain.cancelScheduledValues(now)
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now)
        masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.8)
      }
      setIsPlaying(false)
    } else {
      if (masterGain && ctx) {
        const now = ctx.currentTime
        masterGain.gain.cancelScheduledValues(now)
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now)
        masterGain.gain.linearRampToValueAtTime(0.35, now + 1.2)
      }
      setIsPlaying(true)
    }
  }

  // Trigger audio on user interaction only while tab is active
  useEffect(() => {
    if (autoPlayTrigger && !isPlaying && !document.hidden) {
      togglePlay()
    }
  }, [autoPlayTrigger])

  // Stop sound immediately when switching tabs, minimizing, or sleeping the device
  useEffect(() => {
    const handleVisibilityOrHide = () => {
      if (document.hidden) {
        stopImmediately()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityOrHide)
    window.addEventListener('pagehide', stopImmediately)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityOrHide)
      window.removeEventListener('pagehide', stopImmediately)
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (audioCtxRef.current) audioCtxRef.current.close()
    }
  }, [])

  return (
    <button
      onClick={togglePlay}
      aria-label="Toggle Wedding Music"
      className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#360A0E]/85 hover:bg-[#4D0E13] backdrop-blur-md border border-[#D8C4AC]/40 text-[#EEE4DA] transition-all duration-300 shadow-md group cursor-pointer"
      title={isPlaying ? 'Pause Background Melody' : 'Play Royal Wedding Melody'}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 text-[#C8A49F] animate-pulse" />
          <div className="flex items-center gap-0.5 h-3.5">
            <span className="w-0.5 bg-[#C8A49F] h-2.5 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-0.5 bg-[#D8C4AC] h-3.5 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-0.5 bg-[#C8A49F] h-1.5 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            <span className="w-0.5 bg-[#D8C4AC] h-3 rounded-full animate-bounce" style={{ animationDelay: '450ms' }} />
          </div>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4 text-[#D8C4AC]/70 group-hover:text-[#C8A49F]" />
          <span className="text-xs uppercase tracking-widest text-[#D8C4AC] font-sans-refined hidden sm:inline">
            Music
          </span>
        </>
      )}
    </button>
  )
}
