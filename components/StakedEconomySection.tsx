'use client';

import React, { useState } from 'react';
import { Gem, Flame, Trophy, ShieldAlert, TrendingUp } from 'lucide-react';

export default function StakedEconomySection() {
  const [diamonds, setDiamonds] = useState(250);

  const multiplier =
    diamonds >= 400 ? 2.5 : diamonds >= 250 ? 2.0 : diamonds >= 100 ? 1.5 : 1.25;
  const tierName =
    diamonds >= 400
      ? 'Temple Patron'
      : diamonds >= 250
        ? 'Lotus Keeper'
        : diamonds >= 100
          ? 'Steady Pilgrim'
          : 'Spark Starter';

  const baseWeeklyXP = 700;
  const bonusXP = Math.round(diamonds * multiplier * 1.6);
  const totalXP = baseWeeklyXP + bonusXP;
  const diamondReturn = Math.round(diamonds * (multiplier === 2.5 ? 1.35 : multiplier === 2.0 ? 1.25 : 1.15));

  return (
    <section className="py-20 sm:py-24 border-b border-[#c8921a]/15 bg-[#fbf7f0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fff7ed] border border-[#fdba74] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#c2410c]">
            <Gem className="h-3.5 w-3.5" />
            Staked Economy
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#1f1712] sm:text-4xl lg:text-5xl">
            Stake Diamonds on 7-Day Focus Pacts
          </h2>
          <p className="mt-4 text-base text-[#5c4939]">
            Turn willpower into momentum. Commit diamonds to a 7-day learning streak,
            complete daily story chapters, and multiply both your XP and treasury.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Interactive Calculator Card */}
          <div className="lg:col-span-7 glass-panel rounded-[28px] p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7c6550]">
                  Choose Your 7-Day Stake
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-bold text-[#1f1712]">
                    {diamonds}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#c2410c]">
                    <Gem className="h-4 w-4" /> Diamonds
                  </span>
                </div>
              </div>

              <span className="rounded-full bg-[#1f1712] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#f0cc6c]">
                {tierName} • {multiplier}x
              </span>
            </div>

            <div className="mt-8">
              <input
                type="range"
                min={50}
                max={500}
                step={25}
                value={diamonds}
                onChange={(e) => setDiamonds(Number(e.target.value))}
                className="saffron-slider w-full"
                aria-label="Diamonds staked for 7-day focus pact"
              />
              <div className="mt-2.5 flex justify-between text-xs font-medium text-[#7c6550]">
                <span>50 ◆</span>
                <span>150 ◆</span>
                <span>250 ◆</span>
                <span>375 ◆</span>
                <span>500 ◆</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#c8921a]/20 bg-[#fbf7f0] p-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#6e5a49]">
                  <Flame className="h-3.5 w-3.5 text-[#d96b14]" />
                  Bonus XP
                </span>
                <p className="mt-2 font-display text-3xl font-bold text-[#c2410c]">
                  +{bonusXP.toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-[#7c6550]">On top of {baseWeeklyXP} base XP</p>
              </div>

              <div className="rounded-2xl border border-[#c8921a]/20 bg-[#fbf7f0] p-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#6e5a49]">
                  <Trophy className="h-3.5 w-3.5 text-[#c8921a]" />
                  Total 7-Day XP
                </span>
                <p className="mt-2 font-display text-3xl font-bold text-[#1f1712]">
                  {totalXP.toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-[#7c6550]">Leaderboard boost ready</p>
              </div>

              <div className="rounded-2xl border border-[#0f6b63]/25 bg-[#f0fdfa] p-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#0f6b63]">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Returned Stake
                </span>
                <p className="mt-2 font-display text-3xl font-bold text-[#0f6b63]">
                  {diamondReturn} ◆
                </p>
                <p className="mt-0.5 text-[11px] text-[#0f6b63]/80">
                  +{diamondReturn - diamonds} bonus diamonds
                </p>
              </div>
            </div>
          </div>

          {/* Right Pact Rules Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[28px] bg-[#1f1712] p-7 sm:p-9 text-[#f5ecdc] shadow-xl">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#f0cc6c]">
                How Focus Pacts Work
              </h3>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[#d9cbb8]">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d96b14]/25 text-xs font-bold text-[#f0cc6c]">
                    1
                  </span>
                  <span>
                    <strong className="text-white">Lock your commitment:</strong> Choose
                    50 to 500 earned diamonds before your 7-day cycle begins.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d96b14]/25 text-xs font-bold text-[#f0cc6c]">
                    2
                  </span>
                  <span>
                    <strong className="text-white">Show up daily:</strong> Complete at
                    least one story panel or pronunciation drill every day.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d96b14]/25 text-xs font-bold text-[#f0cc6c]">
                    3
                  </span>
                  <span>
                    <strong className="text-white">Claim the harvest:</strong> Finish all 7
                    days to unlock your multiplier XP, returned stake, and bonus gems.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-[#f0cc6c]/20 bg-white/5 p-4 text-xs leading-relaxed text-[#d9cbb8]">
              <div className="flex items-center gap-2 font-semibold text-[#f0cc6c]">
                <ShieldAlert className="h-4 w-4" />
                Zero Real-Money Gambling
              </div>
              <p className="mt-1">
                Diamonds are in-app learning tokens earned through lessons and streaks —
                designed solely to spark healthy accountability.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
