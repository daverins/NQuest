// Gentle, kid-friendly Web Audio feedback and Web Speech API read-aloud

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.12
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0, 0.14, 'triangle', 0.12); // C5
  playTone(659.25, 0.09, 0.18, 'triangle', 0.12); // E5
  playTone(783.99, 0.18, 0.24, 'triangle', 0.13); // G5
}

export function playWrongSound(enabled: boolean) {
  if (!enabled) return;
  playTone(280, 0, 0.14, 'sine', 0.09);
  playTone(230, 0.1, 0.18, 'sine', 0.08);
}

export function playLevelCompleteSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0, 0.14, 'triangle', 0.12); // C5
  playTone(659.25, 0.1, 0.14, 'triangle', 0.12); // E5
  playTone(783.99, 0.2, 0.14, 'triangle', 0.12); // G5
  playTone(1046.5, 0.3, 0.36, 'triangle', 0.14); // C6
}

export function speakQuestionText(text: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const cleaned = text
      .replace(/₦/g, 'Naira ')
      .replace(/×/g, ' times ')
      .replace(/÷/g, ' divided by ')
      .replace(/___/g, 'blank');
    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.rate = 0.92;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}
