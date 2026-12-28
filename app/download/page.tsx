'use client';

import React from 'react';
import Link from 'next/link';
import {
  Download,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  FolderDown,
  Settings2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

const INSTALL_STEPS = [
  {
    icon: FolderDown,
    title: 'Download the APK File',
    detail:
      'Tap the Saffron button above to save bhashabridge-v1.0.0.apk directly to your Android device Downloads folder.',
  },
  {
    icon: Settings2,
    title: 'Allow Unknown Apps',
    detail:
      'Open your device Settings → Security (or Install Unknown Apps) and allow your browser or Files app to install the APK.',
  },
  {
    icon: Smartphone,
    title: 'Install & Launch',
    detail:
      'Tap the downloaded APK notification, confirm Install, and open BhashaBridge from your home screen.',
  },
  {
    icon: Sparkles,
    title: 'Verify & Take the Pledge',
    detail:
      'Sign in or create your account, confirm your email via our Verification Gateway, and stamp your Sacred Pledge scroll.',
  },
];

export default function DownloadPage() {
  return (
    <div className="hero-glow min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Hero Card */}
        <div className="glass-panel rounded-[34px] p-8 sm:p-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0f6b63]/25 bg-[#f0fdfa] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0f6b63]">
            <ShieldCheck className="h-4 w-4" />
            v1.0.0 Stable • Signed Android Build
          </span>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#1f1712] sm:text-5xl lg:text-6xl">
            Download BhashaBridge
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5c4939] sm:text-lg">
            Carry Telugu, Tamil, Malayalam, and Kannada story chapters, audio drills,
            and your 7-day Focus Pact wherever you go.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/downloads/bhashabridge-v1.0.0.apk"
              download="bhashabridge-v1.0.0.apk"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#d96b14] to-[#c2540a] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#d96b14]/30 transition-all hover:brightness-105 hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Download Android APK (v1.0.0)
            </a>

            {/* Google Play Store Badge */}
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-[#1f1712] px-6 py-3 text-left text-white shadow-md transition hover:bg-[#3d2c20]"
            >
              <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 2.5L13.5 12L3 21.5V2.5Z" fill="#34D399" />
                <path d="M13.5 12L17.5 8L4.5 2L13.5 12Z" fill="#60A5FA" />
                <path d="M13.5 12L4.5 22L17.5 16L13.5 12Z" fill="#F87171" />
                <path d="M17.5 8L21.5 10.5C22.4 11.1 22.4 12.9 21.5 13.5L17.5 16L13.5 12L17.5 8Z" fill="#FBBF24" />
              </svg>
              <span className="leading-tight">
                <span className="block text-[10px] uppercase tracking-wider text-[#d9cbb8]">
                  Google Play Status
                </span>
                <span className="block text-sm font-bold text-white">
                  v1.0.0 Stable
                </span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-[#f0cc6c]" />
            </a>
          </div>

          {/* Build metadata strip */}
          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
            {[
              { label: 'Version', value: 'v1.0.0 Stable' },
              { label: 'Platform', value: 'Android 8.0+' },
              { label: 'Package', value: 'com.bhashabridge.app' },
              { label: 'Deep Link', value: 'bhashabridge://' },
            ].map((meta) => (
              <div
                key={meta.label}
                className="rounded-2xl border border-[#c8921a]/20 bg-[#fbf7f0]/90 px-4 py-3"
              >
                <span className="block text-[10px] font-bold uppercase tracking-widest text-[#7c6550]">
                  {meta.label}
                </span>
                <span className="mt-1 block font-semibold text-[#1f1712] font-mono">
                  {meta.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sideloading Installation Guide */}
        <section className="mt-14">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-[#1f1712] sm:text-4xl">
              Android APK Sideloading Guide
            </h2>
            <p className="mt-2 text-sm text-[#5c4939]">
              Follow these four quick steps to install the latest release safely on any Android phone.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {INSTALL_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="glass-panel flex gap-4 rounded-2xl p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff7ed] border border-[#fdba74] text-[#c2410c]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                      Step 0{i + 1}
                    </span>
                    <h3 className="mt-0.5 text-base font-bold text-[#1f1712]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5c4939]">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Note */}
        <div className="mt-10 rounded-2xl border border-[#c8921a]/25 bg-[#f5ecdc]/80 p-5 text-sm text-[#3d2c20] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0f6b63]" />
            <p>
              <strong>Already have BhashaBridge installed?</strong> Confirm your account
              email through the{' '}
              <Link href="/verify" className="font-semibold text-[#b45309] underline">
                Verification Gateway
              </Link>{' '}
              to unlock your deep-link login immediately.
            </p>
          </div>
          <Link
            href="/terms"
            className="shrink-0 text-xs font-semibold text-[#6e5a49] hover:text-[#1f1712] underline"
          >
            Release Terms
          </Link>
        </div>
      </div>
    </div>
  );
}
