/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "h-12 w-auto", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* High-fidelity Vector SVG Logo mimicking the visual identity */}
      <svg
        viewBox="0 0 512 400"
        className="h-full w-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Neon Rainbow Cyber Gradient for the main STCSS branding */}
          <linearGradient id="cyberGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EC4899" /> {/* Neon Pink */}
            <stop offset="35%" stopColor="#8B5CF6" /> {/* Purple */}
            <stop offset="70%" stopColor="#3B82F6" /> {/* Neon Blue */}
            <stop offset="100%" stopColor="#06B6D4" /> {/* Cyan */}
          </linearGradient>

          {/* Reverse gradient for circuit board traces */}
          <linearGradient id="circuitGradient" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          
          <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Laptop Lid/Screen Outer Frame Accent */}
        <path
          d="M 166 160 Q 166 142 184 142 L 328 142 Q 346 142 346 160"
          stroke="url(#cyberGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* 2. Main STCSS Typography curves */}
        <g filter="url(#glow)">
          {/* Stylized "S" */}
          <path
            d="M 152 224 C 146 221, 140 212, 140 196 C 140 176, 156 168, 178 168 L 194 168 C 210 168, 220 176, 220 188 C 220 196, 212 201, 196 204 L 172 208 C 150 211, 140 218, 140 232 C 140 248, 156 256, 180 256 L 210 256 C 220 256, 228 248, 228 238"
            stroke="url(#cyberGradient)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Stylized "T" */}
          <path
            d="M 234 168 L 262 168 L 290 168 M 262 168 L 262 254"
            stroke="url(#cyberGradient)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Stylized "C" */}
          <path
            d="M 346 172 C 344 168, 324 168, 314 168 C 298 168, 286 178, 286 198 C 286 226, 298 238, 316 238 C 330 238, 345 238, 346 234"
            stroke="url(#cyberGradient)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Stylized "S" */}
          <path
            d="M 348 224 C 342 221, 336 212, 336 196 C 336 176, 352 168, 374 168 L 390 168 C 406 168, 416 176, 416 188 C 416 196, 408 201, 392 204 L 368 208 C 346 211, 336 218, 336 232 C 336 248, 352 256, 376 256 L 406 256 C 416 256, 424 248, 424 238"
            stroke="url(#cyberGradient)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* 3. Laptop Base with trackpad shape */}
        <path
          d="M 186 264 L 326 264 L 366 288 L 146 288 Z"
          fill="url(#cyberGradient)"
          opacity="0.9"
        />
        <path
          d="M 238 288 A 12 12 0 0 1 274 288 Z"
          fill="#1F2937"
          className="dark:fill-slate-900 fill-slate-100"
        />

        {/* 4. Left Motherboard Trace Circuit Lines */}
        <g opacity="0.8">
          <path
            d="M 132 278 L 74 278"
            stroke="url(#circuitGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 120 284 L 62 284 L 44 294"
            stroke="url(#circuitGradient)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 112 290 L 80 290 L 64 300 L 24 300"
            stroke="url(#circuitGradient)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Left Circuit nodes */}
          <circle cx="74" cy="278" r="4.5" fill="#06B6D4" />
          <circle cx="44" cy="294" r="3.5" fill="#3B82F6" />
          <circle cx="24" cy="300" r="4.5" fill="#EC4899" />
        </g>

        {/* 5. Right Motherboard Trace Circuit Lines */}
        <g opacity="0.8">
          <path
            d="M 380 278 L 438 278"
            stroke="url(#cyberGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 392 284 L 450 284 L 468 294"
            stroke="url(#cyberGradient)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 400 290 L 432 290 L 448 300 L 488 300"
            stroke="url(#cyberGradient)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Right Circuit nodes */}
          <circle cx="438" cy="278" r="4.5" fill="#06B6D4" />
          <circle cx="468" cy="294" r="3.5" fill="#3B82F6" />
          <circle cx="488" cy="300" r="4.5" fill="#EC4899" />
        </g>

        {/* Typography for Business Name */}
        <text
          x="256"
          y="340"
          textAnchor="middle"
          fill="currentColor"
          className="font-display font-bold text-2xl dark:text-white text-slate-800"
          letterSpacing="4"
        >
          SOFTTECH COMPUTERS
        </text>
        <text
          x="256"
          y="370"
          textAnchor="middle"
          fill="currentColor"
          className="font-display font-medium text-lg dark:text-cyan-400 text-blue-600"
          letterSpacing="6"
        >
          &amp; SECURITY SOLUTIONS
        </text>
      </svg>

      {showText && (
        <div className="flex flex-col select-none">
          <span className="font-display text-lg font-extrabold leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
            SOFTTECH
          </span>
          <span className="font-mono text-[8px] tracking-[4px] leading-tight text-slate-500 dark:text-slate-400 font-bold">
            COMPUTERS &amp; SECURITY
          </span>
        </div>
      )}
    </div>
  );
}
