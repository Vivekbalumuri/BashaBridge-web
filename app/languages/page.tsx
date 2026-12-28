'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Volume2, Square, Sparkles, BookOpenCheck, Globe2, ArrowRight } from 'lucide-react';
import { SACRED_FOUR, GreetingSample } from '@/lib/languages';
import { playPronunciation } from '@/lib/speech';

export default function LanguagesPage() {
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopRef.current?.();
    };
  }, []);

  const handlePlay = (key: string, sample: GreetingSample) => {
    if (playingKey === key) {
      stopRef.current?.();
      setPlayingKey(null);
      return;
    }
    stopRef.current?.();
    stopRef.current = playPronunciation(
      sample.native,
      sample.speechLang,
      () => setPlayingKey(key),
      () => setPlayingKey((curr) => (curr === key ? null : curr))
    );
  };

  return (
    <div className="bg-[#fbf7f0] min-h-screen">
      {/* Header Banner */}
      <section className="hero-glow border-b border-[#c8921a]/15 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c8921a]/30 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#9a460b]">
            <Globe2 className="h-3.5 w-3.5" />
            Language &amp; Script Showcase
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#1f1712] sm:text-5xl lg:text-6xl">
            The Sacred Four Dravidian Languages
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5c4939] sm:text-lg">
            Explore the heritage, calligraphy, and living pronunciation of Telugu, Tamil,
            Malayalam, and Kannada. Tap any greeting below to listen instantly.
          </p>

          {/* Quick Jump Tabs */}
          <div className="mt-9 flex flex-wrap justify-center gap-2.5">
            {SACRED_FOUR.map((lang) => (
              <a
                key={lang.id}
                href={`#${lang.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#c8921a]/25 bg-white/85 px-5 py-2.5 text-sm font-semibold text-[#1f1712] shadow-sm transition hover:border-[#d96b14] hover:bg-[#fff7ed]"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: lang.accentColor }}
                />
                {lang.name}
                <span className="font-indic text-sm text-[#7c6550]">
                  ({lang.nativeName})
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Breakdown Sections */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {SACRED_FOUR.map((lang, idx) => (
          <section
            key={lang.id}
            id={lang.id}
            className="scroll-mt-24 overflow-hidden rounded-[32px] border border-[#c8921a]/25 bg-white shadow-lg shadow-[#3d2c20]/6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Cultural Overview */}
              <div
                className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#c8921a]/15"
                style={{ backgroundColor: lang.accentBg }}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest bg-white/80"
                        style={{ color: lang.accentColor }}
                      >
                        0{idx + 1} • {lang.classicalStatus}
                      </span>
                      <h2 className="mt-4 font-display text-4xl font-bold text-[#1f1712]">
                        {lang.name}
                      </h2>
                      <p
                        className="font-indic text-2xl font-bold mt-1"
                        style={{ color: lang.accentColor }}
                      >
                        {lang.nativeName}
                      </p>
                    </div>
                    <div
                      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border bg-white/80 font-indic text-5xl font-bold shadow-sm"
                      style={{
                        borderColor: lang.accentBorder,
                        color: lang.accentColor,
                      }}
                      aria-hidden="true"
                    >
                      {lang.sampleCharacter}
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-[#3d2c20]">
                    {lang.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5c4939]">
                    {lang.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-white/75 p-3 border border-[#c8921a]/15">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7c6550]">
                        Script Family
                      </span>
                      <span className="mt-0.5 block font-semibold text-[#1f1712]">
                        {lang.scriptFamily}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/75 p-3 border border-[#c8921a]/15">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7c6550]">
                        Global Reach
                      </span>
                      <span className="mt-0.5 block font-semibold text-[#1f1712]">
                        {lang.speakers}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2 text-xs text-[#3d2c20]">
                    {lang.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Sparkles
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: lang.accentColor }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Literary Gem */}
                <div className="mt-8 rounded-2xl border border-[#c8921a]/25 bg-white/85 p-4">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7c6550]">
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    {lang.literaryGem.title}
                  </span>
                  <p className="mt-2 font-indic text-base font-bold text-[#1f1712]">
                    “{lang.literaryGem.quoteNative}”
                  </p>
                  <p className="mt-0.5 text-xs italic text-[#7c6550]">
                    {lang.literaryGem.quoteTranslit}
                  </p>
                  <p className="mt-1.5 text-xs text-[#3d2c20]">
                    — {lang.literaryGem.translation}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#7c6550]">
                    {lang.literaryGem.author}
                  </p>
                </div>
              </div>

              {/* Right Audio Pronunciation Player */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#1f1712]">
                        Sample Greetings &amp; Pronunciation
                      </h3>
                      <p className="text-sm text-[#6e5a49]">
                        Click the speaker button to hear native-cadence speech synthesis
                        for {lang.name}.
                      </p>
                    </div>
                    <span className="rounded-full bg-[#f4ead8] px-3 py-1 text-xs font-semibold text-[#7c6550]">
                      Regions: {lang.regions.slice(0, 3).join(', ')}
                    </span>
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {lang.greetings.map((g, gIdx) => {
                      const key = `${lang.id}-${gIdx}`;
                      const isPlaying = playingKey === key;
                      return (
                        <div
                          key={key}
                          className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                            isPlaying
                              ? 'border-[#d96b14] bg-[#fff7ed] shadow-md'
                              : 'border-[#c8921a]/20 bg-[#fbf7f0]/75 hover:border-[#d96b14]/50'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7c6550] border border-[#c8921a]/15">
                                {g.context}
                              </span>
                              <button
                                type="button"
                                onClick={() => handlePlay(key, g)}
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${
                                  isPlaying
                                    ? 'bg-[#d96b14] text-white shadow-md scale-105'
                                    : 'bg-[#1f1712] text-[#f0cc6c] hover:bg-[#d96b14] hover:text-white'
                                }`}
                                aria-label={`Play ${g.transliteration} in ${lang.name}`}
                              >
                                {isPlaying ? (
                                  <Square className="h-3.5 w-3.5 fill-current" />
                                ) : (
                                  <Volume2 className="h-4 w-4" />
                                )}
                              </button>
                            </div>
                            <p className="mt-4 font-indic text-2xl font-bold text-[#1f1712]">
                              {g.native}
                            </p>
                            <p className="mt-1 text-sm font-medium italic text-[#b45309]">
                              {g.transliteration}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-[#c8921a]/15 pt-3">
                            <p className="text-xs font-semibold text-[#3d2c20]">
                              {g.meaning}
                            </p>
                            {isPlaying && (
                              <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
                                {[0, 1, 2, 3].map((b) => (
                                  <span
                                    key={b}
                                    className="w-[2.5px] h-full rounded-full bg-[#d96b14] animate-wave-bar"
                                    style={{ animationDelay: `${b * 0.12}s` }}
                                  />
                                ))}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#c8921a]/15 pt-6">
                  <p className="text-xs text-[#6e5a49] max-w-md">
                    {lang.originNote}
                  </p>
                  <Link
                    href="/pledge"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1f1712] px-5 py-2.5 text-xs font-semibold text-[#fbf7f0] transition hover:bg-[#3d2c20]"
                  >
                    Pledge to Learn {lang.name}
                    <ArrowRight className="h-3.5 w-3.5 text-[#f0cc6c]" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
