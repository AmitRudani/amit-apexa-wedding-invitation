import React from 'react'

export const OvalCameoSeal = ({
  width = 80,
  height = 110,
  initials = 'K N',
  className = '',
  onClick,
  interactive = true
}) => {
  return (
    <div
      onClick={onClick}
      style={{ width, height }}
      className={`relative inline-flex items-center justify-center cursor-${
        interactive ? 'pointer hover:scale-105 transition-transform duration-300' : 'default'
      } select-none ${className}`}
    >
      {/* Outer 3D Soft Shadow */}
      <div className="absolute inset-0 rounded-[50%] shadow-[0_8px_25px_rgba(0,0,0,0.35),0_2px_8px_rgba(64,55,45,0.25)]" />

      {/* SVG Oval Cameo Medallion */}
      <svg
        viewBox="0 0 80 110"
        className="w-full h-full relative z-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Subtle warm ivory bas-relief plaster/wax gradient */}
          <radialGradient id="cameoBgGrad" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#FAF5EE" />
            <stop offset="60%" stopColor="#EADCCB" />
            <stop offset="100%" stopColor="#D5C3AE" />
          </radialGradient>

          {/* Raised rim lighting gradient */}
          <linearGradient id="cameoRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#EADBCA" />
            <stop offset="70%" stopColor="#BFA890" />
            <stop offset="100%" stopColor="#7E6852" />
          </linearGradient>

          {/* Antique Gold Accents */}
          <linearGradient id="cameoGoldTint" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E6C8" />
            <stop offset="50%" stopColor="#C7A76A" />
            <stop offset="100%" stopColor="#9E7431" />
          </linearGradient>

          {/* 3D Bas-Relief Embossing Filter */}
          <filter id="basReliefEmboss" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.8" dy="1.4" stdDeviation="0.9" floodColor="#4A3B2C" floodOpacity="0.45" />
            <feDropShadow dx="-0.8" dy="-0.8" stdDeviation="0.6" floodColor="#FFFFFF" floodOpacity="0.8" />
          </filter>

          <filter id="cameoShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1" dy="2" stdDeviation="1.8" floodColor="#3A2C1E" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Outer Oval Sculpted Rim */}
        <ellipse
          cx="40"
          cy="55"
          rx="38"
          ry="52"
          fill="none"
          stroke="url(#cameoRimGrad)"
          strokeWidth="3.5"
          filter="url(#cameoShadow)"
        />

        {/* Second Inner Stepped Rim */}
        <ellipse
          cx="40"
          cy="55"
          rx="34.5"
          ry="48.5"
          fill="none"
          stroke="url(#cameoRimGrad)"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />

        {/* Cameo Interior Bed */}
        <ellipse
          cx="40"
          cy="55"
          rx="33"
          ry="47"
          fill="url(#cameoBgGrad)"
        />

        {/* Delicate Inner Beading Circle Echo */}
        <ellipse
          cx="40"
          cy="55"
          rx="30.5"
          ry="44.5"
          fill="none"
          stroke="#C8B59E"
          strokeWidth="0.75"
          strokeDasharray="2 2"
          strokeOpacity="0.6"
        />

        {/* 3D EMBOSSED BOTANICAL BRANCH WITH PEARL BERRIES (Matching the reference photo) */}
        <g filter="url(#basReliefEmboss)" stroke="#A08872" fill="#EADBCA">
          {/* Main botanical stem */}
          <path
            d="M 40 86 Q 39 65 41 32"
            fill="none"
            stroke="#957D67"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Left branches & leaf clusters */}
          <path
            d="M 40 74 Q 31 70 25 64"
            fill="none"
            stroke="#957D67"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 40 58 Q 28 54 23 44"
            fill="none"
            stroke="#957D67"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 40 44 Q 32 38 28 30"
            fill="none"
            stroke="#957D67"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Right branches & leaf clusters */}
          <path
            d="M 40 68 Q 49 65 55 58"
            fill="none"
            stroke="#957D67"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 40 52 Q 52 48 57 38"
            fill="none"
            stroke="#957D67"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 41 38 Q 48 32 51 24"
            fill="none"
            stroke="#957D67"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Embossed Leaves */}
          <path d="M 25 64 Q 21 60 26 57 Q 29 62 25 64 Z" fill="#E6D6C3" strokeWidth="0.6" />
          <path d="M 23 44 Q 18 40 23 37 Q 27 41 23 44 Z" fill="#E6D6C3" strokeWidth="0.6" />
          <path d="M 28 30 Q 25 25 30 23 Q 33 28 28 30 Z" fill="#E6D6C3" strokeWidth="0.6" />
          
          <path d="M 55 58 Q 60 55 56 51 Q 52 55 55 58 Z" fill="#E6D6C3" strokeWidth="0.6" />
          <path d="M 57 38 Q 62 35 58 31 Q 53 35 57 38 Z" fill="#E6D6C3" strokeWidth="0.6" />
          <path d="M 51 24 Q 55 20 52 17 Q 48 21 51 24 Z" fill="#E6D6C3" strokeWidth="0.6" />

          {/* Terminal top leaf */}
          <path d="M 41 32 Q 41 24 43 20 Q 45 24 41 32 Z" fill="#E6D6C3" strokeWidth="0.6" />

          {/* 3D Embossed Pearl Berries */}
          <circle cx="27" cy="62" r="2.2" fill="#FBF7F0" stroke="#9A836E" strokeWidth="0.7" />
          <circle cx="21" cy="58" r="1.8" fill="#FBF7F0" stroke="#9A836E" strokeWidth="0.7" />
          
          <circle cx="24" cy="42" r="2.3" fill="#FBF7F0" stroke="#9A836E" strokeWidth="0.7" />
          <circle cx="19" cy="38" r="1.7" fill="#FBF7F0" stroke="#9A836E" strokeWidth="0.7" />
          
          <circle cx="53" cy="56" r="2.2" fill="#FBF7F0" stroke="#9A836E" strokeWidth="0.7" />
          <circle cx="58" cy="52" r="1.8" fill="#FBF7F0" stroke="#9A836E" strokeWidth="0.7" />

          <circle cx="55" cy="36" r="2.3" fill="#FBF7F0" stroke="#9A836E" strokeWidth="0.7" />
          <circle cx="49" cy="22" r="2.0" fill="#FBF7F0" stroke="#9A836E" strokeWidth="0.7" />
          <circle cx="42" cy="18" r="2.1" fill="#FBF7F0" stroke="#9A836E" strokeWidth="0.7" />
        </g>

        {/* Subtle Elegant Monogram Initials "K N" overlaid at the bottom */}
        <g fill="url(#cameoGoldTint)" opacity="0.85">
          <text
            x="32"
            y="98"
            fontFamily="'Cormorant Garamond', 'Cinzel', serif"
            fontSize="11"
            fontWeight="600"
            textAnchor="middle"
            letterSpacing="0"
          >
            K
          </text>
          <text
            x="40"
            y="97"
            fontFamily="'Alex Brush', cursive"
            fontSize="8"
            textAnchor="middle"
          >
            &
          </text>
          <text
            x="48"
            y="98"
            fontFamily="'Cormorant Garamond', 'Cinzel', serif"
            fontSize="11"
            fontWeight="600"
            textAnchor="middle"
            letterSpacing="0"
          >
            N
          </text>
        </g>
      </svg>
    </div>
  )
}
