import React from 'react';

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#d96b14] via-[#c8921a] to-[#9f2a1d] shadow-md shadow-[#b45309]/25">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3 16.5C5.5 11 8.5 8.5 12 8.5C15.5 8.5 18.5 11 21 16.5"
            stroke="#FFF9EE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M6.5 16.5V13.5M12 16.5V8.5M17.5 16.5V13.5"
            stroke="#FDE68A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="5.5" r="1.8" fill="#FFF9EE" />
          <path
            d="M3 17.5H21"
            stroke="#FFF9EE"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[22px] font-bold tracking-tight text-[#1f1712]">
            Bhasha<span className="text-[#c86012]">Bridge</span>
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7c6550]">
            The Sacred Four
          </span>
        </span>
      )}
    </span>
  );
}
