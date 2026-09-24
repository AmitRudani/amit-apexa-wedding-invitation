import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2, User, Phone, Users, HeartHandshake, Utensils } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { OrnateDivider, LotusFlourish } from './BotanicalOrnaments'
import { MonogramSeal } from './MonogramSeal'

export const RsvpSection = () => {
  const { content } = useLanguage()
  const rsvpContent = content.rsvp

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    attending: 'yes',
    guests: '2 Guests',
    selectedEvents: ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'],
    diet: 'Pure Vegetarian',
    wishes: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errorMsg) setErrorMsg('')
  }

  const handleEventToggle = (eventId) => {
    setFormData((prev) => {
      const exists = prev.selectedEvents.includes(eventId)
      return {
        ...prev,
        selectedEvents: exists
          ? prev.selectedEvents.filter((id) => id !== eventId)
          : [...prev.selectedEvents, eventId]
      }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name.')
      return
    }

    setIsSubmitting(true)

    // Save to localStorage for demo persistence
    setTimeout(() => {
      try {
        const existing = JSON.parse(localStorage.getItem('wedding_rsvps') || '[]')
        existing.push({
          ...formData,
          submittedAt: new Date().toISOString()
        })
        localStorage.setItem('wedding_rsvps', JSON.stringify(existing))
      } catch (err) {
        console.log('Error saving RSVP', err)
      }

      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 1200)
  }

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      attending: 'yes',
      guests: '2 Guests',
      selectedEvents: ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'],
      diet: 'Pure Vegetarian',
      wishes: ''
    })
    setIsSubmitted(false)
  }

  return (
    <section id="rsvp" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <OrnateDivider className="mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-royal text-[#EEE4DA] tracking-wider mb-3">
            {rsvpContent.sectionTitle}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#D8C4AC]/85 font-serif-luxury max-w-lg mx-auto italic">
            {rsvpContent.sectionSubtitle}
          </p>
        </div>

        {/* RSVP Stationery Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl paper-ivory text-[#2B070A] p-6 sm:p-10 border-2 border-[#D8C4AC] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Inner Hairline Sand Border */}
          <div className="absolute inset-3 border border-[#D8C4AC]/40 rounded-xl pointer-events-none" />

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6 relative z-10"
              >
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-sans-refined uppercase tracking-widest text-[#4D0E13] font-bold mb-2">
                    {rsvpContent.nameLabel} *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#C8A49F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={rsvpContent.namePlaceholder}
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#FAF5EE] border border-[#D8C4AC]/60 focus:border-[#4D0E13] focus:ring-1 focus:ring-[#4D0E13] text-sm text-[#4D0E13] font-serif-luxury placeholder:text-[#2B070A]/40 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Phone / WhatsApp */}
                <div>
                  <label className="block text-xs font-sans-refined uppercase tracking-widest text-[#4D0E13] font-bold mb-2">
                    {rsvpContent.phoneLabel}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#C8A49F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder={rsvpContent.phonePlaceholder}
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#FAF5EE] border border-[#D8C4AC]/60 focus:border-[#4D0E13] focus:ring-1 focus:ring-[#4D0E13] text-sm text-[#4D0E13] font-serif-luxury placeholder:text-[#2B070A]/40 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Attendance Toggle (Joyfully Accept / Regretfully Decline) */}
                <div>
                  <label className="block text-xs font-sans-refined uppercase tracking-widest text-[#4D0E13] font-bold mb-2">
                    {rsvpContent.attendingLabel}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, attending: 'yes' }))}
                      className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-sans-refined uppercase tracking-wider font-semibold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                        formData.attending === 'yes'
                          ? 'bg-[#4D0E13] text-[#EEE4DA] border-[#4D0E13] shadow-md'
                          : 'bg-[#FAF5EE] text-[#2B070A] border-[#D8C4AC]/50 hover:border-[#D8C4AC]'
                      }`}
                    >
                      <HeartHandshake className="w-4 h-4 text-[#C8A49F]" />
                      {rsvpContent.attendingYes}
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, attending: 'no' }))}
                      className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-sans-refined uppercase tracking-wider font-semibold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                        formData.attending === 'no'
                          ? 'bg-[#4D0E13] text-[#EEE4DA] border-[#4D0E13] shadow-md'
                          : 'bg-[#FAF5EE] text-[#2B070A] border-[#D8C4AC]/50 hover:border-[#D8C4AC]'
                      }`}
                    >
                      {rsvpContent.attendingNo}
                    </button>
                  </div>
                </div>

                {formData.attending === 'yes' && (
                  <>
                    {/* Number of Guests & Dietary Preference */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Guest Count */}
                      <div>
                        <label className="block text-xs font-sans-refined uppercase tracking-widest text-[#4D0E13] font-bold mb-2">
                          {rsvpContent.guestsLabel}
                        </label>
                        <div className="relative">
                          <Users className="w-4 h-4 text-[#C8A49F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            name="guests"
                            value={formData.guests}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#FAF5EE] border border-[#D8C4AC]/60 focus:border-[#4D0E13] text-sm text-[#4D0E13] font-serif-luxury outline-none appearance-none cursor-pointer"
                          >
                            {rsvpContent.guestsOptions.map((opt, idx) => (
                              <option key={idx} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Dietary Preference */}
                      <div>
                        <label className="block text-xs font-sans-refined uppercase tracking-widest text-[#4D0E13] font-bold mb-2">
                          {rsvpContent.dietLabel}
                        </label>
                        <div className="relative">
                          <Utensils className="w-4 h-4 text-[#C8A49F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            name="diet"
                            value={formData.diet}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#FAF5EE] border border-[#D8C4AC]/60 focus:border-[#4D0E13] text-sm text-[#4D0E13] font-serif-luxury outline-none appearance-none cursor-pointer"
                          >
                            {rsvpContent.dietOptions.map((opt, idx) => (
                              <option key={idx} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Attending Ceremonies */}
                    <div>
                      <label className="block text-xs font-sans-refined uppercase tracking-widest text-[#4D0E13] font-bold mb-2">
                        {rsvpContent.eventsLabel}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {(content?.events?.list || [
                          { id: 'haldi', name: 'Haldi' },
                          { id: 'mehendi', name: 'Mehendi' },
                          { id: 'sangeet', name: 'Sangeet' },
                          { id: 'wedding', name: 'Wedding' },
                          { id: 'reception', name: 'Reception' }
                        ]).map((evt) => {
                          const isChecked = formData.selectedEvents.includes(evt.id)
                          return (
                            <button
                              key={evt.id}
                              type="button"
                              onClick={() => handleEventToggle(evt.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-serif-luxury transition-all cursor-pointer border ${
                                isChecked
                                  ? 'bg-[#4D0E13] text-[#EEE4DA] border-[#4D0E13]'
                                  : 'bg-[#FAF5EE] text-[#2B070A] border-[#D8C4AC]/50 hover:border-[#D8C4AC]'
                              }`}
                            >
                              {isChecked ? '✓ ' : '+ '}
                              {evt.name}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Wishes & Blessings */}
                <div>
                  <label className="block text-xs font-sans-refined uppercase tracking-widest text-[#4D0E13] font-bold mb-2">
                    {rsvpContent.wishesLabel}
                  </label>
                  <textarea
                    name="wishes"
                    rows="3"
                    value={formData.wishes}
                    onChange={handleInputChange}
                    placeholder={rsvpContent.wishesPlaceholder}
                    className="w-full p-3.5 rounded-lg bg-[#FAF5EE] border border-[#D8C4AC]/60 focus:border-[#4D0E13] text-sm text-[#4D0E13] font-serif-luxury placeholder:text-[#2B070A]/40 outline-none transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-red-700 text-xs font-sans-refined font-semibold">{errorMsg}</p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-xl bg-[#4D0E13] hover:bg-[#63131A] text-[#EEE4DA] hover:text-[#EEE4DA] border-2 border-[#D8C4AC] text-xs sm:text-sm font-sans-refined uppercase tracking-[0.25em] font-semibold flex items-center justify-center gap-3 transition-all duration-300 shadow-md cursor-pointer disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span>{rsvpContent.submittingButton}</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#C8A49F]" />
                      <span>{rsvpContent.submitButton}</span>
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              /* Success Confirmation Card */
              <motion.div
                key="rsvp-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 sm:py-12 space-y-4"
              >
                <div className="flex justify-center">
                  <MonogramSeal size={84} initials="K N" />
                </div>
                <div className="flex justify-center">
                  <CheckCircle2 className="w-10 h-10 text-[#4D0E13]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-royal text-[#4D0E13]">
                  {rsvpContent.successTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#2B070A]/90 font-serif-luxury max-w-md mx-auto italic">
                  {rsvpContent.successDesc}
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2 rounded-full border border-[#D8C4AC] text-xs font-sans-refined uppercase tracking-widest text-[#4D0E13] hover:bg-[#4D0E13] hover:text-[#EEE4DA] transition-colors cursor-pointer"
                  >
                    {rsvpContent.sendAnother}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
