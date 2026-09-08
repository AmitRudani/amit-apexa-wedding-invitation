import React from 'react'

/**
 * Authentic Molten Wax Seal Stamp inspired by royal heraldic wax seals.
 * Features organic melted wax contour, 3D raised bevel rim, recessed stamped bed,
 * and classical engraved serif monogram "AA" with ornate Baroque scroll flourishes.
 */
export const WaxSealStamp = ({
  size = 96,
  className = '',
  onClick,
  interactive = true
}) => {
  return (
    <div
      onClick={onClick}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center cursor-${
        interactive ? 'pointer hover:scale-105 transition-transform duration-300' : 'default'
      } select-none ${className}`}
    >
      {/* Deep Under-Seal Cast Shadow */}
      <div className="absolute inset-0 rounded-full shadow-[0_12px_35px_rgba(0,0,0,0.7),0_4px_12px_rgba(0,0,0,0.5)]" />

      {/* Organic Molten Wax Seal SVG */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full relative z-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Molten Antique Gold Wax Gradient */}
          <radialGradient id="waxBaseGrad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#E9D7B0" />
            <stop offset="25%" stopColor="#C7A76A" />
            <stop offset="65%" stopColor="#9E7431" />
            <stop offset="90%" stopColor="#75521C" />
            <stop offset="100%" stopColor="#4E340E" />
          </radialGradient>

          {/* Stamped Bed Inner Depression Gradient */}
          <radialGradient id="waxBedGrad" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#C4A365" />
            <stop offset="60%" stopColor="#946E2B" />
            <stop offset="100%" stopColor="#664614" />
          </radialGradient>

          {/* Highlights and Shading for Organic Lip */}
          <linearGradient id="waxHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2D6" stopOpacity="0.8" />
            <stop offset="35%" stopColor="#D8B779" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#80591E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B2609" stopOpacity="0.95" />
          </linearGradient>

          {/* 3D Engraving / Stamp Deboss Filter */}
          <filter id="debossFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.8" dy="1.2" stdDeviation="0.6" floodColor="#261604" floodOpacity="0.85" />
            <feDropShadow dx="-0.6" dy="-0.6" stdDeviation="0.4" floodColor="#FFE8B8" floodOpacity="0.55" />
          </filter>

          <filter id="lipShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1.5" dy="2.5" stdDeviation="2" floodColor="#1F1303" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* ORGANIC MELTED OUTER LIP (Simulating natural molten wax pool with soft irregular lobes) */}
        <path
          d="M 50 4
             C 64 3, 76 8, 86 18
             C 94 27, 98 40, 96 54
             C 95 68, 88 80, 77 88
             C 65 96, 52 97, 38 95
             C 24 93, 12 85, 6 72
             C 1 60, 2 46, 7 34
             C 13 20, 26 8, 39 4
             C 44 2, 47 4, 50 4 Z"
          fill="url(#waxBaseGrad)"
          filter="url(#lipShadow)"
        />

        {/* Outer Lip Top Bevel Highlight */}
        <path
          d="M 50 5
             C 63 4, 75 9, 85 19
             C 93 28, 96 40, 95 53
             C 94 66, 87 78, 76 86
             C 65 94, 52 95, 39 93
             C 26 91, 14 83, 8 71
             C 3 60, 4 47, 9 35
             C 15 22, 27 10, 40 5
             Z"
          fill="none"
          stroke="url(#waxHighlight)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* CIRCULAR STAMPED DEPRESSION (The matrix impressed into the molten wax) */}
        <circle
          cx="50"
          cy="50"
          r="36.5"
          fill="url(#waxBedGrad)"
          stroke="#4A310C"
          strokeWidth="1.8"
        />

        {/* Stepped Inner Beading Ring */}
        <circle
          cx="50"
          cy="50"
          r="34"
          fill="none"
          stroke="#D4B678"
          strokeWidth="0.8"
          strokeOpacity="0.65"
        />

        <circle
          cx="50"
          cy="50"
          r="32"
          fill="none"
          stroke="#422906"
          strokeWidth="0.6"
          strokeDasharray="1.5 1.5"
          strokeOpacity="0.5"
        />

        {/* MONOGRAM "AA" WITH BAROQUE SCROLL FLOURISHES (Matching Reference Wax Stamp) */}
        <g filter="url(#debossFilter)" fill="#52360E" stroke="#3D2607" strokeWidth="0.3">
          
          {/* Ornate Flourish Left */}
          <path
            d="M 22 56 
               C 18 52, 17 44, 23 40 
               C 27 38, 30 42, 28 46 
               C 26 50, 21 51, 23 55 
               C 25 58, 31 56, 33 52"
            fill="none"
            stroke="#4A310C"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="21" cy="42" r="1.2" fill="#FFE09E" />
          <circle cx="29" cy="56" r="0.9" fill="#FFE09E" />

          {/* Ornate Flourish Right */}
          <path
            d="M 78 56 
               C 82 52, 83 44, 77 40 
               C 73 38, 70 42, 72 46 
               C 74 50, 79 51, 77 55 
               C 75 58, 69 56, 67 52"
            fill="none"
            stroke="#4A310C"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="79" cy="42" r="1.2" fill="#FFE09E" />
          <circle cx="71" cy="56" r="0.9" fill="#FFE09E" />

          {/* FIRST LETTER "A" (Classical High-Contrast Serif with Hatched Bar) */}
          <text
            x="41"
            y="62"
            fontFamily="'Cinzel', 'Playfair Display', 'Cormorant Garamond', serif"
            fontSize="34"
            fontWeight="700"
            textAnchor="middle"
            fill="#FFE8BA"
            letterSpacing="-2"
          >
            A
          </text>

          {/* SECOND LETTER "A" (Interlocking slightly behind / layered) */}
          <text
            x="59"
            y="62"
            fontFamily="'Cinzel', 'Playfair Display', 'Cormorant Garamond', serif"
            fontSize="34"
            fontWeight="700"
            textAnchor="middle"
            fill="#FFE8BA"
            letterSpacing="-2"
          >
            A
          </text>

          {/* Delicate Bottom Flourish Swirl */}
          <path
            d="M 36 67 Q 50 74 64 67"
            fill="none"
            stroke="#4A310C"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="50" cy="72" r="1.4" fill="#FFE8BA" />
        </g>
      </svg>
    </div>
  )
}
