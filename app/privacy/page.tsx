import React from 'react';
import LegalScrollLayout from '@/components/LegalScrollLayout';

export const metadata = {
  title: 'Privacy Policy — BhashaBridge',
};

export default function PrivacyPage() {
  return (
    <LegalScrollLayout
      badge="Legal Scroll • Privacy"
      title="Privacy Policy"
      lastUpdated="December 28, 2026"
      effectiveRef="DOC-BB-PRV-v1.0"
    >
      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          1. Information We Collect
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          We collect only the information needed to deliver a reliable language-learning
          experience: your email address (for authentication, verification links, and
          password recovery), chosen Sacred Four language preferences, streak history,
          and Focus Pact progress within the app.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          2. Local Signature Pad Demo
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          Signatures drawn on our public web{' '}
          <strong className="text-[#1f1712]">Sacred Scroll Demo</strong> (`/pledge`) are
          rendered strictly inside your browser using the HTML5 Canvas API and are never
          uploaded to or stored on our servers.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          3. Supabase Authentication &amp; Security
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          Account verification (`verifyOtp`) and password recovery (`updateUser`) are
          processed securely over HTTPS through Supabase Auth. We never store plaintext
          passwords and enforce single-use token validation on verification redirects.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          4. Speech Synthesis &amp; Pronunciation
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          Greeting pronunciation previews on our Language Showcase use your browser’s
          built-in Web Speech synthesis engine where available. No microphone audio is
          recorded or transmitted from the web showcase.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#1f1712]">
          5. Your Data Rights
        </h2>
        <p className="mt-2 text-[#4c3a2b]">
          You may request export, correction, or complete deletion of your BhashaBridge
          account and associated learning records at any time by writing to{' '}
          <strong className="text-[#9a460b]">privacy@bhashabridge.app</strong>.
        </p>
      </section>
    </LegalScrollLayout>
  );
}
