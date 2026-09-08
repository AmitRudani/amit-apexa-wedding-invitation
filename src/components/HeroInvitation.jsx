import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { GaneshOm, KalashFlourish } from './GaneshOm'
import { BotanicalCorner, LotusFlourish } from './BotanicalOrnaments'
import { MughalArchOutline } from './MughalArch'
import { MonogramSeal } from './MonogramSeal'

export const HeroInvitation = () => {
  const { content, isGujarati } = useLanguage()

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 px-3 sm:px-6 flex items-center justify-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#17243A]/30 blur-[130px]" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] rounded-full bg-[#B08A45]/5 blur-[100px]" />
      </div>

      {/* Main Luxury Invitation Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[540px] md:max-w-[580px] rounded-2xl overflow-hidden shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85),0_0_40px_rgba(176,138,69,0.18)] border-2 border-[#B08A45]/75 bg-[#101B2D]"
      >
        {/* Folio Navy Mat Outer Margin with Dual Gold Inlay Border */}
        <div className="p-3 sm:p-5 relative bg-[#101B2D]">
          {/* Folio Border Echo */}
          <div className="absolute inset-2 sm:inset-3 border border-[#B08A45]/40 rounded-xl pointer-events-none" />

          {/* Corner Botanical Floral Sprigs on Folio */}
          <div className="absolute top-4 left-4 pointer-events-none opacity-85 z-20">
            <BotanicalCorner className="w-14 h-14 sm:w-16 sm:h-16 text-[#C7A76A]" position="top-left" />
          </div>
          <div className="absolute top-4 right-4 pointer-events-none opacity-85 z-20">
            <BotanicalCorner className="w-14 h-14 sm:w-16 sm:h-16 text-[#C7A76A]" position="top-right" />
          </div>

          {/* INNER WARM IVORY INVITATION CARD */}
          <div className="relative rounded-xl paper-ivory text-[#40372D] overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.35)] border border-[#B08A45]/50">
            
            {/* Top Scalloped Arch Architectural Outline */}
            <div className="relative pt-6 px-4 sm:px-8 pb-3">
              <div className="w-full flex justify-center mb-1">
                <MughalArchOutline className="w-full max-w-[460px] h-12 sm:h-14" />
              </div>

              {/* Sacred Om Symbol */}
              <div className="flex justify-center -mt-2 mb-1.5">
                <GaneshOm className="w-9 h-9 sm:w-11 sm:h-11 text-[#B08A45]" />
              </div>

              {/* Ganesh Mantra */}
              <p className="text-center text-[#B08A45] text-[11px] sm:text-xs tracking-[0.25em] font-serif-luxury font-semibold uppercase">
                {content.invitation.ganeshMantra}
              </p>

              {/* With the Blessings of our Parents */}
              <div className="text-center mt-2.5 mb-1">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#40372D]/90 font-sans-refined">
                  {content.invitation.blessing}
                </p>
                <div className="flex justify-center mt-0.5">
                  <KalashFlourish className="w-12 h-4 text-[#B08A45]/80" />
                </div>
              </div>

              {/* Parents Names: Two Columns with Center Divider */}
              <div className="grid grid-cols-2 gap-2 sm:gap-4 my-2.5 max-w-md mx-auto text-center relative py-1">
                {/* Bride's Parents */}
                <div className="px-1 sm:px-2">
                  <p className="text-[10px] sm:text-[11.5px] font-semibold tracking-wider text-[#101B2D] uppercase font-sans-refined">
                    {content.parents.brideFather}
                  </p>
                  <p className="text-[10px] sm:text-[11.5px] font-semibold tracking-wider text-[#101B2D] uppercase font-sans-refined">
                    {content.parents.brideMother}
                  </p>
                </div>

                {/* Fine Center Gold Vertical Divider */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-8 bg-gradient-to-b from-transparent via-[#B08A45]/80 to-transparent" />

                {/* Groom's Parents */}
                <div className="px-1 sm:px-2">
                  <p className="text-[10px] sm:text-[11.5px] font-semibold tracking-wider text-[#101B2D] uppercase font-sans-refined">
                    {content.parents.groomFather}
                  </p>
                  <p className="text-[10px] sm:text-[11.5px] font-semibold tracking-wider text-[#101B2D] uppercase font-sans-refined">
                    {content.parents.groomMother}
                  </p>
                </div>
              </div>

              {/* Invitation Line */}
              <div className="text-center my-3">
                <p className="text-[9.5px] sm:text-[10.5px] tracking-[0.22em] text-[#40372D]/80 uppercase font-sans-refined leading-relaxed max-w-xs mx-auto">
                  {content.invitation.invitationText}
                </p>
              </div>

              {/* BRIDE NAME */}
              <div className="text-center mt-2">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-royal tracking-widest text-[#B08A45] drop-shadow-sm font-semibold">
                  {content.couple.bride}
                </h1>
                <p className="text-xs sm:text-sm font-script text-[#40372D]/90 my-0.5">
                  {content.invitation.daughterOf}
                </p>
                <p className="text-[10.5px] sm:text-xs text-[#40372D]/85 font-serif-luxury tracking-wide">
                  {content.parents.brideFather} & {content.parents.brideMother}
                </p>
              </div>

              {/* "and" */}
              <div className="flex items-center justify-center gap-3 my-2">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#B08A45]/70" />
                <span className="font-script text-base sm:text-lg text-[#B08A45] italic">
                  {content.invitation.and}
                </span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#B08A45]/70" />
              </div>

              {/* GROOM NAME */}
              <div className="text-center mb-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-royal tracking-widest text-[#B08A45] drop-shadow-sm font-semibold">
                  {content.couple.groom}
                </h1>
                <p className="text-xs sm:text-sm font-script text-[#40372D]/90 my-0.5">
                  {content.invitation.sonOf}
                </p>
                <p className="text-[10.5px] sm:text-xs text-[#40372D]/85 font-serif-luxury tracking-wide">
                  {content.parents.groomFather} & {content.parents.groomMother}
                </p>
              </div>
            </div>

            {/* HORIZONTAL NAVY BELLY BAND WITH MONOGRAM SEAL */}
            <div className="relative my-1">
              <div className="h-12 sm:h-14 w-full bg-[#101B2D] border-t-2 border-b-2 border-[#B08A45] flex items-center justify-between px-3 sm:px-6 relative shadow-md">
                {/* Fine Botanical Vine Art on Band */}
                <div className="flex-1 flex items-center justify-start opacity-70">
                  <BotanicalCorner className="w-12 h-12 text-[#C7A76A] -scale-y-100" />
                  <div className="h-px w-full max-w-[80px] bg-gradient-to-r from-[#B08A45]/80 to-transparent" />
                </div>

                <div className="flex-1 flex items-center justify-end opacity-70">
                  <div className="h-px w-full max-w-[80px] bg-gradient-to-l from-[#B08A45]/80 to-transparent" />
                  <BotanicalCorner className="w-12 h-12 text-[#C7A76A] -scale-100" />
                </div>

                {/* Central Monogram Seal overlapping band */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <MonogramSeal size={74} initials={content.couple.monogram || 'K N'} />
                </div>
              </div>
            </div>

            {/* COUPLE ILLUSTRATION SCENE */}
            <div className="relative px-3 sm:px-6 pt-3 pb-2 bg-gradient-to-b from-[#F3EBDD] via-[#FAF6F0] to-[#F3EBDD]">
              <div className="relative rounded-lg overflow-hidden border border-[#B08A45]/40 shadow-sm max-w-[420px] mx-auto aspect-[16/9.8] bg-[#F7F2E8]">
                <img
                  src="/assets/couple_illustration.jpg"
                  alt="Kajal and Nitesh Royal Indian Wedding Scene"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
                <div className="absolute inset-0 border border-[#B08A45]/30 pointer-events-none" />
              </div>
            </div>

            {/* EVENT DETAILS TRIPLE COLUMN SECTION */}
            <div className="px-3 sm:px-6 pt-3 pb-5">
              <div className="grid grid-cols-3 gap-1 sm:gap-3 text-center border-t border-b border-[#B08A45]/40 py-3.5 my-1">
                {/* Column 1: Date */}
                <div className="flex flex-col items-center justify-center px-1">
                  <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B08A45] mb-1" />
                  <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-sans-refined text-[#40372D]/90">
                    {content.eventDetails.day}
                  </span>
                  <span className="text-xl sm:text-2xl font-royal font-bold text-[#101B2D] my-0.5">
                    {content.eventDetails.date}
                  </span>
                  <span className="text-[8.5px] sm:text-[9.5px] tracking-widest uppercase font-sans-refined text-[#40372D]/80">
                    {content.eventDetails.monthYear}
                  </span>
                </div>

                {/* Column 2: Muhurat Time */}
                <div className="flex flex-col items-center justify-center border-l border-r border-[#B08A45]/30 px-1">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B08A45] mb-1" />
                  <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-sans-refined text-[#40372D]/90">
                    {content.eventDetails.muhurat}
                  </span>
                  <span className="text-sm sm:text-base font-royal font-bold text-[#101B2D] my-0.5">
                    {content.eventDetails.time}
                  </span>
                  <span className="text-[8.5px] sm:text-[9.5px] tracking-widest uppercase font-sans-refined text-[#40372D]/80">
                    {content.eventDetails.timeSuffix}
                  </span>
                </div>

                {/* Column 3: Venue */}
                <div className="flex flex-col items-center justify-center px-1">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B08A45] mb-1" />
                  <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-sans-refined text-[#40372D]/90">
                    VENUE
                  </span>
                  <span className="text-[11px] sm:text-xs font-royal font-bold text-[#101B2D] my-0.5 leading-tight">
                    {content.eventDetails.venue}
                  </span>
                  <span className="text-[8px] sm:text-[9px] tracking-wider uppercase font-sans-refined text-[#40372D]/80">
                    {content.eventDetails.location}
                  </span>
                </div>
              </div>

              {/* Bottom Lotus & Reception Notice */}
              <div className="text-center mt-3">
                <div className="flex justify-center mb-1">
                  <LotusFlourish className="w-6 h-4 text-[#B08A45]" />
                </div>
                <p className="text-[10px] sm:text-[11px] tracking-[0.25em] text-[#B08A45] uppercase font-sans-refined font-semibold">
                  {content.invitation.reception}
                </p>
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  )
}
