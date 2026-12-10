/**
 * Small UI sounds, synthesized with the Web Audio API (no audio files to
 * download). Most sounds play in response to a click; a few quieter ones play
 * on mouse hover (see HoverSounds). The visitor can turn all of them off with
 * the header toggle; the choice is saved in localStorage.
 *
 * Client-only: import from "use client" components.
 */

export type SoundName =
  | "click"
  | "pop"
  | "toggleOn"
  | "toggleOff"
  | "rise"
  | "thup";

const STORAGE_KEY = "hs-sound-enabled";
const MASTER_VOLUME = 0.25;
/** Ignore the same sound fired again within this window (double-clicks, key repeat). */
const MIN_REPEAT_MS = 100;
/** Each play shifts pitch by up to ±5% and volume by up to ±10%, so repeats don't sound robotic. */
const PITCH_VARIATION = 0.05;
const VOLUME_VARIATION = 0.1;

/** Suspend the audio context after this long without a sound, to free audio resources. */
const IDLE_SUSPEND_MS = 30_000;

const lastPlayedAt = new Map<SoundName, number>();
let idleTimer: ReturnType<typeof setTimeout> | undefined;

let enabled: boolean | null = null;
const listeners = new Set<() => void>();
let audioContext: AudioContext | null = null;

function readStoredPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

export function isSoundEnabled(): boolean {
  if (enabled === null) enabled = readStoredPreference();
  return enabled;
}

export function setSoundEnabled(value: boolean): void {
  enabled = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // Storage can be unavailable (private mode); the choice lasts for this visit.
  }
  for (const listener of listeners) listener();
}

/** For useSyncExternalStore. */
export function subscribeToSound(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Sound is on by default, so the server render shows the "on" state. */
export function getServerSoundSnapshot(): boolean {
  return true;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined" || !("AudioContext" in window)) {
    return null;
  }
  audioContext ??= new AudioContext();
  if (audioContext.state === "suspended") void audioContext.resume();

  clearTimeout(idleTimer);
  const ctx = audioContext;
  idleTimer = setTimeout(() => {
    if (ctx.state === "running") void ctx.suspend();
  }, IDLE_SUSPEND_MS);

  return audioContext;
}

interface Tone {
  from: number;
  to?: number;
  start?: number;
  duration: number;
  volume: number;
  type?: OscillatorType;
}

function randomFactor(spread: number): number {
  return 1 + (Math.random() * 2 - 1) * spread;
}

function playTones(tones: Tone[]): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  // One factor per play, shared by every tone, so the notes keep their interval.
  const pitch = randomFactor(PITCH_VARIATION);
  const loudness = randomFactor(VOLUME_VARIATION);

  for (const tone of tones) {
    const start = now + (tone.start ?? 0);
    const end = start + tone.duration;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = tone.type ?? "sine";
    oscillator.frequency.setValueAtTime(tone.from * pitch, start);
    if (tone.to)
      oscillator.frequency.exponentialRampToValueAtTime(tone.to * pitch, end);

    // Quick fade in and out, so there is no click at the edges.
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(
      tone.volume * loudness * MASTER_VOLUME,
      start + 0.008,
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, end);

    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(end + 0.02);
  }
}

// All tones sit in the 600 Hz - 2 kHz range, and frequent sounds are the quietest.
const SOUNDS: Record<SoundName, Tone[]> = {
  // Barely-there tick for opening and closing the menu (the most frequent sound).
  click: [
    { from: 1400, to: 800, duration: 0.04, volume: 0.2, type: "triangle" },
  ],
  // Light pop for "copied".
  pop: [
    { from: 600, to: 1100, duration: 0.08, volume: 0.5 },
    { from: 1300, to: 1600, start: 0.06, duration: 0.06, volume: 0.25 },
  ],
  // Two rising notes when sound is switched on.
  toggleOn: [
    { from: 660, duration: 0.08, volume: 0.4 },
    { from: 990, start: 0.07, duration: 0.11, volume: 0.4 },
  ],
  // Hover: three quick rising blips, for "Read Article" links. Quieter than clicks.
  rise: [
    { from: 900, duration: 0.03, volume: 0.15 },
    { from: 1100, start: 0.045, duration: 0.03, volume: 0.15 },
    { from: 1350, start: 0.09, duration: 0.035, volume: 0.15 },
  ],
  // Hover: a soft, low "thup", for the "View all" buttons.
  thup: [{ from: 950, to: 600, duration: 0.06, volume: 0.22 }],
  // Two falling notes when sound is switched off.
  toggleOff: [
    { from: 990, duration: 0.08, volume: 0.4 },
    { from: 660, start: 0.07, duration: 0.11, volume: 0.4 },
  ],
};

/** Play a UI sound, unless the visitor has turned sounds off. */
export function playSound(name: SoundName, { force = false } = {}): void {
  if (!force && !isSoundEnabled()) return;

  const now = performance.now();
  const last = lastPlayedAt.get(name);
  if (last !== undefined && now - last < MIN_REPEAT_MS) return;
  lastPlayedAt.set(name, now);

  try {
    playTones(SOUNDS[name]);
  } catch {
    // Audio is a nice-to-have; never let it break an interaction.
  }
}
