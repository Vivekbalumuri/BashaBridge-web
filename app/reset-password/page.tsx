'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  Circle,
  ExternalLink,
  AlertTriangle,
  ArrowLeft,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const checks = useMemo(
    () => [
      { label: 'At least 8 characters', ok: password.length >= 8 },
      { label: 'Uppercase letter', ok: /[A-Z]/.test(password) },
      { label: 'Lowercase letter', ok: /[a-z]/.test(password) },
      { label: 'Number or symbol', ok: /[\d\W]/.test(password) },
    ],
    [password]
  );

  const strengthScore = checks.filter((c) => c.ok).length;
  const strengthLabel =
    strengthScore === 0
      ? 'Enter a password'
      : strengthScore <= 1
        ? 'Weak'
        : strengthScore === 2
          ? 'Fair'
          : strengthScore === 3
            ? 'Good'
            : 'Strong';
  const strengthColor =
    strengthScore <= 1
      ? '#9f2a1d'
      : strengthScore === 2
        ? '#d97706'
        : strengthScore === 3
          ? '#c8921a'
          : '#0f6b63';

  const passwordsMatch = password.length > 0 && password === confirmPassword;
  const canSubmit = strengthScore >= 3 && passwordsMatch && !submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setSubmitting(true);
    setError('');

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });

      if (updateError) {
        setError(
          updateError.message ||
            'Your recovery session may have expired. Please request a new reset link.'
        );
      } else {
        setSuccess(true);
      }
    } catch {
      setError('Unable to update your password right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="hero-glow min-h-[calc(100vh-74px)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg">
        <div className="glass-panel rounded-[32px] p-8 sm:p-10">
          {!success ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fef3c7] border border-[#fcd34d] text-[#b45309]">
                  <Lock className="h-7 w-7" />
                </div>
                <h1 className="mt-4 font-display text-3xl font-bold text-[#1f1712] sm:text-4xl">
                  Reset Your Password
                </h1>
                <p className="mt-2 text-sm text-[#5c4939]">
                  Create a strong new password to safeguard your BhashaBridge account and
                  streak progress.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                {/* New Password */}
                <div>
                  <label
                    htmlFor="new-password"
                    className="block text-xs font-bold uppercase tracking-wider text-[#6e5a49]"
                  >
                    New Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="new-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full rounded-xl border border-[#c8921a]/30 bg-[#fbf7f0] py-3 pl-4 pr-11 text-sm text-[#1f1712] focus:border-[#d96b14] focus:outline-none focus:ring-2 focus:ring-[#d96b14]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7c6550] hover:text-[#1f1712]"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Strength Meter */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#6e5a49]">Strength</span>
                      <span style={{ color: strengthColor }}>{strengthLabel}</span>
                    </div>
                    <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className="h-1.5 rounded-full transition-colors"
                          style={{
                            backgroundColor:
                              strengthScore >= level ? strengthColor : '#e5d8c5',
                          }}
                        />
                      ))}
                    </div>
                    <ul className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs">
                      {checks.map((c) => (
                        <li
                          key={c.label}
                          className={`flex items-center gap-1.5 ${
                            c.ok ? 'text-[#0f6b63] font-semibold' : 'text-[#8b6f56]'
                          }`}
                        >
                          {c.ok ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 shrink-0" />
                          )}
                          {c.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="confirm-password"
                    className="block text-xs font-bold uppercase tracking-wider text-[#6e5a49]"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="mt-1.5 w-full rounded-xl border border-[#c8921a]/30 bg-[#fbf7f0] px-4 py-3 text-sm text-[#1f1712] focus:border-[#d96b14] focus:outline-none focus:ring-2 focus:ring-[#d96b14]/20"
                  />
                  {confirmPassword.length > 0 && !passwordsMatch && (
                    <p className="mt-1.5 text-xs font-semibold text-[#9f2a1d]">
                      Passwords do not match yet.
                    </p>
                  )}
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#fca5a5] bg-[#fef2f2] p-3.5 text-xs font-medium text-[#9f2a1d]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d96b14] to-[#c2540a] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#d96b14]/25 transition hover:brightness-105 disabled:opacity-50 disabled:shadow-none"
                >
                  {submitting ? 'Updating Password...' : 'Update Password'}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-4 text-center flex flex-col items-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0fdfa] border border-[#5eead4] text-[#0f6b63]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h1 className="mt-5 font-display text-3xl font-bold text-[#1f1712]">
                Password Updated!
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#5c4939]">
                Your BhashaBridge password has been reset securely. Return to the app to
                continue your journey across the Sacred Four.
              </p>

              <a
                href="bhashabridge://login"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d96b14] to-[#c2540a] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#d96b14]/30 transition hover:brightness-105"
              >
                Launch BhashaBridge Login
                <ExternalLink className="h-4 w-4" />
              </a>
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
