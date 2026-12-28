'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Mail,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import WaxSeal from '@/components/WaxSeal';

type VerifyState = 'loading' | 'success' | 'error' | 'idle';

function VerifyContent() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<VerifyState>('loading');
  const [errorMessage, setErrorMessage] = useState(
    'Verification Link Expired or Already Used'
  );
  const [countdown, setCountdown] = useState(2.5);
  const [email, setEmail] = useState('');
  const [resendState, setResendState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [resendFeedback, setResendFeedback] = useState('');

  useEffect(() => {
    let active = true;
    let redirectTimer: ReturnType<typeof setTimeout> | null = null;
    let tickTimer: ReturnType<typeof setInterval> | null = null;

    async function verifyFromUrl() {
      const hashStr =
        typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '';
      const hashParams = new URLSearchParams(hashStr);

      const tokenHash =
        searchParams.get('token_hash') || hashParams.get('token_hash') || '';
      const typeParam =
        searchParams.get('type') || hashParams.get('type') || 'signup';
      const errorDesc =
        searchParams.get('error_description') ||
        hashParams.get('error_description');

      if (errorDesc) {
        if (!active) return;
        setErrorMessage('Verification Link Expired or Already Used');
        setStatus('error');
        return;
      }

      if (!tokenHash) {
        // No token in query/hash: show the gateway idle/resend view clearly
        if (!active) return;
        setStatus('idle');
        return;
      }

      try {
        const otpType = typeParam === 'signup' ? 'signup' : 'signup';
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: otpType,
        });

        if (!active) return;

        if (error) {
          setErrorMessage('Verification Link Expired or Already Used');
          setStatus('error');
          return;
        }

        setStatus('success');

        confetti({
          particleCount: 120,
          spread: 85,
          origin: { y: 0.58 },
          colors: ['#d96b14', '#f0cc6c', '#9f2a1d', '#0f6b63'],
        });

        // Countdown & auto-launch deep link after 2.5 seconds
        const start = Date.now();
        tickTimer = setInterval(() => {
          const remaining = Math.max(0, 2.5 - (Date.now() - start) / 1000);
          setCountdown(Number(remaining.toFixed(1)));
        }, 100);

        redirectTimer = setTimeout(() => {
          window.location.href = 'bhashabridge://verify-account';
        }, 2500);
      } catch {
        if (!active) return;
        setErrorMessage('Verification Link Expired or Already Used');
        setStatus('error');
      }
    }

    verifyFromUrl();

    return () => {
      active = false;
      if (redirectTimer) clearTimeout(redirectTimer);
      if (tickTimer) clearInterval(tickTimer);
    };
  }, [searchParams]);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setResendState('sending');
    setResendFeedback('');

    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email.trim(),
      });
      if (error) {
        setResendState('failed');
        setResendFeedback(error.message || 'Could not resend confirmation email.');
      } else {
        setResendState('sent');
        setResendFeedback('A fresh confirmation link has been sent to your inbox.');
      }
    } catch {
      setResendState('failed');
      setResendFeedback('Unable to reach authentication service. Please try again.');
    }
  };

  return (
    <div className="hero-glow min-h-[calc(100vh-74px)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg">
        <div className="glass-panel rounded-[32px] p-8 sm:p-10 text-center">
          {/* LOADING */}
          {status === 'loading' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-8 flex flex-col items-center"
            >
              <div className="relative flex h-24 w-24 items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-[#c8921a]/20" />
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#c8921a] border-r-[#d96b14] animate-slow-spin" />
                <span className="font-display text-2xl font-bold text-[#9a460b]">
                  BB
                </span>
              </div>
              <h1 className="mt-6 font-display text-3xl font-bold text-[#1f1712]">
                Verifying Sacred Pledge...
              </h1>
              <p className="mt-2 text-sm text-[#6e5a49]">
                Please hold a moment while we confirm your verification token with Supabase.
              </p>
            </motion.div>
          )}

          {/* SUCCESS */}
          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-4 flex flex-col items-center"
            >
              <WaxSeal size="md" sealed={true} label="VERIFIED" />

              <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#f0fdfa] border border-[#5eead4] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0f6b63]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Account Confirmed
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold text-[#1f1712] sm:text-4xl">
                Email Verified Successfully! 🎉
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#5c4939]">
                Your BhashaBridge account is now active. Launching the mobile app in{' '}
                <strong className="text-[#b45309]">{countdown}s</strong>…
              </p>

              <a
                href="bhashabridge://verify-account"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d96b14] to-[#c2540a] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#d96b14]/30 transition hover:brightness-105"
              >
                Open BhashaBridge App
                <ExternalLink className="h-4 w-4" />
              </a>

              <p className="mt-4 text-xs text-[#7c6550]">
                App didn’t open automatically?{' '}
                <Link href="/download" className="font-semibold text-[#b45309] underline">
                  Download the APK
                </Link>
              </p>
            </motion.div>
          )}

          {/* ERROR */}
          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-2 flex flex-col items-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fef2f2] border border-[#fca5a5] text-[#9f2a1d]">
                <AlertTriangle className="h-8 w-8" />
              </div>

              <h1 className="mt-5 font-display text-3xl font-bold text-[#1f1712]">
                {errorMessage}
              </h1>
              <p className="mt-2 text-sm text-[#5c4939]">
                For security, confirmation links expire or can only be used once. Enter your
                email below to receive a fresh verification link.
              </p>

              <form onSubmit={handleResend} className="mt-6 w-full space-y-3 text-left">
                <label
                  htmlFor="resend-email"
                  className="block text-xs font-bold uppercase tracking-wider text-[#6e5a49]"
                >
                  Account Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b6f56]" />
                  <input
                    id="resend-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#c8921a]/30 bg-[#fbf7f0] py-3 pl-10 pr-4 text-sm text-[#1f1712] focus:border-[#d96b14] focus:outline-none focus:ring-2 focus:ring-[#d96b14]/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={resendState === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d96b14] to-[#c2540a] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105 disabled:opacity-60"
                >
                  <RefreshCw className={`h-4 w-4 ${resendState === 'sending' ? 'animate-spin' : ''}`} />
                  {resendState === 'sending' ? 'Sending...' : 'Resend Confirmation Email'}
                </button>
              </form>

              {resendFeedback && (
                <p
                  className={`mt-4 text-xs font-semibold ${
                    resendState === 'sent' ? 'text-[#0f6b63]' : 'text-[#9f2a1d]'
                  }`}
                >
                  {resendFeedback}
                </p>
              )}
            </motion.div>
          )}

          {/* IDLE (no token in URL) */}
          {status === 'idle' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-2 flex flex-col items-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fef3c7] border border-[#fcd34d] text-[#b45309]">
                <Mail className="h-8 w-8" />
              </div>
              <h1 className="mt-5 font-display text-3xl font-bold text-[#1f1712]">
                Email Verification Gateway
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#5c4939]">
                Open the confirmation link sent to your email address to automatically
                verify your BhashaBridge account and launch the app. Need a new link?
              </p>

              <form onSubmit={handleResend} className="mt-6 w-full space-y-3 text-left">
                <label
                  htmlFor="gateway-email"
                  className="block text-xs font-bold uppercase tracking-wider text-[#6e5a49]"
                >
                  Resend Confirmation Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b6f56]" />
                  <input
                    id="gateway-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#c8921a]/30 bg-[#fbf7f0] py-3 pl-10 pr-4 text-sm text-[#1f1712] focus:border-[#d96b14] focus:outline-none focus:ring-2 focus:ring-[#d96b14]/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={resendState === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d96b14] to-[#c2540a] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105 disabled:opacity-60"
                >
                  <RefreshCw className={`h-4 w-4 ${resendState === 'sending' ? 'animate-spin' : ''}`} />
                  {resendState === 'sending' ? 'Sending...' : 'Send Confirmation Link'}
                </button>
              </form>

              {resendFeedback && (
                <p
                  className={`mt-4 text-xs font-semibold ${
                    resendState === 'sent' ? 'text-[#0f6b63]' : 'text-[#9f2a1d]'
                  }`}
                >
                  {resendFeedback}
                </p>
              )}

              <div className="mt-6 flex items-center justify-center gap-4 text-xs text-[#6e5a49]">
                <a
                  href="bhashabridge://login"
                  className="font-semibold text-[#b45309] hover:underline"
                >
                  Open App Login
                </a>
                <span>•</span>
                <Link href="/reset-password" className="hover:underline">
                  Reset Password
                </Link>
              </div>
            </motion.div>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6e5a49] hover:text-[#1f1712]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to BhashaBridge Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="hero-glow min-h-[calc(100vh-74px)] flex items-center justify-center px-4 py-16">
          <div className="glass-panel rounded-[32px] p-10 text-center">
            <div className="mx-auto h-16 w-16 rounded-full border-4 border-[#c8921a]/20 border-t-[#c8921a] animate-slow-spin" />
            <p className="mt-4 font-display text-2xl font-bold text-[#1f1712]">
              Verifying Sacred Pledge...
            </p>
          </div>
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
