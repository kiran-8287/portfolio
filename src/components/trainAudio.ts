import recording from '../assets/rail-pass.wav';

// One mono recording with three cues: horn 0–1.5s, wheels 1.5–5.5s, brakes 5.5–8s.
// Play the rolling and braking cues separately so the horn never changes pitch.
function createTrainAudio(context: BaseAudioContext, buffer: AudioBuffer) {
  let trip: GainNode | undefined;
  let wheels: AudioBufferSourceNode | undefined;
  let rolling: GainNode | undefined;
  let pan: StereoPannerNode | undefined;

  function stop() {
    const previous = trip;
    if (!previous) return;
    const now = context.currentTime;
    previous.gain.cancelAndHoldAtTime?.(now);
    if (!previous.gain.cancelAndHoldAtTime) previous.gain.cancelScheduledValues(now);
    previous.gain.setTargetAtTime(0, now, .012);
    trip = wheels = pan = rolling = undefined;
  }

  function cue(offset: number, duration: number, level: number, when: number, output: AudioNode) {
    const source = context.createBufferSource();
    source.buffer = buffer;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0, when);
    gain.gain.linearRampToValueAtTime(level, when + .04);
    gain.gain.setValueAtTime(level, when + duration - .2);
    gain.gain.linearRampToValueAtTime(0, when + duration);
    source.connect(gain).connect(output);
    source.start(when, offset);
    source.stop(when + duration);
    return source;
  }

  function depart(changingRoute: boolean, left: boolean, from: number, seconds: number) {
    stop();
    const now = context.currentTime;
    trip = context.createGain();
    trip.connect(context.destination);
    pan = context.createStereoPanner();
    pan.connect(trip);
    pan.pan.setValueAtTime(from, now);
    if (changingRoute) {
      cue(.08, 1.3, .34, now, trip);
      pan.pan.linearRampToValueAtTime(left ? -.56 : .56, now + seconds);
    }
    rolling = context.createGain();
    rolling.connect(pan);
    wheels = cue(2.72, 2.76, .73, now, rolling);
    wheels.playbackRate.setValueAtTime(.68, now);
    wheels.playbackRate.linearRampToValueAtTime(1, now + Math.min(.52, seconds));
  }

  function arrive(seconds: number, at: number, entering: boolean) {
    if (!trip || !pan || !wheels || !rolling) return;
    const now = context.currentTime;
    const end = now + seconds;
    if (entering) {
      // The locomotive reappears on the opposite edge of the next scene.
      pan.pan.linearRampToValueAtTime(-pan.pan.value, now + .13);
    }
    pan.pan.linearRampToValueAtTime(at, end);
    wheels.playbackRate.setValueAtTime(1, end - Math.min(.42, seconds * .6));
    wheels.playbackRate.linearRampToValueAtTime(.55, end + .04);
    const brakes = cue(5.51, 1.8, .28, Math.max(now, end - .6), pan);
    brakes.playbackRate.value = .94;
    // Let the air release finish after the wheels stop.
    trip.gain.setValueAtTime(1, end);
    trip.gain.linearRampToValueAtTime(0, end + .86);
    rolling.gain.setValueAtTime(1, end - .19);
    rolling.gain.linearRampToValueAtTime(0, end + .06);
    wheels.stop(end + .08);
  }
  return { depart, arrive, stop };
}

export async function loadTrainAudio(context: AudioContext) {
  const response = await fetch(recording);
  if (!response.ok) throw new Error('Train recording unavailable');
  return createTrainAudio(context, await context.decodeAudioData(await response.arrayBuffer()));
}
