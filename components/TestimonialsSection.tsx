import React from 'react';
import { Quote, HeartHandshake } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'For the first time, I surprised my Ammamma in Hyderabad by reading her recipe card aloud in Telugu. Signing the Sacred Pledge made me treat my heritage like a promise instead of a chore.',
    name: 'Ananya Reddy',
    role: 'Heritage Learner • Austin, TX',
    lang: 'Telugu (తెలుగు)',
  },
  {
    quote:
      'Moving to Kochi for work felt overwhelming until Ravi’s Journey gave me real phrases for the market and café. The dual-language panels actually match how people speak warmly every day.',
    name: 'David Lindholm',
    role: 'Expat Product Designer • Kochi',
    lang: 'Malayalam (മലയാളം)',
  },
  {
    quote:
      'Our kids grow up in London, and the 7-day Focus Pact turned Tamil practice into a Sunday family ritual. They fight over who gets to keep the diamond streak alive longer.',
    name: 'Priya & Karthik S.',
    role: 'Parents Connecting Generations • London',
    lang: 'Tamil (தமிழ்)',
  },
  {
    quote:
      'Kannada script always looked like intricate jewelry to me. Seeing every greeting broken down with clean phonetics and audio waveforms finally helped me read street signs across Bengaluru.',
    name: 'Meera Kulkarni',
    role: 'Architectural Researcher • Bengaluru',
    lang: 'Kannada (ಕನ್ನಡ)',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#fbf7f0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fef3c7] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#92400e]">
            <HeartHandshake className="h-3.5 w-3.5" />
            Cultural Preservation Mission
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#1f1712] sm:text-4xl lg:text-5xl">
            Voices Across Generations &amp; Borders
          </h2>
          <p className="mt-4 text-base text-[#5c4939]">
            Every Dravidian language carries centuries of poetry, humor, and family memory.
            BhashaBridge exists so those voices stay spoken, read, and deeply loved.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="glass-panel flex flex-col justify-between rounded-[26px] p-7 transition-transform hover:-translate-y-1"
            >
              <div>
                <Quote className="h-7 w-7 text-[#c8921a]/60" />
                <p className="mt-4 text-base leading-relaxed text-[#2e2219]">
                  “{t.quote}”
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#c8921a]/15 pt-4">
                <div>
                  <p className="font-semibold text-[#1f1712]">{t.name}</p>
                  <p className="text-xs text-[#7c6550]">{t.role}</p>
                </div>
                <span className="font-indic rounded-full bg-[#f4ead8] px-3 py-1 text-xs font-semibold text-[#9a460b]">
                  {t.lang}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
