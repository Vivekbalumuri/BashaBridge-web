export function playPronunciation(
  text: string,
  lang: string,
  onStart?: () => void,
  onEnd?: () => void
): () => void {
  let cancelled = false;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const finish = () => {
    if (!cancelled) {
      onEnd?.();
    }
  };

  onStart?.();

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.85;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const match =
        voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(lang.split('-')[0].toLowerCase()));
      if (match) {
        utterance.voice = match;
      }

      utterance.onend = () => finish();
      utterance.onerror = () => {
        playGentleChime();
        timer = setTimeout(finish, 1100);
      };

      window.speechSynthesis.speak(utterance);

      // Safety timeout in case a browser never fires onend
      timer = setTimeout(finish, 5000);
    } catch {
      playGentleChime();
      timer = setTimeout(finish, 1100);
    }
  } else {
    playGentleChime();
    timer = setTimeout(finish, 1100);
  }

  return () => {
    cancelled = true;
    if (timer) clearTimeout(timer);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };
}

function playGentleChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {
    // ignore audio context errors in restricted browsers
  }
}
