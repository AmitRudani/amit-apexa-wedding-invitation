import React from 'react'

export const MughalArchOutline = ({ className = 'w-full h-auto text-[#D8C4AC]' }) => {
  return (
    <svg
      viewBox="0 0 500 160"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="goldArchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D8C4AC" stopOpacity="0.4" />
          <stop offset="25%" stopColor="#EEE4DA" />
          <stop offset="50%" stopColor="#C8A49F" />
          <stop offset="75%" stopColor="#EEE4DA" />
          <stop offset="100%" stopColor="#D8C4AC" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      {/* Outer Traditional Rajasthani Scalloped Arch */}
      <path
        d="M 15 160 
           L 15 80
           C 25 78, 40 70, 48 55
           C 56 40, 72 38, 88 42
           C 104 46, 122 36, 134 26
           C 148 15, 172 18, 188 18
           C 204 18, 220 12, 235 6
           C 245 2, 248 1, 250 0
           C 252 1, 255 2, 265 6
           C 280 12, 296 18, 312 18
           C 328 18, 352 15, 366 26
           C 378 36, 396 46, 412 42
           C 428 38, 444 40, 452 55
           C 460 70, 475 78, 485 80
           L 485 160"
        stroke="url(#goldArchGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner Fine Gold Parallel Echo */}
      <path
        d="M 22 160 
           L 22 84
           C 31 82, 44 75, 52 61
           C 59 47, 74 45, 89 49
           C 104 53, 121 44, 132 34
           C 146 23, 169 26, 185 26
           C 201 26, 217 20, 232 14
           C 242 10, 246 9, 250 8
           C 254 9, 258 10, 268 14
           C 283 20, 299 26, 315 26
           C 331 26, 354 23, 368 34
           C 379 44, 396 53, 411 49
           C 426 45, 441 47, 448 61
           C 456 75, 469 82, 478 84
           L 478 160"
        stroke="#D8C4AC"
        strokeWidth="1"
        strokeOpacity="0.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
