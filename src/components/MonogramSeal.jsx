import React from 'react'

export const MonogramSeal = ({
  size = 80,
  initials = 'K N',
  className = '',
  onClick,
  interactive = false
}) => {
  const parts = (initials || 'K N').trim().split(/\s+/)
  const firstInitial = parts[0] || 'K'
  const secondInitial = parts[1] || ''

  return (
    <div
      onClick={onClick}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center rounded-full cursor-${
        interactive ? 'pointer hover:scale-105 transition-transform duration-300' : 'default'
      } select-none ${className}`}
    >
      {/* Outer Glow / Shadow */}
      <div className="absolute inset-0 rounded-full shadow-[0_4px_25px_rgba(0,0,0,0.6),0_0_15px_rgba(60,80,112,0.55)]" />

      {/* SVG Seal with Concentric Rings and Monogram */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full relative z-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="sealNavyGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#3C5070" />
            <stop offset="50%" stopColor="#172D63" />
            <stop offset="100%" stopColor="#0B1839" />
          </radialGradient>

          <linearGradient id="sealGoldRims" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#F5F0E9" />
            <stop offset="50%" stopColor="#E0C58F" />
            <stop offset="75%" stopColor="#D9CBC2" />
            <stop offset="100%" stopColor="#B09664" />
          </linearGradient>

          <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1" dy="1.5" stdDeviation="1.5" floodColor="#000" floodOpacity="0.7" />
          </filter>
        </defs>

        {/* Outer Ring */}
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="url(#sealGoldRims)"
          strokeWidth="2.5"
        />

        {/* Second Bevel Ring */}
        <circle
          cx="50"
          cy="50"
          r="44.5"
          fill="none"
          stroke="url(#sealGoldRims)"
          strokeWidth="1"
          strokeOpacity="0.75"
        />

        {/* Inner Navy Disc with texture */}
        <circle
          cx="50"
          cy="50"
          r="42.5"
          fill="url(#sealNavyGrad)"
        />

        {/* Subtle Innermost Stitched Echo Ring */}
        <circle
          cx="50"
          cy="50"
          r="39.5"
          fill="none"
          stroke="url(#sealGoldRims)"
          strokeWidth="0.75"
          strokeOpacity="0.4"
          strokeDasharray="2 1.5"
        />

        {/* Interlocking Monogram Typography with botanical sprig */}
        <g filter="url(#sealShadow)" fill="url(#sealGoldRims)">
          {/* First Initial */}
          <text
            x="32"
            y="64"
            fontFamily="'Cormorant Garamond', 'Cinzel', serif"
            fontSize="38"
            fontWeight="500"
            textAnchor="middle"
            letterSpacing="-1"
          >
            {firstInitial}
          </text>

          {/* Second Initial */}
          <text
            x="58"
            y="64"
            fontFamily="'Cormorant Garamond', 'Cinzel', serif"
            fontSize="38"
            fontWeight="500"
            textAnchor="middle"
            letterSpacing="-1"
          >
            {secondInitial}
          </text>

          {/* Botanical Floral Sprig Entwined on the N */}
          <g stroke="url(#sealGoldRims)" strokeWidth="1" fill="url(#sealGoldRims)">
            <path d="M58 52 Q 68 55, 78 51" fill="none" strokeWidth="1.2" strokeLinecap="round" />
            {/* Leaves */}
            <path d="M72 49 Q 76 45, 80 47 Q 76 52, 72 49 Z" />
            <path d="M74 53 Q 78 57, 82 55 Q 78 51, 74 53 Z" />
            <path d="M78 51 Q 83 49, 86 52 Q 82 54, 78 51 Z" />
          </g>
        </g>
      </svg>
    </div>
  )
}
