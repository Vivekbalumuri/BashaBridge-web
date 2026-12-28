'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, MailCheck, Volume2, Square, Sparkles, ArrowRight } from 'lucide-react';
import { playPronunciation } from '@/lib/speech';

const PREVIEW_CARDS = [
  {
    lang: 'Telugu',
    nativeLang: 'తెలుగు',
    phrase: 'నమస్కారం, మీరు ఎలా ఉన్నారు?',
    translit: 'Namaskāram, mīru elā unnāru?',
    english: 'Hello, how are you?',
    note: 'Warm respectful greeting for elders',
    speechLang: 'te-IN',
    color: '#C2410C',
  },
  {
    lang: 'Tamil',
    nativeLang: 'தமிழ்',
    phrase: 'வணக்கம், உங்களை சந்தித்ததில் மகிழ்ச்சி',
    translit: 'Vaṇakkam, uṅgaḷai sandhithathil magizhchi',
    english: 'Hello, lovely to meet you',
    note: 'Classical Sangam-rooted warmth',
    speechLang: 'ta-IN',
    color: '#9A3412',
  },
  {
    lang: 'Malayalam',
    nativeLang: 'മലയാളം',
    phrase: 'നമസ്കാരം, സുഖമാണോ?',
    translit: 'Namaskāram, sukhamāṇō?',
    english: 'Hello, are you well?',
    note: 'Everyday Kerala hospitality',
    speechLang: 'ml-IN',
    color: '#0F766E',
  },
  {
    lang: 'Kannada',
    nativeLang: 'ಕನ್ನಡ',
    phrase: 'ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರಾ?',
    translit: 'Namaskāra, hēgiddīrā?',
    english: 'Hello, how are you?',
    note: 'Polite Deccan conversation starter',
    speechLang: 'kn-IN',
    color: '#B45309',
  },
];

const WAVE_HEIGHTS = [16, 28, 42, 24, 38, 48, 30, 44, 22, 34, 46, 26, 40, 20, 32, 18];

export default function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (isPlaying) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PREVIEW_CARDS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      stopRef.current?.();
    };
  }, []);

  const current = PREVIEW_CARDS[activeIdx];

  const handleToggleAudio = () => {
    if (isPlaying) {
      stopRef.current?.();
      setIsPlaying(false);
      return;
    }
    stopRef.current = playPronunciation(
      current.phrase,
      current.speechLang,
      () => setIsPlaying(true),
      () => setIsPlaying(false)
    );
  };

  return (
    <section className="hero-glow relative overflow-hidden border-b border-[#c8921a]/15">
      {/* Decorative subtle rings */}
      <div className="pointer-events-none absolute -top-32 right-[-120px] h-[520px] w-[520px] rounded-full border border-[#c8921a]/12" />
      <div className="pointer-events-none absolute -top-16 right-[-60px] h-[380px] w-[380px] rounded-full border border-[#d96b14]/10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#c8921a]/30 bg-white/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#9a460b] shadow-sm backdrop-blur"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#c8921a]" />
              Telugu • Tamil • Malayalam • Kannada
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#1f1712] sm:text-5xl lg:text-[64px]"
            >
              Bridge Heritage &amp; Culture Through{' '}
              <span className="bg-gradient-to-r from-[#c2410c] via-[#d96b14] to-[#b88212] bg-clip-text text-transparent">
                the Sacred Four.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#5c4939] sm:text-lg"
            >
              Learn Telugu, Tamil, Malayalam, and Kannada with story-driven chapters,
              staked focus pacts, and cultural immersion.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#d96b14] to-[#c2540a] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#d96b14]/30 transition-all hover:brightness-105 hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" />
                Download for Android (APK)
              </Link>
              <Link
                href="/verify"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c8921a]/35 bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#1f1712] shadow-sm backdrop-blur transition-all hover:bg-[#f4ead8]"
              >
                <MailCheck className="h-4 w-4 text-[#b45309]" />
                Verify Email / Sign In
              </Link>
            </motion.div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-medium text-[#6e5a49]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#0f6b63]" />
                v1.0.0 Stable Android Release
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#c8921a]" />
                Sacred Pledge Signature Ceremony
              </span>
              <Link
                href="/languages"
                className="inline-flex items-center gap-1 font-semibold text-[#b45309] hover:underline"
              >
                Explore all 4 scripts <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Floating Glass Preview Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="relative mx-auto max-w-md"
            >
              {/* Soft background glow */}
              <div className="absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-br from-[#d96b14]/20 via-[#c8921a]/15 to-[#0f6b63]/15 blur-2xl" />

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel rounded-[28px] p-6 sm:p-7"
              >
                {/* Header & Script Switcher */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7c6550]">
                    Live Script Bridge
                  </span>
                  <div className="flex items-center gap-1 rounded-full bg-[#f4ead8]/80 p-1">
                    {PREVIEW_CARDS.map((card, i) => (
                      <button
                        key={card.lang}
                        type="button"
                        onClick={() => {
                          stopRef.current?.();
                          setIsPlaying(false);
                          setActiveIdx(i);
                        }}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                          i === activeIdx
                            ? 'bg-[#1f1712] text-[#fbf7f0] shadow-sm'
                            : 'text-[#6e5a49] hover:text-[#1f1712]'
                        }`}
                      >
                        {card.lang.slice(0, 2)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animated Translation Body */}
                <div className="mt-6 min-h-[168px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.lang}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28 }}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: current.color }}
                        />
                        <span className="text-sm font-semibold text-[#3d2c20]">
                          {current.lang}
                        </span>
                        <span className="font-indic text-sm text-[#8b6f56]">
                          ({current.nativeLang})
                        </span>
                      </div>

                      <p className="mt-4 font-indic text-[26px] font-bold leading-snug text-[#1f1712] sm:text-[28px]">
                        {current.phrase}
                      </p>

                      <p className="mt-2 text-sm font-medium italic text-[#b45309]">
                        {current.translit}
                      </p>

                      <div className="mt-4 rounded-2xl border border-[#c8921a]/15 bg-[#fbf7f0]/90 px-4 py-3">
                        <p className="text-sm font-semibold text-[#1f1712]">
                          “{current.english}”
                        </p>
                        <p className="mt-0.5 text-xs text-[#7c6550]">{current.note}</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Live Speech Waveform Audio Preview */}
                <div className="mt-6 flex items-center gap-3.5 rounded-2xl border border-[#c8921a]/25 bg-[#1f1712] px-4 py-3.5 text-[#fbf7f0]">
                  <button
                    type="button"
                    onClick={handleToggleAudio}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d96b14] to-[#c8921a] text-white shadow-md transition-transform hover:scale-105"
                    aria-label={isPlaying ? 'Stop pronunciation' : `Play ${current.lang} pronunciation`}
                  >
                    {isPlaying ? (
                      <Square className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>

                  <div className="flex flex-1 items-center justify-between gap-[3px] h-10" aria-hidden="true">
                    {WAVE_HEIGHTS.map((h, idx) => (
                      <span
                        key={idx}
                        className={`w-[3px] rounded-full transition-colors ${
                          isPlaying
                            ? 'bg-[#f0cc6c] animate-wave-bar'
                            : 'bg-[#d4a359]/45'
                        }`}
                        style={{
                          height: `${h}px`,
                          animationDelay: `${idx * 0.08}s`,
                        }}
                      />
                    ))}
                  </div>

                  <span className="shrink-0 text-[11px] font-semibold tracking-wider text-[#f0cc6c]">
                    {isPlaying ? 'SPEAKING' : 'TAP'}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
