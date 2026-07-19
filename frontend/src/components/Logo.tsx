import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textColorClass?: string;
}

export default function Logo({
  className = '',
  size = 36,
  showText = true,
  textColorClass = 'text-slate-900'
}: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 group ${className}`} id="escala-logo">
      {/* Logo Emblem styled as the uploaded image */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        {/* White Background Circle with Pine Green border */}
        <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#042E22" strokeWidth="4" />

        {/* 1. Upper Pine Green Loop (Sideways U pointing left) */}
        {/* Trace: starts at (31, 40), loops up to top, goes right, curves down on right, goes left and ends at (37, 40) */}
        <path
          d="M 31,40 C 31,30 40,25 52,25 L 63,25 C 73,25 76,30 76,38 C 76,46 72,48 64,48 L 40,48"
          stroke="#042E22"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* 2. Middle Coral Pink Capsule */}
        <path
          d="M 40,50 L 71,50"
          stroke="#F44B7E"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />

        {/* 3. Lower Pine Green Hook */}
        {/* Trace: starts at (31, 60), loops down, goes right and ends at (71, 66) */}
        <path
          d="M 31,60 C 31,68 38,72 49,72 L 71,72"
          stroke="#042E22"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />

        {/* 4. Pink Dot (i-dot of .io) */}
        <circle cx="25" cy="50" r="5" fill="#F44B7E" />

        {/* 5. Green Dot (o-dot of .io) */}
        <circle cx="25" cy="64" r="5" fill="#042E22" />
      </svg>

      {showText && (
        <span className={`text-xl font-display font-bold tracking-tight ${textColorClass}`}>
          Escala<span className="text-brand-light">.io</span>
        </span>
      )}
    </div>
  );
}
