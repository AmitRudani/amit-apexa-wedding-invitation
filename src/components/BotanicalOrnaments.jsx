import React from 'react'

export const BotanicalCorner = ({ className = 'w-24 h-24 text-[#C7A76A]', position = 'top-left' }) => {
  const getTransform = () => {
    switch (position) {
      case 'top-right':
        return 'scaleX(-1)'
      case 'bottom-left':
        return 'scaleY(-1)'
      case 'bottom-right':
        return 'scale(-1, -1)'
      default:
        return 'none'
    }
  }

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={{ transform: getTransform() }}
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Delicate floral sprig with leaves and blossoms inspired by Indian wedding stationery */}
      <g strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
        {/* Main stem arching out */}
        <path d="M5 5 C15 35, 45 45, 80 50" />
        <path d="M5 5 C35 15, 45 45, 50 80" />
        
        {/* Blossom 1 */}
        <circle cx="50" cy="50" r="4.5" fill="none" strokeWidth="1.2" />
        <path d="M50 42 C47 45, 47 48, 50 50 C53 48, 53 45, 50 42 Z" fill="currentColor" fillOpacity="0.15" />
        <path d="M50 58 C47 55, 47 52, 50 50 C53 52, 53 55, 50 58 Z" fill="currentColor" fillOpacity="0.15" />
        <path d="M42 50 C45 47, 48 47, 50 50 C48 53, 45 53, 42 50 Z" fill="currentColor" fillOpacity="0.15" />
        <path d="M58 50 C55 47, 52 47, 50 50 C52 53, 55 53, 58 50 Z" fill="currentColor" fillOpacity="0.15" />

        {/* Outer Blossom 2 */}
        <circle cx="80" cy="50" r="3.5" />
        <circle cx="50" cy="80" r="3.5" />

        {/* Botanical leaves along stems */}
        <path d="M22 18 C30 16, 34 22, 28 26 C22 24, 20 20, 22 18 Z" fill="currentColor" fillOpacity="0.12" />
        <path d="M18 22 C16 30, 22 34, 26 28 C24 22, 20 20, 18 22 Z" fill="currentColor" fillOpacity="0.12" />
        <path d="M36 32 C46 30, 48 38, 42 42 C36 40, 34 34, 36 32 Z" fill="currentColor" fillOpacity="0.12" />
        <path d="M32 36 C30 46, 38 48, 42 42 C40 36, 34 34, 32 36 Z" fill="currentColor" fillOpacity="0.12" />

        <path d="M62 48 C70 42, 75 46, 72 52 C66 52, 62 50, 62 48 Z" />
        <path d="M48 62 C42 70, 46 75, 52 72 C52 66, 50 62, 48 62 Z" />

        {/* Small buds & curly tendrils */}
        <path d="M12 8 C16 12, 14 16, 10 16" />
        <path d="M8 12 C12 16, 16 14, 16 10" />
      </g>
    </svg>
  )
}

export const LotusFlourish = ({ className = 'w-8 h-8 text-[#B08A45]' }) => {
  return (
    <svg viewBox="0 0 60 40" className={className} fill="none" stroke="currentColor">
      <g strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Central petal */}
        <path d="M30 6 C26 16, 26 26, 30 32 C34 26, 34 16, 30 6 Z" fill="currentColor" fillOpacity="0.2" />
        {/* Left inner petal */}
        <path d="M30 32 C23 28, 17 20, 20 12 C24 16, 27 24, 30 32 Z" fill="currentColor" fillOpacity="0.15" />
        {/* Right inner petal */}
        <path d="M30 32 C37 28, 43 20, 40 12 C36 16, 33 24, 30 32 Z" fill="currentColor" fillOpacity="0.15" />
        {/* Outer petals */}
        <path d="M30 32 C18 31, 10 24, 12 18 C16 21, 22 28, 30 32 Z" />
        <path d="M30 32 C42 31, 50 24, 48 18 C44 21, 38 28, 30 32 Z" />
        {/* Base line */}
        <path d="M22 35 C26 34, 34 34, 38 35" />
      </g>
    </svg>
  )
}

export const OrnateDivider = ({ className = 'w-full max-w-xs h-6 text-[#B08A45]' }) => {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B08A45]/60 to-[#B08A45]" />
      <LotusFlourish className="w-6 h-5 text-[#B08A45]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B08A45]/60 to-[#B08A45]" />
    </div>
  )
}
