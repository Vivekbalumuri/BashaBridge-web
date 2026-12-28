'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ScrollText, Feather, ShieldCheck, ArrowRight, RotateCcw } from 'lucide-react';
import WaxSeal from './WaxSeal';

const STEPS = [
  'Heritage Root',
  'Daily Cadence',
  'Family Goal',
  'Audio Style',
  'Script Comfort',
  'Focus Pact',
  'Commitment Oath',
  'Wax Seal Ceremony',
];

export default function SacredPledgePreview() {
  const [sealed, setSealed] = useState(true);
  const [stampKey, setStampKey] = useState(0);

  const handleStamp = () => {
    setSealed(false);
    setTimeout(() => {
      setStampKey((k) => k + 1);
      setSealed(true);
    }, 80);
  };

  return (
    <section className="py-20 sm:py-24 bg-[#f5ecdc]/65 border-b border-[#c8921a]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Description */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fef3c7] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#92400e]">
              <ScrollText className="h-3.5 w-3.5" />
              Flagship Onboarding Ritual
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#1f1712] sm:text-4xl lg:text-5xl">
              The Sacred Pledge Commitment
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5c4939]">
              Instead of another forgettable checklist, BhashaBridge welcomes every learner
              with an <strong>8-step reflective survey</strong> culminating in a signed digital
              parchment scroll and gold wax seal ceremony — proven to meaningfully lift
              Day-30 retention and daily study consistency.
            </p>

            {/* 8-Step pill grid */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {STEPS.map((step, i) => (
                <div
                  key={step}
                  className="rounded-xl border border-[#c8921a]/20 bg-white/70 px-3 py-2.5 text-center shadow-sm"
                >
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#b45309]">
                    Step {i + 1}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-[#1f1712]">
                    {step}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/pledge"
                className="inline-flex items-center gap-2 rounded-full bg-[#1f1712] px-6 py-3 text-sm font-semibold text-[#fbf7f0] shadow-md transition-all hover:bg-[#3d2c20] hover:-translate-y-0.5"
              >
                <Feather className="h-4 w-4 text-[#f0cc6c]" />
                Sign the Live Scroll Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0f6b63]">
                <ShieldCheck className="h-4 w-4" />
                Day-30 Habit Reinforcement
              </div>
            </div>
          </div>

          {/* Right Interactive Wax Seal Ceremony Preview */}
          <div className="lg:col-span-6">
            <div className="parchment-surface relative mx-auto max-w-lg rounded-[30px] border-2 border-[#c8921a]/35 p-7 sm:p-9 shadow-xl shadow-[#3d2c20]/10">
              {/* Ornamental inner frame */}
              <div className="pointer-events-none absolute inset-3 rounded-[22px] border border-[#c8921a]/25" />

              <div className="relative text-center">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#92400e]">
                  Scroll of Linguistic Devotion
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#1f1712] sm:text-3xl">
                  Pledge to the Sacred Four
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5c4939]">
                  “I commit to honoring my heritage with steady daily practice, curiosity,
                  and respect for the timeless voices of South India.”
                </p>

                {/* Simulated calligraphic signature line */}
                <div className="mt-7 flex items-center justify-center">
                  <svg
                    viewBox="0 0 260 56"
                    className="h-14 w-56 text-[#2b1e16]"
                    fill="none"
                    aria-label="Sample learner signature"
                  >
                    <motion.path
                      d="M14 40 C 32 10, 48 12, 46 38 C 44 48, 66 18, 78 34 C 86 44, 102 12, 110 36 C 118 46, 134 26, 146 34 C 158 42, 174 16, 190 30 C 204 42, 224 26, 246 28"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: 'easeOut' }}
                    />
                  </svg>
                </div>
                <div className="mx-auto h-px w-60 bg-[#8b6f56]/50" />
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-[#7c6550]">
                  Learner Digital Signature
                </p>

                {/* Wax Seal Ceremony Trigger */}
                <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-between">
                  <div className="text-left">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#92400e]">
                      Wax Seal Ceremony
                    </span>
                    <span className="mt-0.5 block text-xs text-[#6e5a49]">
                      Tap the button to replay the stamp
                    </span>
                    <button
                      type="button"
                      onClick={handleStamp}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#c8921a]/40 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#9a460b] shadow-sm transition hover:bg-[#fef3c7]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Stamp Seal Again
                    </button>
                  </div>

                  <div className="flex h-28 w-28 items-center justify-center">
                    {sealed && (
                      <WaxSeal key={stampKey} size="lg" sealed={true} label="PLEDGED" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
