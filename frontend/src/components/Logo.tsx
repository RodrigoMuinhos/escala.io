import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textColorClass?: string;
}

export default function Logo({
  className = "",
  size = 36,
  showText = true,
  textColorClass = "text-slate-900",
}: LogoProps) {
  return (
    <div
      className={`flex items-center gap-2.5 group ${className}`}
      id="escala-logo"
    >
      <img
        src="/logo.png"
        alt="Logo Escala.io"
        width={size}
        height={size}
        className="shrink-0 rounded-full transition-transform duration-300 group-hover:scale-105"
        loading="eager"
        decoding="async"
      />

      {showText && (
        <span
          className={`text-xl font-display font-bold tracking-tight ${textColorClass}`}
        >
          Escala<span className="text-brand-light">.io</span>
        </span>
      )}
    </div>
  );
}
