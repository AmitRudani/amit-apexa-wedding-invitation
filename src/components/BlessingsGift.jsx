import React from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LotusFlourish } from './BotanicalOrnaments'
import { KapText } from './KapText'

export const BlessingsGift = () => {
  const { content } = useLanguage()
  const blessings = content.blessings

  return (
    <section className="py-14 px-4 sm:px-6 relative">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl bg-[#2A0609]/85 border border-[#D8C4AC]/50 p-8 sm:p-10 shadow-[0_15px_35px_rgba(0,0,0,0.7)] backdrop-blur-md"
        >
          {/* Decorative Corner Flairs */}
          <div className="flex justify-center mb-3">
            <LotusFlourish className="w-8 h-5 text-[#C8A49F]" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-royal text-[#EEE4DA] mb-3">
            <KapText text={blessings.title} />
          </h3>

          <p className="text-sm sm:text-base text-[#D8C4AC] font-serif-luxury italic leading-relaxed max-w-lg mx-auto mb-4">
            "{blessings.quote}"
          </p>

          <div className="flex items-center justify-center gap-2 text-xs font-sans-refined uppercase tracking-widest text-[#C8A49F]">
            <Heart className="w-3.5 h-3.5 text-[#C8A49F] fill-current" />
            <span>{blessings.note}</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
