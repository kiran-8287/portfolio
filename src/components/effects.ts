import track from '../assets/desk-sounds.wav';
import { loadTrainAudio } from './trainAudio';

// Start (seconds), length, gain and playback rate for each cut of the foley reel.
const sounds = {
  book: [0, .59, .25, 1], page: [.59, .78, .21, 1],
  stamp: [1.37, .34, .39, 1], tick: [1.71, .22, .12, 1.15],
  key: [.09, .18, .24, 1.1], switch: [1.93, .24, .19, 1],
  slide: [2.17, .36, .22, .84], thud: [2.53, .36, .32, .85],
  glass: [2.89, .54, .1, .78], chirp: [3.43, .54, .15, 1.2],
};

const preference = 'skv-effects';
let enabled = false;
try { enabled = localStorage.getItem(preference) === 'on'; } catch { /* Private storage */ }
let context: AudioContext | undefined;
let reel: Promise<AudioBuffer> | undefined;
let loadingTrain = false;
let train: Awaited<ReturnType<typeof loadTrainAudio>> | undefined;
const active = new Set<AudioBufferSourceNode>();
export const soundEnabled = () => enabled;
export const railwayAudio = () => enabled ? train : undefined;

export function prepareSound() {
  if (!enabled || !window.AudioContext) return;
  if (!context) {
    try { context = new AudioContext(); } catch { return; }
  }
  const ctx = context;
  if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
  if (!reel) {
    reel = fetch(track).then(r => r.arrayBuffer()).then(bytes => ctx.decodeAudioData(bytes));
    reel.catch(() => { reel = undefined; });
  }
  if (!train && !loadingTrain) {
    loadingTrain = true;
    loadTrainAudio(ctx).then(value => { train = value; }).catch(() => {})
      .finally(() => { loadingTrain = false; });
  }
}

export function quiet() {
  train?.stop();
  active.forEach(source => source.stop());
  active.clear();
}

export function setSound(value: boolean) {
  enabled = value;
  try { localStorage.setItem(preference, value ? 'on' : 'off'); } catch { /* Session only */ }
  if (enabled) playSound('switch');
  else quiet();
}

export async function playSound(name: keyof typeof sounds) {
  if (!enabled || document.hidden) return;
  try {
    prepareSound();
    const ctx = context;
    const buffer = await reel;
    if (!ctx || !buffer || !enabled || document.hidden) return;
    const [start, length, volume, rate] = sounds[name];
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.setValueAtTime(volume, now + length / rate - .03);
    gain.gain.linearRampToValueAtTime(0, now + length / rate);
    source.connect(gain).connect(ctx.destination);
    source.onended = () => active.delete(source);
    active.add(source);
    source.start(now, start, length);
  } catch { /* Unavailable audio must never interrupt an interaction. */ }
}

export function buttonSound(target: EventTarget) {
  if (!(target instanceof Element)) return;
  const button = target.closest('button');
  if (!button || button.matches('.site-sound,.studio-robot,.railway button,.action,.open-page,.notebook-nav button,.notebook-reader button,.work-tabs button,.work-pager button')) return;
  if (button.matches('.chapter-stamp,.stamp')) return playSound('stamp');
  if (button.matches('.turn')) return playSound('slide');
  if (button.matches('.orbit-tool,.tool-matrix button')) return playSound('glass');
  if (button.matches('[aria-label^="Switch to"],.studio-lamp')) return playSound('switch');
  if (button.matches('.nav-robot,.dock-robot,.studio-actions button:last-child,#bot')) return playSound('chirp');
  playSound('tick');
}
