'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Feather,
  Eraser,
  Sparkles,
  Printer,
  RotateCcw,
  CheckCircle2,
  ScrollText,
} from 'lucide-react';
import WaxSeal from '@/components/WaxSeal';

const PEN_COLORS = [
  { name: 'Temple Ink', value: '#1f1712' },
  { name: 'Saffron Vermilion', value: '#9f2a1d' },
  { name: 'Burnished Gold', value: '#9a680e' },
];

const LANGUAGES = [
  'Telugu (తెలుగు)',
  'Tamil (தமிழ்)',
  'Malayalam (മലയാളം)',
  'Kannada (ಕನ್ನಡ)',
];

export default function PledgePage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [hasSignature, setHasSignature] = useState(false);
  const [penColor, setPenColor] = useState(PEN_COLORS[0].value);
  const [learnerName, setLearnerName] = useState('');
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [dailyMinutes, setDailyMinutes] = useState(15);
  const [sealedScrollUrl, setSealedScrollUrl] = useState<string | null>(null);
  const [scrollCode, setScrollCode] = useState('BB-SACRED-0001');

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  useEffect(() => {
    if (!sealedScrollUrl) {
      initCanvas();
      window.addEventListener('resize', initCanvas);
      return () => window.removeEventListener('resize', initCanvas);
    }
  }, [sealedScrollUrl, initCanvas]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPoint(e);
    lastPointRef.current = pt;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = penColor;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    setHasSignature(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pt = getPoint(e);
    const prev = lastPointRef.current;
    const midX = (prev.x + pt.x) / 2;
    const midY = (prev.y + pt.y) / 2;

    ctx.strokeStyle = penColor;
    ctx.lineWidth = e.pressure && e.pressure > 0 ? Math.max(1.8, e.pressure * 4.5) : 3.0;
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
    ctx.stroke();

    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const handleSealPledge = () => {
    if (!hasSignature || !canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const code = `BB-${Math.floor(100000 + Math.random() * 900000)}`;
    setScrollCode(code);
    setSealedScrollUrl(dataUrl);

    confetti({
      particleCount: 95,
      spread: 75,
      origin: { y: 0.62 },
      colors: ['#d96b14', '#f0cc6c', '#9f2a1d', '#0f6b63'],
    });
  };

  const handleResetAll = () => {
    setSealedScrollUrl(null);
    setHasSignature(false);
  };

  const formattedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="hero-glow min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c8921a]/30 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#9a460b]">
            <ScrollText className="h-3.5 w-3.5" />
            Interactive Sacred Scroll Demo
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#1f1712] sm:text-5xl">
            Inscribe Your Sacred Pledge
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#5c4939]">
            Experience BhashaBridge’s signature commitment ritual right in your browser.
            Draw your signature on the GPU canvas below and stamp it with the gold wax seal.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!sealedScrollUrl ? (
            <motion.div
              key="pad"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
              className="mt-10 glass-panel rounded-[30px] p-6 sm:p-10"
            >
              {/* Form fields */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="pledge-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#6e5a49]"
                  >
                    Your Name
                  </label>
                  <input
                    id="pledge-name"
                    type="text"
                    value={learnerName}
                    onChange={(e) => setLearnerName(e.target.value)}
                    placeholder="e.g., Arjun Rao"
                    className="mt-1.5 w-full rounded-xl border border-[#c8921a]/30 bg-[#fbf7f0] px-4 py-2.5 text-sm text-[#1f1712] focus:border-[#d96b14] focus:outline-none focus:ring-2 focus:ring-[#d96b14]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pledge-lang"
                    className="block text-xs font-bold uppercase tracking-wider text-[#6e5a49]"
                  >
                    Chosen Language
                  </label>
                  <select
                    id="pledge-lang"
                    value={selectedLang}
                    onChange={(e) => setSelectedLang(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#c8921a]/30 bg-[#fbf7f0] px-4 py-2.5 text-sm font-indic text-[#1f1712] focus:border-[#d96b14] focus:outline-none focus:ring-2 focus:ring-[#d96b14]/20"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pledge-mins"
                    className="block text-xs font-bold uppercase tracking-wider text-[#6e5a49]"
                  >
                    Daily Commitment
                  </label>
                  <select
                    id="pledge-mins"
                    value={dailyMinutes}
                    onChange={(e) => setDailyMinutes(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-[#c8921a]/30 bg-[#fbf7f0] px-4 py-2.5 text-sm text-[#1f1712] focus:border-[#d96b14] focus:outline-none focus:ring-2 focus:ring-[#d96b14]/20"
                  >
                    <option value={10}>10 minutes / day</option>
                    <option value={15}>15 minutes / day</option>
                    <option value={25}>25 minutes / day</option>
                    <option value={40}>40 minutes / day</option>
                  </select>
                </div>
              </div>

              {/* Ink & Canvas toolbar */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#6e5a49]">Ink:</span>
                  {PEN_COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setPenColor(c.value)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        penColor === c.value
                          ? 'border-[#d96b14] bg-[#fff7ed] text-[#1f1712]'
                          : 'border-[#c8921a]/20 bg-white text-[#6e5a49]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: c.value }}
                      />
                      {c.name}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#c8921a]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5c4939] hover:bg-[#f4ead8]"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  Clear Pad
                </button>
              </div>

              {/* GPU Accelerated Canvas Signature Pad */}
              <div className="relative mt-3 overflow-hidden rounded-2xl border-2 border-dashed border-[#c8921a]/45 parchment-surface">
                <canvas
                  ref={canvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  className="block h-[230px] w-full cursor-crosshair touch-none"
                  style={{ willChange: 'transform' }}
                  aria-label="Sacred pledge signature canvas"
                />
                {!hasSignature && (
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-[#8b6f56]/70">
                    <Feather className="h-7 w-7 mb-2" />
                    <p className="text-sm font-medium">
                      Sign here with your mouse, trackpad, or finger
                    </p>
                  </div>
                )}
                <div className="pointer-events-none absolute bottom-6 left-8 right-8 border-b border-[#8b6f56]/40" />
              </div>

              <div className="mt-7 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-xs text-[#6e5a49]">
                  Demo only — your signature stays locally in your browser.
                </p>
                <button
                  type="button"
                  disabled={!hasSignature}
                  onClick={handleSealPledge}
                  className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all ${
                    hasSignature
                      ? 'bg-gradient-to-r from-[#d96b14] to-[#c2540a] shadow-[#d96b14]/30 hover:brightness-105 hover:-translate-y-0.5'
                      : 'bg-[#cbbba7] cursor-not-allowed shadow-none'
                  }`}
                >
                  <Sparkles className="h-4 w-4" />
                  Generate Sealed Scroll
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="scroll"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="mt-10"
            >
              {/* Simulated Legal Scroll */}
              <div className="parchment-surface relative rounded-[32px] border-[3px] border-[#c8921a]/45 p-8 sm:p-12 shadow-2xl shadow-[#3d2c20]/15">
                {/* Double inner ornamental border */}
                <div className="pointer-events-none absolute inset-3.5 rounded-[22px] border border-[#c8921a]/30" />
                <div className="pointer-events-none absolute inset-5 rounded-[18px] border border-dashed border-[#c8921a]/20" />

                <div className="relative text-center">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fef3c7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#92400e]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Covenant Sealed • {scrollCode}
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-bold text-[#1f1712] sm:text-5xl">
                    Scroll of the Sacred Pledge
                  </h2>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#8b6f56]">
                    BhashaBridge Cultural Preservation Guild
                  </p>

                  <div className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-[#3d2c20] sm:text-lg">
                    <p>
                      Be it known on this day, <strong>{formattedDate}</strong>, that{' '}
                      <strong className="text-[#9a460b]">
                        {learnerName.trim() || 'A Devoted Heritage Learner'}
                      </strong>{' '}
                      hereby pledges to study{' '}
                      <strong className="font-indic text-[#1f1712]">{selectedLang}</strong>{' '}
                      for at least <strong>{dailyMinutes} minutes each day</strong>.
                    </p>
                    <p className="mt-4 text-sm text-[#5c4939]">
                      With patience for every script stroke, joy for every story panel,
                      and reverence for generations past and future, this pledge is sealed
                      in gold.
                    </p>
                  </div>

                  {/* Signature & Wax Seal */}
                  <div className="mt-10 flex flex-col items-center justify-around gap-8 sm:flex-row">
                    <div className="flex flex-col items-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={sealedScrollUrl}
                        alt="Learner digital signature"
                        className="h-24 w-auto object-contain"
                      />
                      <div className="mt-1 h-px w-56 bg-[#8b6f56]/55" />
                      <span className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7c6550]">
                        {learnerName.trim() || 'Signature of Learner'}
                      </span>
                    </div>

                    <WaxSeal size="lg" sealed={true} label="VERIFIED" />
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1f1712] px-6 py-3 text-sm font-semibold text-[#fbf7f0] shadow-md hover:bg-[#3d2c20]"
                >
                  <Printer className="h-4 w-4 text-[#f0cc6c]" />
                  Print / Save as PDF
                </button>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-2 rounded-full border border-[#c8921a]/35 bg-white px-6 py-3 text-sm font-semibold text-[#1f1712] hover:bg-[#f4ead8]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Sign Another Scroll
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
