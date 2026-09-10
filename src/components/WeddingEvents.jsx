import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Sparkles, Music, Flame, Wine, Palette, Check } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { OrnateDivider, LotusFlourish } from './BotanicalOrnaments'

export const WeddingEvents = () => {
  const { content, language } = useLanguage()
  const [downloadedEventId, setDownloadedEventId] = useState(null)
  const events = content.events.list || []

  // Map icon strings to Lucide components
  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-[#C8A49F]" />
      case 'palette':
        return <Palette className="w-5 h-5 text-[#C8A49F]" />
      case 'music':
        return <Music className="w-5 h-5 text-[#C8A49F]" />
      case 'flame':
        return <Flame className="w-5 h-5 text-[#C8A49F]" />
      case 'glass-water':
      default:
        return <Wine className="w-5 h-5 text-[#C8A49F]" />
    }
  }

  // Generate Google Calendar Link and .ics file
  const handleAddToCalendar = (event) => {
    // Dates mapping
    let startDate = '20250524T043000Z'
    let endDate = '20250524T073000Z'

    if (event.id === 'haldi') {
      startDate = '20250524T043000Z' // 10:00 AM IST
      endDate = '20250524T070000Z'
    } else if (event.id === 'mehendi') {
      startDate = '20250524T100000Z' // 03:30 PM IST
      endDate = '20250524T133000Z'
    } else if (event.id === 'sangeet') {
      startDate = '20250524T140000Z' // 07:30 PM IST
      endDate = '20250524T180000Z'
    } else if (event.id === 'wedding') {
      startDate = '20250525T124600Z' // 06:16 PM IST
      endDate = '20250525T163000Z'
    } else if (event.id === 'reception') {
      startDate = '20250525T150000Z' // 08:30 PM IST
      endDate = '20250525T190000Z'
    }

    const title = encodeURIComponent(`${event.name} - Kajal & Nitesh Wedding`)
    const details = encodeURIComponent(`${event.description}\nDress Code: ${event.attire}`)
    const location = encodeURIComponent(`${event.venue}, Jaipur, Rajasthan`)

    // Open Google Calendar URL directly
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}`
    window.open(googleCalUrl, '_blank')

    setDownloadedEventId(event.id)
    setTimeout(() => setDownloadedEventId(null), 3000)
  }

  return (
    <section id="events" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <OrnateDivider className="mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-royal text-[#EEE4DA] tracking-wider mb-3">
            {content.events.sectionTitle}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#D8C4AC]/85 font-serif-luxury max-w-lg mx-auto italic">
            {content.events.sectionSubtitle}
          </p>
        </div>

        {/* 5 Miniature Stationery Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className={`relative rounded-2xl overflow-hidden border-2 border-[#D8C4AC]/70 bg-[#360A0E] p-1.5 shadow-[0_15px_35px_rgba(0,0,0,0.7)] group ${
                index === 3 ? 'md:col-span-2 lg:col-span-1 ring-1 ring-[#C8A49F]/50' : ''
              }`}
            >
              {/* INNER MINIATURE STATIONERY CARD */}
              <div className="rounded-xl paper-ivory text-[#2B070A] p-5 sm:p-6 flex flex-col justify-between h-full relative border border-[#D8C4AC]/50">
                {/* Hairline gold card frame */}
                <div className="absolute inset-2 border border-[#D8C4AC]/35 rounded-lg pointer-events-none" />

                <div>
                  {/* Top Bar: Ceremony Icon + Date Tag */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#4D0E13] border border-[#D8C4AC] flex items-center justify-center shadow-sm">
                      {renderIcon(event.icon)}
                    </div>
                    <span className="text-[11px] font-sans-refined uppercase tracking-widest font-semibold text-[#4D0E13] bg-[#D8C4AC]/35 px-3 py-1 rounded-full border border-[#D8C4AC]/50">
                      {event.date}
                    </span>
                  </div>

                  {/* Ceremony Title & Subtitle */}
                  <h3 className="text-2xl font-royal text-[#4D0E13] mb-1 group-hover:text-[#63131A] transition-colors">
                    {event.name}
                  </h3>
                  <p className="text-xs font-serif-luxury italic text-[#C8A49F] mb-3 font-semibold">
                    {event.subname}
                  </p>

                  <p className="text-xs sm:text-sm text-[#2B070A]/85 font-serif-luxury leading-relaxed mb-4">
                    {event.description}
                  </p>
                </div>

                {/* Details Footer */}
                <div className="border-t border-[#D8C4AC]/35 pt-3.5 space-y-2">
                  {/* Time */}
                  <div className="flex items-center gap-2 text-xs font-sans-refined text-[#2B070A]">
                    <Clock className="w-3.5 h-3.5 text-[#C8A49F] shrink-0" />
                    <span>{event.time}</span>
                  </div>

                  {/* Venue */}
                  <div className="flex items-center gap-2 text-xs font-sans-refined text-[#2B070A]">
                    <MapPin className="w-3.5 h-3.5 text-[#C8A49F] shrink-0" />
                    <span className="truncate">{event.venue}</span>
                  </div>

                  {/* Attire / Dress Code */}
                  <div className="pt-1.5 pb-2">
                    <span className="text-[10px] uppercase tracking-wider text-[#C8A49F] font-sans-refined block font-bold">
                      {content.events.dressCode}:
                    </span>
                    <span className="text-xs font-serif-luxury text-[#2B070A] italic">
                      {event.attire}
                    </span>
                  </div>

                  {/* Add to Calendar Button */}
                  <button
                    onClick={() => handleAddToCalendar(event)}
                    className="w-full mt-2 py-2 px-3 rounded-lg bg-[#4D0E13] hover:bg-[#63131A] text-[#EEE4DA] hover:text-[#EEE4DA] border border-[#D8C4AC] text-xs font-sans-refined uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    {downloadedEventId === event.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Added to Calendar</span>
                      </>
                    ) : (
                      <>
                        <Calendar className="w-3.5 h-3.5 text-[#C8A49F]" />
                        <span>{content.events.addToCalendar}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
