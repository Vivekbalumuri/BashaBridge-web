'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { href: '/languages', label: 'Languages' },
  { href: '/pledge', label: 'Sacred Pledge' },
  { href: '/#stories', label: 'Stories' },
  { href: '/download', label: 'Download' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#fbf7f0]/88 backdrop-blur-xl border-b border-[#c8921a]/20 shadow-sm'
          : 'bg-[#fbf7f0]/65 backdrop-blur-md border-b border-[#c8921a]/10'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b14] rounded-lg">
          <BrandLogo />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href !== '/#stories' && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#f4ead8] text-[#b45309]'
                    : 'text-[#3d2c20] hover:bg-[#f4ead8]/70 hover:text-[#b45309]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/verify"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1f1712] px-5 py-2.5 text-sm font-semibold text-[#fbf7f0] shadow-md shadow-[#1f1712]/15 transition-all hover:bg-[#3d2c20] hover:-translate-y-0.5"
          >
            Open Web App
            <ArrowUpRight className="h-4 w-4 text-[#f0cc6c]" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#c8921a]/25 bg-white/70 text-[#1f1712]"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-[#c8921a]/15 bg-[#fbf7f0]/95 backdrop-blur-xl px-4 pb-5 pt-3">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#1f1712] hover:bg-[#f4ead8]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/verify"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#d96b14] px-5 py-3 text-sm font-semibold text-white shadow-md"
            >
              Open Web App
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
