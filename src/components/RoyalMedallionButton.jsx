import React from 'react'

/**
 * Luxury Royal Medallion Seal Button
 * Recreates the exact multi-layered design from the uploaded reference:
 * - Concentric metallic gold bevel rims
 * - Luminous translucent outer glass halo
 * - Deep royal navy textured disc
 * - Fine golden dashed stitching ring
 * - Metallic 3D embossed serif monogram ("AA") with botanical leaf sprig
 */
export const RoyalMedallionButton = ({
  size,
  initials = 'AA',
  className = '',
  onClick,
  interactive = true
}) => {
  const computedStyle = size ? { width: size, height: size } : {}
  const defaultSizeClass = !size ? 'w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32' : ''

  return (
    <div
      onClick={onClick}
      style={computedStyle}
      className={`relative inline-flex items-center justify-center cursor-${
        interactive ? 'pointer hover:scale-105 active:scale-95 transition-transform duration-300' : 'default'
      } select-none ${defaultSizeClass} ${className}`}
    >
      {/* Outer Luminous Glow & Drop Shadow */}
      <div className="absolute inset-0 rounded-full shadow-[0_15px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(199,167,106,0.35)]" />

      {/* SVG Royal Medallion */}
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full relative z-10 overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Luminous Outer Glass Halo Gradient */}
          <radialGradient id="haloGrad" cx="50%" cy="50%" r="50%">
            <stop offset="70%" stopColor="#D8C4AC" stopOpacity="0.15" />
            <stop offset="90%" stopColor="#EEE4DA" stopOpacity="0.35" />
            <stop offset="98%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D8C4AC" stopOpacity="0" />
          </radialGradient>

          {/* Heavy Metallic Sand & Creme Outer Rim Gradient */}
          <linearGradient id="goldRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="15%" stopColor="#EEE4DA" />
            <stop offset="35%" stopColor="#D8C4AC" />
            <stop offset="60%" stopColor="#A3785D" />
            <stop offset="85%" stopColor="#D8C4AC" />
            <stop offset="100%" stopColor="#6E4D38" />
          </linearGradient>

          {/* Second Stepped Bevel Ridge Gradient */}
          <linearGradient id="innerRidgeGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#EEE4DA" />
            <stop offset="70%" stopColor="#7E563E" />
            <stop offset="100%" stopColor="#D8C4AC" />
          </linearGradient>

          {/* Deep Royal Burgundy / Wine Red Disc Radial Shading (#4D0E13) */}
          <radialGradient id="navyDiscGrad" cx="45%" cy="40%" r="62%">
            <stop offset="0%" stopColor="#5E1117" />
            <stop offset="55%" stopColor="#4D0E13" />
            <stop offset="100%" stopColor="#1A0306" />
          </radialGradient>

          {/* 3D Metallic Sand / Creme Text Gradient */}
          <linearGradient id="monogramGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#EEE4DA" />
            <stop offset="50%" stopColor="#D8C4AC" />
            <stop offset="75%" stopColor="#C8A49F" />
            <stop offset="100%" stopColor="#7E563E" />
          </linearGradient>

          {/* 3D Drop Shadow for the Text & Foliage */}
          <filter id="monogramShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1.2" dy="2.2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.85" />
            <feDropShadow dx="-0.5" dy="-0.5" stdDeviation="0.8" floodColor="#EEE4DA" floodOpacity="0.45" />
          </filter>

          <filter id="rimDropShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="1" dy="3" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.7" />
          </filter>
        </defs>

        {/* 1. Translucent Outer Halo Ring extending slightly beyond rim */}
        <circle
          cx="60"
          cy="60"
          r="58"
          fill="none"
          stroke="url(#goldRimGrad)"
          strokeWidth="1.2"
          strokeOpacity="0.4"
        />
        <circle
          cx="60"
          cy="60"
          r="57"
          fill="none"
          stroke="#EEE4DA"
          strokeWidth="0.8"
          strokeOpacity="0.25"
        />

        {/* 2. Heavy Raised Metallic Gold Outer Bevel Rim */}
        <circle
          cx="60"
          cy="60"
          r="53.5"
          fill="none"
          stroke="url(#goldRimGrad)"
          strokeWidth="4"
          filter="url(#rimDropShadow)"
        />

        {/* 3. Second Inner Stepped Gold Bevel Ring */}
        <circle
          cx="60"
          cy="60"
          r="49"
          fill="none"
          stroke="url(#innerRidgeGrad)"
          strokeWidth="1.5"
        />

        {/* 4. Deep Royal Burgundy Interior Disc */}
        <circle
          cx="60"
          cy="60"
          r="47"
          fill="url(#navyDiscGrad)"
        />

        {/* 5. Delicate Gold Stitched / Pierced Ring Detail (Matching Reference) */}
        <circle
          cx="60"
          cy="60"
          r="43.5"
          fill="none"
          stroke="#D8C4AC"
          strokeWidth="0.85"
          strokeDasharray="2.5 2"
          strokeOpacity="0.75"
        />

        {/* 6. Centered Monogram Typography with Botanical Sprig */}
        <g filter="url(#monogramShadow)">
          {initials === 'AA' ? (
            /* Interlocking / Paired "AA" Typography */
            <g fill="url(#monogramGold)">
              {/* First 'A' */}
              <text
                x="44"
                y="74"
                fontFamily="'Cinzel', 'Playfair Display', 'Cormorant Garamond', serif"
                fontSize="42"
                fontWeight="600"
                textAnchor="middle"
                letterSpacing="-3"
              >
                A
              </text>

              {/* Second 'A' */}
              <text
                x="67"
                y="74"
                fontFamily="'Cinzel', 'Playfair Display', 'Cormorant Garamond', serif"
                fontSize="42"
                fontWeight="600"
                textAnchor="middle"
                letterSpacing="-3"
              >
                A
              </text>

              {/* Botanical Leaf Sprig Sprouting from the Crossbar */}
              <g stroke="url(#monogramGold)" fill="url(#monogramGold)">
                {/* Horizontal stem projecting to the right */}
                <path
                  d="M 68 62 Q 80 61, 95 62"
                  fill="none"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                
                {/* Three metallic gold leaves (Matching Reference Leaf Motif) */}
                {/* Upper Leaf */}
                <path
                  d="M 83 61 C 86 54, 93 55, 96 57 C 94 62, 87 63, 83 61 Z"
                  strokeWidth="0.6"
                />
                {/* Center / Lower Leaf */}
                <path
                  d="M 87 62 C 91 66, 98 65, 100 62 C 97 59, 90 59, 87 62 Z"
                  strokeWidth="0.6"
                />
                {/* Far Right Tip Leaf */}
                <path
                  d="M 92 62 C 96 66, 103 66, 106 63 C 103 59, 95 59, 92 62 Z"
                  strokeWidth="0.6"
                />
              </g>
            </g>
          ) : (
            /* "KN" Monogram (Matching Reference Image) */
            <g fill="url(#monogramGold)">
              {/* Letter 'K' */}
              <text
                x="41"
                y="74"
                fontFamily="'Cinzel', 'Playfair Display', 'Cormorant Garamond', serif"
                fontSize="44"
                fontWeight="600"
                textAnchor="middle"
                letterSpacing="-2"
              >
                K
              </text>

              {/* Letter 'N' */}
              <text
                x="69"
                y="74"
                fontFamily="'Cinzel', 'Playfair Display', 'Cormorant Garamond', serif"
                fontSize="44"
                fontWeight="600"
                textAnchor="middle"
                letterSpacing="-2"
              >
                N
              </text>

              {/* Botanical Leaf Sprig Sprouting from Crossbar of N */}
              <g stroke="url(#monogramGold)" fill="url(#monogramGold)">
                <path
                  d="M 66 61 Q 78 61, 93 61"
                  fill="none"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M 81 60 C 84 53, 91 54, 94 56 C 92 61, 85 62, 81 60 Z"
                  strokeWidth="0.6"
                />
                <path
                  d="M 85 61 C 89 65, 96 64, 98 61 C 95 58, 88 58, 85 61 Z"
                  strokeWidth="0.6"
                />
                <path
                  d="M 90 61 C 94 65, 101 65, 104 62 C 101 58, 93 58, 90 61 Z"
                  strokeWidth="0.6"
                />
              </g>
            </g>
          )}
        </g>
      </svg>
    </div>
  )
}
