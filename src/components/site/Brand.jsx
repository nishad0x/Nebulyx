import React from 'react';

function NebulyxMark({ size = 28, title, className = '' }) {
  return (
    <img
      src="/nebulyx-logo-transparent.png"
      alt={title || "Nebulyx"}
      width={size}
      height={Math.round(size * (599 / 429))}
      className={`nbx-mark inline-block object-contain shrink-0 transition-all duration-300 ease-out hover:scale-105 hover:drop-shadow-[0_0_12px_rgba(75,136,240,0.55)] ${className}`}
      style={{ width: size, height: 'auto', maxHeight: Math.round(size * 1.35) }}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    />
  );
}

export function NebulyxLogo({ size = 28, className = '', showTagline = true }) {
  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <NebulyxMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="font-display font-medium tracking-[0.11em] text-[15px] sm:text-[16px] text-[#111318] dark:text-white leading-none">
          NEBULYX
        </span>
        {showTagline && (
          <span className="mt-0.5 sm:mt-1 font-sans text-[8.5px] sm:text-[10.5px] font-normal tracking-[0.01em] leading-[1.15] sm:leading-none text-[#111318]/55 dark:text-white/55 max-w-[116px] sm:max-w-none sm:whitespace-nowrap">
            Technology, Thoughtfully Engineered.
          </span>
        )}
      </span>
    </span>
  );
}
