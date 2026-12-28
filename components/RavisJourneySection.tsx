'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen, MapPin } from 'lucide-react';

type LangKey = 'telugu' | 'tamil' | 'malayalam' | 'kannada';

const LANG_OPTIONS: { key: LangKey; label: string; native: string }[] = [
  { key: 'telugu', label: 'Telugu', native: 'తెలుగు' },
  { key: 'tamil', label: 'Tamil', native: 'தமிழ்' },
  { key: 'malayalam', label: 'Malayalam', native: 'മലയാളം' },
  { key: 'kannada', label: 'Kannada', native: 'ಕನ್ನಡ' },
];

const PANELS = [
  {
    id: 1,
    location: 'Chennai Airport Arrivals',
    title: 'First Steps Into Warmth',
    sceneGradient: 'from-[#f97316]/25 via-[#fde68a]/35 to-[#0f7663]/20',
    narration:
      'Step off the midnight flight with a heavy suitcase and a heart full of curiosity. A smiling driver waves beside a jasmine-scented cab.',
    speaker: 'Auto Driver',
    english: 'Welcome! Where would you like to go?',
    captions: {
      telugu: { native: 'స్వాగతం! మీరు ఎక్కడికి వెళ్లాలి?', translit: 'Svāgataṁ! Mīru ekkaḍiki veḷḷāli?' },
      tamil: { native: 'வாங்க! எங்கே போகணும்?', translit: 'Vāṅga! Eṅgē pōgaṇum?' },
      malayalam: { native: 'സ്വാഗതം! എവിടേക്കാണ് പോകേണ്ടത്?', translit: 'Svāgatam! Eviṭēkkāṇu pōkēṇṭathu?' },
      kannada: { native: 'ಸ್ವಾಗತ! ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?', translit: 'Svāgata! Nīvu ellige hōgabēku?' },
    },
    accentBadge: 'Panel 01 • Arrival',
    motif: '✈️ 🌴',
  },
  {
    id: 2,
    location: 'Morning Filter Coffee Stall',
    title: 'The Aroma of Brass Davara',
    sceneGradient: 'from-[#92400e]/25 via-[#f59e0b]/25 to-[#fef3c7]/50',
    narration:
      'At dawn, the street hums with brass tumblers clinking. Ravi tries ordering his very first hot filter coffee without switching to English.',
    speaker: 'Ravi',
    english: 'One hot coffee, please — thank you!',
    captions: {
      telugu: { native: 'ఒక వేడి కాఫీ ఇవ్వండి, ధన్యవాదాలు!', translit: 'Oka vēḍi kāphī ivvaṇḍi, dhanyavādālu!' },
      tamil: { native: 'ஒரு சூடான காபி கொடுங்க, நன்றி!', translit: 'Oru sūḍāṉa kāpi koḍuṅga, naṉṟi!' },
      malayalam: { native: 'ഒരു ചൂട് കാപ്പി തരൂ, നന്ദി!', translit: 'Oru cūṭu kāppi tarū, nandi!' },
      kannada: { native: 'ಒಂದು ಬಿಸಿ ಕಾಫಿ ಕೊಡಿ, ಧನ್ಯವಾದಗಳು!', translit: 'Ondu bisi kāphi koḍi, dhanyavādagaḷu!' },
    },
    accentBadge: 'Panel 02 • Café',
    motif: '☕ 🌅',
  },
  {
    id: 3,
    location: 'Courtyard of the Ancestral Home',
    title: 'A Grandmother’s Smile',
    sceneGradient: 'from-[#9f2a1d]/20 via-[#fbbf24]/25 to-[#fde68a]/40',
    narration:
      'Under a blooming mango tree, Ravi greets his Ammamma in her own script for the first time. The distance of three generations vanishes in one sentence.',
    speaker: 'Ravi',
    english: 'Grandmother, how are you? I am so happy to see you.',
    captions: {
      telugu: { native: 'అమ్మమ్మ, ఎలా ఉన్నారు? మిమ్మల్ని చూసి చాలా సంతోషం.', translit: 'Ammamma, elā unnāru? Mimmalni cūsi cālā santōṣaṁ.' },
      tamil: { native: 'பாட்டி, எப்படி இருக்கீங்க? உங்களை பார்த்ததில் ரொம்ப சந்தோஷம்.', translit: 'Pāṭṭi, eppaḍi irukkīṅga? Uṅgaḷai pārththathil romba sandōṣam.' },
      malayalam: { native: 'അമ്മൂമ്മേ, സുഖമാണോ? കാണാൻ കഴിഞ്ഞതിൽ സന്തോഷം.', translit: 'Ammūmmē, sukhamāṇō? Kāṇān kazhiññathil santōṣam.' },
      kannada: { native: 'ಅಜ್ಜಿ, ಹೇಗಿದ್ದೀರಾ? ನಿಮ್ಮನ್ನು ನೋಡಿ ತುಂಬಾ ಖುಷಿಯಾಯಿತು.', translit: 'Ajji, hēgiddīrā? Nimmannu nōḍi tumbā khuṣiyāyitu.' },
    },
    accentBadge: 'Panel 03 • Family',
    motif: '🪷 🏡',
  },
];

