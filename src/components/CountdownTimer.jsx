import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish } from './BotanicalOrnaments'
import { KapText } from './KapText'

export const CountdownTimer = () => {
  const { content, meta } = useLanguage()

  const calculateTimeLeft = () => {
    const target = new Date(meta.weddingDateISO || '2027-01-26T12:00:00+05:30').getTime()
    const now = new Date().getTime()
    const difference = target - now

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    }
  }

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [meta.weddingDateISO])

  const units = [
    { label: content.countdown.days, value: timeLeft.days },
    { label: content.countdown.hours, value: timeLeft.hours },
    { label: content.countdown.minutes, value: timeLeft.minutes },
    { label: content.countdown.seconds, value: timeLeft.seconds }
  ]

  // Formatter for two digits
  const formatNum = (val) => String(val).padStart(2, '0')

  return (
    <section id="countdown" className="py-14 px-4 relative">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center mb-2">
          <LotusFlourish className="w-8 h-5 text-[#C8A49F]" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-royal text-[#EEE4DA] tracking-wider mb-2">
          <KapText text={content.countdown.title} />
        </h2>
        <p className="text-xs sm:text-sm text-[#D8C4AC]/85 font-serif-luxury max-w-md mx-auto mb-8 italic">
          {content.countdown.subtitle}
        </p>

        {/* 4 Cards: Days, Hours, Minutes, Seconds */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto">
          {units.map((unit, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -3 }}
              className="relative rounded-xl paper-ivory p-2.5 sm:p-4 text-center border-2 border-[#D8C4AC] shadow-[0_10px_25px_rgba(0,0,0,0.6)] overflow-hidden"
            >
              {/* Inner Decorative Hairline Border */}
              <div className="absolute inset-1 border border-[#D8C4AC]/35 rounded-lg pointer-events-none" />

              <span className="block text-2xl sm:text-4xl md:text-5xl font-royal font-bold text-[#4D0E13]">
                {formatNum(unit.value)}
              </span>
              <span className="block text-[8.5px] sm:text-[10px] tracking-[0.2em] uppercase font-sans-refined text-[#C8A49F] font-semibold mt-1">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
