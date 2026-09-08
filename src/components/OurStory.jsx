import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { OrnateDivider, LotusFlourish } from './BotanicalOrnaments'

export const OurStory = () => {
  const { content } = useLanguage()
  const milestones = content.story.milestones || []

  return (
    <section id="story" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <OrnateDivider className="mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-royal text-[#F3EBDD] tracking-wider mb-3">
            {content.story.sectionTitle}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#D9C9AA]/80 font-serif-luxury max-w-lg mx-auto italic">
            {content.story.sectionSubtitle}
          </p>
        </div>

        {/* Timeline Track */}
        <div className="relative">
          {/* Central Gold Vertical Axis */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#B08A45]/80 to-transparent hidden sm:block" />

          <div className="space-y-10 sm:space-y-14">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Content Card */}
                  <div className="w-full sm:w-[calc(50%-32px)]">
                    <div className="relative rounded-xl p-5 sm:p-6 bg-[#101B2D] border border-[#B08A45]/60 shadow-[0_10px_30px_rgba(0,0,0,0.6)] hover:border-[#C7A76A] transition-all duration-300">
                      {/* Paper texture inner border */}
                      <div className="absolute inset-1.5 border border-[#B08A45]/20 rounded-lg pointer-events-none" />

                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] sm:text-xs font-sans-refined uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#17243A] text-[#C7A76A] border border-[#B08A45]/30">
                          {item.tag}
                        </span>
                        <span className="text-lg sm:text-xl font-royal font-bold text-[#B08A45]">
                          {item.year}
                        </span>
                      </div>

                      <h3 className="text-xl font-royal text-[#F3EBDD] mb-2 tracking-wide">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#D9C9AA]/90 font-serif-luxury leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Node Ornament */}
                  <div className="relative z-10 my-4 sm:my-0 sm:mx-4 flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-[#101B2D] border-2 border-[#B08A45] flex items-center justify-center shadow-[0_0_15px_rgba(176,138,69,0.5)]">
                      <LotusFlourish className="w-4 h-3 text-[#C7A76A]" />
                    </div>
                  </div>

                  {/* Empty Spacer on other side */}
                  <div className="hidden sm:block sm:w-[calc(50%-32px)]" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
