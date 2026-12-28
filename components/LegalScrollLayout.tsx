import React from 'react';
import Link from 'next/link';
import { ScrollText, ArrowLeft } from 'lucide-react';
import WaxSeal from './WaxSeal';

interface LegalScrollLayoutProps {
  badge: string;
  title: string;
  lastUpdated: string;
  effectiveRef: string;
  children: React.ReactNode;
}

export default function LegalScrollLayout({
  badge,
  title,
  lastUpdated,
  effectiveRef,
  children,
}: LegalScrollLayoutProps) {
  return (
    <div className="hero-glow min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6e5a49] hover:text-[#1f1712]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          <span className="text-xs font-mono text-[#8b6f56]">{effectiveRef}</span>
        </div>

        <article className="parchment-surface relative rounded-[32px] border-[3px] border-[#c8921a]/40 p-7 sm:p-12 shadow-2xl shadow-[#3d2c20]/12">
          <div className="pointer-events-none absolute inset-3 rounded-[22px] border border-[#c8921a]/25" />

          <div className="relative">
            <header className="border-b border-[#c8921a]/25 pb-8 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef3c7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#92400e]">
                <ScrollText className="h-3.5 w-3.5" />
                {badge}
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold text-[#1f1712] sm:text-5xl">
                {title}
              </h1>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#7c6550]">
                Last Updated: {lastUpdated}
              </p>
            </header>

            <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#3d2c20] sm:text-[15px]">
              {children}
            </div>

            <footer className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-[#c8921a]/25 pt-8 sm:flex-row">
              <div className="text-center sm:text-left">
                <p className="font-display text-xl font-bold text-[#1f1712]">
                  BhashaBridge Cultural Preservation Guild
                </p>
                <p className="text-xs text-[#6e5a49]">
                  Questions regarding these terms? Contact support@bhashabridge.app
                </p>
              </div>
              <WaxSeal size="sm" sealed={true} label="OFFICIAL" />
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
}
