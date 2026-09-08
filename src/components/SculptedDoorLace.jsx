import React from 'react'

/**
 * High-definition vector 3D sculpted floral lace inspired by luxury embossed stationery.
 * Features multi-layered garden roses, pearl clusters, leaf fronds, and delicate lace tendrils.
 */
export const SculptedDoorLace = ({ side = 'left', className = '' }) => {
  const isRight = side === 'right'

  return (
    <svg
      viewBox="0 0 220 600"
      className={`w-full h-full pointer-events-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: isRight ? 'scaleX(-1)' : 'none' }}
      preserveAspectRatio="xMinYMid slice"
    >
      <defs>
        {/* Bas-Relief Soft 3D Shadow & Highlight Filter */}
        <filter id={`embossFilter-${side}`} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="1.2" dy="2" stdDeviation="1.5" floodColor="#423425" floodOpacity="0.28" />
          <feDropShadow dx="-0.8" dy="-0.8" stdDeviation="1" floodColor="#FFFFFF" floodOpacity="0.75" />
        </filter>

        {/* Ivory & Warm Sand Bas-Relief Petal Gradient */}
        <linearGradient id={`petalGrad-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#FAF5EE" />
          <stop offset="85%" stopColor="#EADBCA" />
          <stop offset="100%" stopColor="#D9C6AF" />
        </linearGradient>

        {/* Delicate Leaf Shading */}
        <linearGradient id={`leafGrad-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#F5ECE0" />
          <stop offset="100%" stopColor="#D2BFAB" />
        </linearGradient>

        {/* Pearl Shimmer Gradient */}
        <radialGradient id={`pearlGrad-${side}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F7F1E6" />
          <stop offset="85%" stopColor="#E2D1BE" />
          <stop offset="100%" stopColor="#A89480" />
        </radialGradient>
      </defs>

      {/* TOP FLORAL SPRAY & LACE VINES */}
      <g filter={`url(#embossFilter-${side})`}>
        {/* Trailing Tendrils and Lace Scallops */}
        <path
          d="M 5 20 Q 35 15, 60 45 T 45 110"
          stroke="#C8B59E"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          strokeOpacity="0.6"
        />
        <path
          d="M 12 60 Q 40 50, 75 75 T 95 140"
          stroke="#D5C3AE"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Petite Flower 1 (Top Left) */}
        <g transform="translate(45, 65)">
          <circle cx="0" cy="0" r="14" fill={`url(#petalGrad-${side})`} stroke="#C8B59E" strokeWidth="0.8" />
          <path d="M 0 -14 C 7 -14, 12 -7, 10 0 C 8 7, 0 10, 0 0 Z" fill="#F4ECE1" />
          <path d="M 14 0 C 14 7, 7 12, 0 10 C -7 8, -10 0, 0 0 Z" fill="#F4ECE1" />
          <path d="M 0 14 C -7 14, -12 7, -10 0 C -8 -7, 0 -10, 0 0 Z" fill="#F4ECE1" />
          <path d="M -14 0 C -14 -7, -7 -12, 0 -10 C 7 -8, 10 0, 0 0 Z" fill="#F4ECE1" />
          <circle cx="0" cy="0" r="3.5" fill={`url(#pearlGrad-${side})`} stroke="#B09C88" strokeWidth="0.5" />
        </g>

        {/* Delicate Leaves Top */}
        <path
          d="M 60 45 Q 80 35, 88 50 Q 75 60, 60 45 Z"
          fill={`url(#leafGrad-${side})`}
          stroke="#BFA892"
          strokeWidth="0.8"
        />
        <path
          d="M 30 90 Q 20 110, 35 120 Q 48 105, 30 90 Z"
          fill={`url(#leafGrad-${side})`}
          stroke="#BFA892"
          strokeWidth="0.8"
        />
        <path
          d="M 85 95 Q 110 90, 118 108 Q 100 118, 85 95 Z"
          fill={`url(#leafGrad-${side})`}
          stroke="#BFA892"
          strokeWidth="0.8"
        />

        {/* MASTER SCULPTED GARDEN ROSE (Upper-Mid Focal Flower) */}
        <g transform="translate(68, 170)">
          {/* Outer Layer Petals */}
          <path
            d="M -38 -15 C -45 -35, -15 -52, 10 -45 C 35 -38, 52 -15, 45 15 C 38 45, 10 55, -20 48 C -48 40, -52 10, -38 -15 Z"
            fill={`url(#petalGrad-${side})`}
            stroke="#C4AF98"
            strokeWidth="1.2"
          />
          {/* Mid Layer Scalloped Petals */}
          <path
            d="M -26 -10 C -32 -25, -10 -38, 8 -32 C 26 -26, 38 -10, 32 10 C 26 30, 8 38, -14 32 C -32 26, -35 5, -26 -10 Z"
            fill="#FAF5EE"
            stroke="#BFA892"
            strokeWidth="1"
          />
          {/* Inner Petals Whirl */}
          <path
            d="M -16 -6 C -20 -16, -6 -24, 5 -20 C 16 -16, 24 -6, 20 6 C 16 18, 5 24, -8 20 C -20 16, -22 4, -16 -6 Z"
            fill="#F2E6D5"
            stroke="#B59E88"
            strokeWidth="0.9"
          />
          <path
            d="M -8 -3 C -10 -8, -3 -12, 2 -10 C 8 -8, 12 -3, 10 3 C 8 9, 3 12, -4 10 Z"
            fill="#EADBCA"
            stroke="#A8927C"
            strokeWidth="0.8"
          />

          {/* Pearl Cluster at Center */}
          <circle cx="0" cy="0" r="3.2" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.6" />
          <circle cx="-3.5" cy="-2" r="2.2" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.5" />
          <circle cx="3.5" cy="-1.5" r="2.2" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.5" />
          <circle cx="0" cy="3.5" r="2.2" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.5" />
        </g>

        {/* Trailing Fern Fronds & Lace Foliage Extending Toward Center */}
        <g stroke="#B8A28C" strokeWidth="1" fill={`url(#leafGrad-${side})`}>
          {/* Cascading spray */}
          <path d="M 105 155 Q 135 145, 145 160 Q 128 172, 105 155 Z" />
          <path d="M 115 180 Q 150 175, 160 195 Q 140 205, 115 180 Z" />
          <path d="M 95 210 Q 130 220, 135 240 Q 115 242, 95 210 Z" />
          <path d="M 75 235 Q 105 260, 102 280 Q 82 272, 75 235 Z" />
          
          {/* Delicate fern leaflets */}
          <path d="M 125 168 Q 138 160, 144 167 Z" />
          <path d="M 135 185 Q 150 178, 154 186 Z" />
          <path d="M 120 225 Q 134 228, 132 236 Z" />
        </g>

        {/* SCATTERED 3D PEARL BEADS (Trailing gracefully along vine lines) */}
        <g>
          <circle cx="120" cy="140" r="2.8" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.6" />
          <circle cx="132" cy="150" r="2.2" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.5" />
          <circle cx="148" cy="172" r="2.5" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.5" />
          <circle cx="155" cy="205" r="2.0" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.5" />
          <circle cx="125" cy="250" r="2.6" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.5" />
          <circle cx="95" cy="290" r="2.2" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.5" />
          <circle cx="75" cy="320" r="1.8" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.4" />
        </g>

        {/* MID-DOOR BLOSSOM CLUSTER (Flanking the center cameo area) */}
        <g transform="translate(48, 350)">
          <circle cx="0" cy="0" r="18" fill={`url(#petalGrad-${side})`} stroke="#C4AF98" strokeWidth="0.9" />
          <path d="M 0 -18 C 10 -18, 16 -8, 12 0 C 8 8, 0 12, 0 0 Z" fill="#FAF5EE" />
          <path d="M 18 0 C 18 10, 8 16, 0 12 C -8 8, -12 0, 0 0 Z" fill="#FAF5EE" />
          <path d="M 0 18 C -10 18, -16 8, -12 0 C -8 -8, 0 -12, 0 0 Z" fill="#FAF5EE" />
          <path d="M -18 0 C -18 -10, -8 -16, 0 -12 C 8 -8, 12 0, 0 0 Z" fill="#FAF5EE" />
          
          <circle cx="0" cy="0" r="4.5" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.7" />
          <circle cx="-4" cy="-3" r="1.8" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.4" />
          <circle cx="4" cy="3" r="1.8" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.4" />
        </g>

        {/* BOTTOM FLOURISH ROSE & LEAF SPRAY */}
        <g transform="translate(62, 470)">
          <path
            d="M -32 -12 C -38 -28, -12 -44, 8 -38 C 28 -32, 44 -12, 38 12 C 32 36, 8 44, -16 38 C -38 32, -42 8, -32 -12 Z"
            fill={`url(#petalGrad-${side})`}
            stroke="#C4AF98"
            strokeWidth="1.1"
          />
          <path
            d="M -20 -8 C -24 -20, -8 -30, 6 -26 C 20 -22, 30 -8, 26 8 C 22 24, 6 30, -10 26 C -24 22, -26 4, -20 -8 Z"
            fill="#FAF5EE"
            stroke="#BFA892"
            strokeWidth="0.9"
          />
          <circle cx="0" cy="0" r="3.5" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.6" />

          {/* Leaves trailing to bottom corner */}
          <path
            d="M -25 35 Q -38 55, -28 65 Q -15 52, -25 35 Z"
            fill={`url(#leafGrad-${side})`}
            stroke="#BFA892"
            strokeWidth="0.8"
          />
          <path
            d="M 25 30 Q 45 45, 52 60 Q 32 65, 25 30 Z"
            fill={`url(#leafGrad-${side})`}
            stroke="#BFA892"
            strokeWidth="0.8"
          />
        </g>

        {/* Bottom Vine Tail */}
        <path
          d="M 35 520 Q 55 540, 48 570 T 20 595"
          stroke="#C8B59E"
          strokeWidth="1.2"
          strokeDasharray="2 2"
          strokeOpacity="0.7"
        />
        <circle cx="48" cy="565" r="2.2" fill={`url(#pearlGrad-${side})`} stroke="#9A836E" strokeWidth="0.5" />
      </g>
    </svg>
  )
}
