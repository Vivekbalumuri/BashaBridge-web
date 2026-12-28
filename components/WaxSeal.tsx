'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WaxSealProps {
  size?: 'sm' | 'md' | 'lg';
  sealed?: boolean;
  label?: string;
  className?: string;
}

export default function WaxSeal({
  size = 'md',
  sealed = true,
  label = 'SEALED',
  className = '',
}: WaxSealProps) {
  const dims =
    size === 'sm'
      ? 'h-16 w-16 text-[8px]'
      : size === 'lg'
        ? 'h-28 w-28 text-[11px]'
        : 'h-22 w-22 text-[10px]';

  return (
    <motion.div
      initial={sealed ? { scale: 1.55, opacity: 0, rotate: -18 } : false}
      animate={sealed ? { scale: 1, opacity: 1, rotate: -6 } : { scale: 0.92, opacity: 0.65, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className={`relative inline-flex items-center justify-center rounded-full ${dims} ${className}`}
      aria-label="Sacred Gold Wax Seal"
    >
      {/* Outer scalloped wax edge */}
      <div
        className="absolute inset-0 rounded-full gold-shimmer wax-seal-shadow"
        style={{
          clipPath:
            'polygon(50% 0%, 60% 4%, 71% 2%, 78% 11%, 89% 13%, 91% 24%, 99% 33%, 95% 44%, 100% 55%, 94% 65%, 95% 77%, 85% 83%, 80% 93%, 68% 93%, 59% 100%, 49% 96%, 38% 100%, 30% 92%, 18% 91%, 14% 80%, 5% 73%, 6% 62%, 0% 51%, 6% 41%, 3% 29%, 13% 22%, 17% 11%, 28% 10%, 36% 2%, 46% 5%)',
        }}
      />
      {/* Inner recessed ring */}
      <div className="relative flex h-[74%] w-[74%] flex-col items-center justify-center rounded-full border-2 border-[#7b4f0b]/60 bg-gradient-to-br from-[#e7b944] via-[#c78c18] to-[#8f5d0a] text-[#fff8e6] shadow-inner">
        <span className="font-display text-base font-bold leading-none drop-shadow-sm">
          BB
        </span>
        <span className="mt-0.5 font-sans font-bold tracking-[0.2em] opacity-95">
          {label}
        </span>
      </div>
    </motion.div>
  );
}
