import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Compass, Plane, Hotel } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { OrnateDivider, LotusFlourish } from './BotanicalOrnaments'

export const VenueSection = () => {
  const { content, meta } = useLanguage()

  const handleOpenDirections = () => {
    const query = encodeURIComponent('The Grand Taj Jaipur Rajasthan')
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank')
  }

  return (
    <section id="venue" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <OrnateDivider className="mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-royal text-[#F3EBDD] tracking-wider mb-3">
            {content.venue.sectionTitle}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#D9C9AA]/80 font-serif-luxury max-w-lg mx-auto italic">
            {content.venue.sectionSubtitle}
          </p>
        </div>

        {/* Venue Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Venue Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 rounded-2xl paper-ivory text-[#40372D] p-6 sm:p-8 border-2 border-[#B08A45] shadow-[0_20px_45px_rgba(0,0,0,0.6)] flex flex-col justify-between relative overflow-hidden"
          >
            {/* Hairline Gold Border */}
            <div className="absolute inset-2.5 border border-[#B08A45]/30 rounded-xl pointer-events-none" />

            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 rounded-full bg-[#101B2D] text-[#C7A76A]">
                  <Compass className="w-5 h-5" />
                </span>
                <span className="text-xs font-sans-refined uppercase tracking-widest text-[#B08A45] font-bold">
                  {content.venue.city}
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-royal text-[#101B2D] mb-3">
                {content.venue.name}
              </h3>

              <div className="flex items-start gap-2.5 mb-6 text-sm sm:text-base text-[#40372D]/90 font-serif-luxury leading-relaxed">
                <MapPin className="w-5 h-5 text-[#B08A45] shrink-0 mt-0.5" />
                <span>{content.venue.address}</span>
              </div>

              {/* Airport & Transit Note */}
              <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#B08A45]/40 mb-6 flex items-start gap-3">
                <Plane className="w-5 h-5 text-[#B08A45] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#40372D]/85 font-serif-luxury leading-relaxed">
                  {content.venue.airportNote}
                </p>
              </div>

              {/* Hospitality & Accommodation */}
              <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#B08A45]/40 mb-6 flex items-start gap-3">
                <Hotel className="w-5 h-5 text-[#B08A45] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-sans-refined tracking-wider font-bold text-[#101B2D] mb-1">
                    {content.venue.conciergeTitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#40372D]/85 font-serif-luxury leading-relaxed">
                    {content.venue.conciergeDesc}
                  </p>
                </div>
              </div>
            </div>

            {/* Get Directions Button */}
            <button
              onClick={handleOpenDirections}
              className="w-full py-3.5 px-6 rounded-xl bg-[#101B2D] hover:bg-[#17243A] text-[#F3EBDD] hover:text-[#C7A76A] border-2 border-[#B08A45] text-xs sm:text-sm font-sans-refined uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md cursor-pointer group"
            >
              <Navigation className="w-4 h-4 text-[#C7A76A] group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              <span>{content.venue.getDirections}</span>
            </button>
          </motion.div>

          {/* Right Column: Stylized Royal Rajasthani Map Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 rounded-2xl bg-[#101B2D] border-2 border-[#B08A45]/70 p-4 shadow-[0_20px_45px_rgba(0,0,0,0.6)] flex flex-col justify-between relative overflow-hidden"
          >
            {/* Architectural Stylized Map Simulation with Jaipur Royal Palace Landmarks */}
            <div className="relative w-full h-[320px] sm:h-full min-h-[300px] rounded-xl overflow-hidden border border-[#B08A45]/40 bg-[#0E1624] flex items-center justify-center">
              {/* Map grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#17243A_1px,transparent_1px),linear-gradient(to_bottom,#17243A_1px,transparent_1px)] bg-[size:28px_28px] opacity-40" />

              {/* Decorative Compass Rose SVG */}
              <div className="absolute top-4 right-4 opacity-40">
                <Compass className="w-12 h-12 text-[#B08A45]" />
              </div>

              {/* Simulated Jaipur Heritage Road Curves */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M 10 280 Q 140 260 220 180 T 450 60"
                  fill="none"
                  stroke="#B08A45"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity="0.6"
                />
                <path
                  d="M 60 40 Q 180 120 220 180 T 360 300"
                  fill="none"
                  stroke="#C7A76A"
                  strokeWidth="1.5"
                  opacity="0.4"
                />
              </svg>

              {/* Central Destination Pin */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#B08A45]/20 animate-ping absolute" />
                  <div className="w-14 h-14 rounded-full bg-[#101B2D] border-2 border-[#C7A76A] flex items-center justify-center shadow-[0_0_20px_rgba(176,138,69,0.8)]">
                    <MapPin className="w-7 h-7 text-[#C7A76A]" />
                  </div>
                </div>

                {/* Palace Badge */}
                <div className="mt-3 px-4 py-2 rounded-xl bg-[#101B2D]/95 border border-[#B08A45] shadow-lg text-center backdrop-blur-md">
                  <span className="text-xs sm:text-sm font-royal font-bold text-[#F3EBDD] block">
                    {content.venue.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-[#C7A76A] font-sans-refined">
                    Jaipur, Rajasthan
                  </span>
                </div>
              </div>

              {/* View Map Overlay Link */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  'The Grand Taj Jaipur Rajasthan'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-[#101B2D]/90 border border-[#B08A45] text-[11px] font-sans-refined uppercase tracking-widest text-[#D9C9AA] hover:text-[#F3EBDD] transition-colors"
              >
                Open in Maps ↗
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
