import React from 'react';
import Link from 'next/link';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="border-t border-[#c8921a]/20 bg-[#1a130e] text-[#efe5d5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="inline-flex rounded-2xl bg-[#fbf7f0] px-3.5 py-2 shadow-sm">
              <BrandLogo />
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#cbbca7]">
              Preserving and celebrating South India’s Sacred Four through story-driven
              immersion, acoustic script mastery, and committed daily focus pacts.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 font-indic text-sm">
              <span className="rounded-full border border-[#c8921a]/30 bg-white/5 px-3 py-1 text-[#f0cc6c]">
                తెలుగు
              </span>
              <span className="rounded-full border border-[#c8921a]/30 bg-white/5 px-3 py-1 text-[#f0cc6c]">
                தமிழ்
              </span>
              <span className="rounded-full border border-[#c8921a]/30 bg-white/5 px-3 py-1 text-[#f0cc6c]">
                മലയാളം
              </span>
              <span className="rounded-full border border-[#c8921a]/30 bg-white/5 px-3 py-1 text-[#f0cc6c]">
                ಕನ್ನಡ
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f0cc6c]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d8cbb8]">
              <li>
                <Link href="/languages" className="hover:text-white transition-colors">
                  Language Showcase
                </Link>
              </li>
              <li>
                <Link href="/pledge" className="hover:text-white transition-colors">
                  Sacred Scroll Demo
                </Link>
              </li>
              <li>
                <Link href="/#stories" className="hover:text-white transition-colors">
                  Ravi’s Journey
                </Link>
              </li>
              <li>
                <Link href="/download" className="hover:text-white transition-colors">
                  Download Android APK
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f0cc6c]">
              Account &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d8cbb8]">
              <li>
                <Link href="/verify" className="hover:text-white transition-colors">
                  Verify Email
                </Link>
              </li>
              <li>
                <Link href="/reset-password" className="hover:text-white transition-colors">
                  Reset Password
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#a8957f] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BhashaBridge. Crafted for Dravidian cultural preservation.</p>
          <p>v1.0.0 Stable • Android &amp; Web Gateway</p>
        </div>
      </div>
    </footer>
  );
}
