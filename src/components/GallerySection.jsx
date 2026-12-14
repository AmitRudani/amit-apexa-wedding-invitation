import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { OrnateDivider, LotusFlourish } from './BotanicalOrnaments'
import { KapText } from './KapText'

export const GallerySection = () => {
  const { content } = useLanguage()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeImageIndex, setActiveImageIndex] = useState(null)

  // Curated high-res Indian royal wedding photography (palaces, bridal lehengas, sherwani, rituals)
  const defaultGalleryImages = [
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop', // Royal couple palace
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop', // Indian wedding jewelry & hands
    'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop', // Romantic evening setup
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop', // Golden lights
    'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?q=80&w=1200&auto=format&fit=crop', // Architecture arches
    'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1200&auto=format&fit=crop'  // Joyous celebration
  ]

  const galleryItems = content.gallery.items.map((item, idx) => ({
    ...item,
    imageSrc: defaultGalleryImages[idx % defaultGalleryImages.length]
  }))

  const filteredItems =
    selectedCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory)

  const openLightbox = (index) => setActiveImageIndex(index)
  const closeLightbox = () => setActiveImageIndex(null)

  const handlePrev = (e) => {
    e.stopPropagation()
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1))
  }

  const handleNext = (e) => {
    e.stopPropagation()
    setActiveImageIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0))
  }

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 relative bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <OrnateDivider className="mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-royal text-[#EEE4DA] tracking-wider mb-3">
            <KapText text={content.gallery.sectionTitle} />
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#D8C4AC]/85 font-serif-luxury max-w-lg mx-auto italic">
            {content.gallery.sectionSubtitle}
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {Object.entries(content.gallery.categories).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`px-4 py-1.5 rounded-full text-xs font-sans-refined uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                  selectedCategory === key
                    ? 'bg-[#3C5070] text-[#F5F0E9] font-bold border border-[#E0C58F] shadow-[0_0_15px_rgba(60,80,112,0.65)]'
                    : 'bg-[#2A0609] text-[#D8C4AC] border border-[#D8C4AC]/40 hover:border-[#C8A49F]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid (sharp printed photographs with thin gold borders) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              onClick={() => openLightbox(index)}
              className="group relative cursor-pointer overflow-hidden border-2 border-[#D8C4AC]/70 bg-[#2A0609] shadow-[0_12px_30px_rgba(0,0,0,0.7)] p-2"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1A0306]">
                <img
                  src={item.imageSrc}
                  alt={item.alt || item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                
                {/* Subtle Hover Shimmer Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A0609]/95 via-[#2A0609]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="text-[10px] uppercase tracking-widest font-sans-refined text-[#C8A49F]">
                    {item.title}
                  </span>
                  <p className="text-xs text-[#EEE4DA] font-serif-luxury italic">
                    {item.caption}
                  </p>
                  <div className="absolute top-3 right-3 p-1.5 rounded-full bg-[#2A0609]/80 border border-[#D8C4AC]/60 text-[#C8A49F]">
                    <Eye className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* Caption Underneath (Editorial Print style) */}
              <div className="pt-3 pb-1 text-center">
                <h4 className="text-sm font-royal text-[#EEE4DA] tracking-wide">
                  {item.title}
                </h4>
                <p className="text-xs text-[#D8C4AC]/75 font-serif-luxury italic mt-0.5">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeImageIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-[#140204]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 select-none"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-2 rounded-full bg-[#2A0609] border border-[#D8C4AC] text-[#EEE4DA] hover:text-[#C8A49F] transition-colors z-50 cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Previous Button */}
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-8 p-3 rounded-full bg-[#2A0609]/80 border border-[#D8C4AC] text-[#EEE4DA] hover:text-[#C8A49F] transition-colors z-50 cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Lightbox Image & Caption */}
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
              >
                <div className="relative border-2 border-[#D8C4AC] bg-[#2A0609] p-2 shadow-2xl rounded-sm">
                  <img
                    src={filteredItems[activeImageIndex]?.imageSrc}
                    alt={filteredItems[activeImageIndex]?.alt}
                    className="max-h-[70vh] w-auto max-w-full object-contain"
                  />
                </div>
                <div className="text-center mt-4">
                  <h3 className="text-lg sm:text-xl font-royal text-[#EEE4DA]">
                    {filteredItems[activeImageIndex]?.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D8C4AC] font-serif-luxury italic">
                    {filteredItems[activeImageIndex]?.caption}
                  </p>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-8 p-3 rounded-full bg-[#2A0609]/80 border border-[#D8C4AC] text-[#EEE4DA] hover:text-[#C8A49F] transition-colors z-50 cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