export default function RavisJourneySection() {
  const [panelIdx, setPanelIdx] = useState(0);
  const [lang, setLang] = useState<LangKey>('telugu');

  const panel = PANELS[panelIdx];
  const caption = panel.captions[lang];

  const prev = () => setPanelIdx((p) => (p - 1 + PANELS.length) % PANELS.length);
  const next = () => setPanelIdx((p) => (p + 1) % PANELS.length);

  return (
    <section
      id="stories"
      className="py-20 sm:py-24 bg-[#f5ecdc]/55 border-b border-[#c8921a]/15 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f0fdfa] border border-[#5eead4] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0f6b63]">
              <BookOpen className="h-3.5 w-3.5" />
              Story Mode Preview
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#1f1712] sm:text-4xl lg:text-5xl">
              Ravi’s Journey: Chapter 1
            </h2>
            <p className="mt-3 text-base text-[#5c4939]">
              <em>Ravi Arrives in South India</em> — flip through illustrated panels with
              dual-language captions switched live across the Sacred Four.
            </p>
          </div>

          {/* Language Caption Toggle */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#c8921a]/25 bg-white/80 p-1.5 shadow-sm">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setLang(opt.key)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  lang === opt.key
                    ? 'bg-[#d96b14] text-white shadow-sm'
                    : 'text-[#5c4939] hover:bg-[#f4ead8]'
                }`}
              >
                {opt.label} <span className="font-indic opacity-85">({opt.native})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Comic Panel Slider */}
        <div className="mt-10 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${panel.id}-${lang}`}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 overflow-hidden rounded-[30px] border-2 border-[#1f1712]/12 bg-white shadow-xl lg:grid-cols-12"
            >
              {/* Illustrated Comic Frame */}
              <div
                className={`lg:col-span-6 relative flex min-h-[300px] flex-col justify-between bg-gradient-to-br ${panel.sceneGradient} p-7 sm:p-9 border-b lg:border-b-0 lg:border-r border-[#1f1712]/10`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#1f1712] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f0cc6c]">
                    {panel.accentBadge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#3d2c20]">
                    <MapPin className="h-3.5 w-3.5 text-[#c2410c]" />
                    {panel.location}
                  </span>
                </div>

                {/* Stylized Comic Speech Bubble */}
                <div className="my-6 flex flex-col items-center text-center">
                  <div className="text-5xl mb-4 drop-shadow-sm select-none" aria-hidden="true">
                    {panel.motif}
                  </div>
                  <div className="relative max-w-sm rounded-3xl border-2 border-[#1f1712] bg-[#fffdf8] px-6 py-4 shadow-[4px_4px_0px_#1f1712]">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#b45309]">
                      {panel.speaker}
                    </span>
                    <p className="mt-1 font-indic text-lg font-bold text-[#1f1712] sm:text-xl">
                      “{caption.native}”
                    </p>
                  </div>
                </div>

                <p className="text-xs font-medium text-[#3d2c20]/85 text-center">
                  Chapter 1 • Illustrated Story Panel {panel.id} of {PANELS.length}
                </p>
              </div>

              {/* Dual-Language Caption Breakdown */}
              <div className="lg:col-span-6 flex flex-col justify-between p-7 sm:p-10">
                <div>
                  <h3 className="font-display text-3xl font-bold text-[#1f1712]">
                    {panel.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5c4939]">
                    {panel.narration}
                  </p>

                  <div className="mt-7 space-y-3">
                    <div className="rounded-2xl border border-[#c8921a]/25 bg-[#fbf7f0] p-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#b45309]">
                        Native Script ({LANG_OPTIONS.find((l) => l.key === lang)?.label})
                      </span>
                      <p className="mt-1.5 font-indic text-xl font-bold text-[#1f1712]">
                        {caption.native}
                      </p>
                      <p className="mt-1 text-sm italic text-[#7c6550]">
                        {caption.translit}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#1f1712]/10 bg-[#f8f5ef] p-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0f6b63]">
                        English Meaning
                      </span>
                      <p className="mt-1 text-base font-semibold text-[#1f1712]">
                        “{panel.english}”
                      </p>
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {PANELS.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPanelIdx(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === panelIdx
                            ? 'w-8 bg-[#d96b14]'
                            : 'w-2.5 bg-[#c8921a]/30 hover:bg-[#c8921a]/60'
                        }`}
                        aria-label={`Go to panel ${p.id}`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prev}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c8921a]/30 bg-white text-[#1f1712] shadow-sm transition hover:bg-[#f4ead8]"
                      aria-label="Previous story panel"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1f1712] text-[#fbf7f0] shadow-sm transition hover:bg-[#3d2c20]"
                      aria-label="Next story panel"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
