import React from 'react';
import Link from 'next/link';
import LegalScrollLayout from '@/components/LegalScrollLayout';

export const metadata = {
  title: 'Terms of Service — BhashaBridge',
};

export default function TermsPage() {
  return (
    <LegalScrollLayout
      badge="Legal Scroll • Terms"
      title="Terms of Service"
      lastUpdated="December 28, 2026"
      effectiveRef="DOC-BB-TOS-v1.0"
    >
      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          1. Acceptance of These Terms
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          Welcome to BhashaBridge. By accessing our website, downloading the Android APK
          release, verifying your email address, or using our mobile learning tools, you
          agree to be bound by these Terms of Service and our{' '}
          <Link href="/privacy" className="font-semibold text-[#b45309] underline">
            Privacy Policy
          </Link>
          . If you do not agree, please discontinue use of the platform.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          2. Accounts &amp; Email Verification
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          You are responsible for maintaining the confidentiality of your login credentials
          and for all activity occurring under your account. Email verification links sent
          through our Supabase authentication gateway are single-use and time-limited for
          your protection.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          3. The Sacred Pledge &amp; Staked Economy (Diamonds)
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          The Sacred Pledge signature scroll is a personal motivational commitment ritual
          and does not constitute a legally binding financial contract. Diamonds, XP,
          badges, and 7-day Focus Pact multipliers are virtual, non-monetary learning
          tokens with no cash value and cannot be exchanged, sold, or redeemed for legal
          tender.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          4. Cultural Content &amp; Intellectual Property
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          All original illustrations, story chapters (including <em>Ravi’s Journey</em>),
          interface designs, wax seal animations, and lesson compilations are the
          intellectual property of BhashaBridge or its licensors. Classical literary
          excerpts are cited in the spirit of cultural preservation and education.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          5. Android APK Distribution
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          When installing BhashaBridge via our official Android APK release hub, ensure
          you download exclusively from verified BhashaBridge domains. We are not
          responsible for modified third-party packages distributed outside our official
          channels.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          6. Limitation of Liability &amp; Updates
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          BhashaBridge is provided “as is” without warranties of any kind. We may refine
          lessons, language audio tools, or these Terms as our Sacred Four curriculum
          grows. Material updates will be reflected in the “Last Updated” scroll header
          above.
        </p>
      </section>
    </LegalScrollLayout>
  );
}
