// Architectural Web Audio engine: generative felt-piano & analog string ambient score + tactile UI cues
// Zero external asset weight; clean SSR guards; auto-ducks under studio showreel playback.

const listeners = new Set();

const state = {
  ctx: null,
  masterGain: null,
  musicBus: null,
  reverbNode: null,
  padNodes: [],
  loopTimer: null,
  stepIdx: 0,
  playing: false,
  ducked: false,
};

// Minimalist D minor 9 -> F major 7 -> C add9 -> G sus4 felt-piano voice-leading motif
const PIANO_MOTIF = [
  293.66, 440.0, 659.25, 523.25,
  349.23, 523.25, 659.25, 880.0,
  261.63, 392.0, 587.33, 659.25,
  392.0, 523.25, 587.33, 739.99,
];

function notify() {
  listeners.forEach((cb) => {
    try {
      cb(state.playing);
    } catch {
      // Ignore subscriber error
    }
  });
}

export function isAmbientPlaying() {
  return state.playing;
}

export function subscribeAmbientAudio(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getAudioCtxClass() {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

function buildImpulseResponse(ctx, seconds = 2.6, decay = 2.8) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, decay);
      data[i] = (Math.random() * 2 - 1) * env * (ch === 0 ? 0.85 : 0.85);
    }
  }
  return impulse;
}

function ensureAmbientGraph() {
  const AudioCtx = getAudioCtxClass();
  if (!AudioCtx) return null;
  if (!state.ctx) {
    state.ctx = new AudioCtx();
  }
  const ctx = state.ctx;
  if (!state.masterGain) {
    state.masterGain = ctx.createGain();
    state.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    state.masterGain.connect(ctx.destination);

    state.musicBus = ctx.createGain();
    state.musicBus.gain.setValueAtTime(0.24, ctx.currentTime);

    const reverb = ctx.createConvolver();
    reverb.buffer = buildImpulseResponse(ctx, 2.8, 3.0);
    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.42, ctx.currentTime);

    state.musicBus.connect(state.masterGain);
    state.musicBus.connect(reverb);
    reverb.connect(wetGain);
    wetGain.connect(state.masterGain);
    state.reverbNode = reverb;
  }
  return ctx;
}

function triggerFeltNote(freq) {
  const ctx = state.ctx;
  if (!ctx || !state.musicBus || !state.playing) return;
  const now = ctx.currentTime;

  const noteGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(1850, freq * 3.1), now);
  filter.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.1), now + 1.4);

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'triangle';
  osc2.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);
  osc2.frequency.setValueAtTime(freq * 2.0004, now);

  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0.28, now);

  noteGain.gain.setValueAtTime(0.0001, now);
  noteGain.gain.linearRampToValueAtTime(0.16, now + 0.018);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

  osc1.connect(filter);
  osc2.connect(g2);
  g2.connect(filter);
  filter.connect(noteGain);
  noteGain.connect(state.musicBus);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 2.7);
  osc2.stop(now + 2.7);
}

function startContinuousPad(ctx) {
  stopContinuousPad();
  const now = ctx.currentTime;
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.setValueAtTime(340, now);
  padFilter.Q.setValueAtTime(0.6, now);

  const padGain = ctx.createGain();
  padGain.gain.setValueAtTime(0.0001, now);
  padGain.gain.linearRampToValueAtTime(0.11, now + 1.4);

  // Subtle slow filter breath LFO
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(0.08, now);
  lfoGain.gain.setValueAtTime(110, now);
  lfo.connect(lfoGain);
  lfoGain.connect(padFilter.frequency);
  lfo.start(now);

  // Warm fifths + tonic architectural drone (D2, A2, E3)
  const voices = [
    { f: 73.42, detune: -4, type: 'sawtooth', amp: 0.28 },
    { f: 110.0, detune: 5, type: 'sawtooth', amp: 0.22 },
    { f: 164.81, detune: -3, type: 'triangle', amp: 0.24 },
  ];
  const oscs = voices.map((v) => {
    const o = ctx.createOscillator();
    const vg = ctx.createGain();
    o.type = v.type;
    o.frequency.setValueAtTime(v.f, now);
    o.detune.setValueAtTime(v.detune, now);
    vg.gain.setValueAtTime(v.amp, now);
    o.connect(vg);
    vg.connect(padFilter);
    o.start(now);
    return o;
  });

  padFilter.connect(padGain);
  padGain.connect(state.musicBus);
  state.padNodes = [lfo, padGain, padFilter, ...oscs];
}

function stopContinuousPad() {
  state.padNodes.forEach((node) => {
    try {
      if (typeof node.stop === 'function') node.stop();
      node.disconnect();
    } catch {
      // Already stopped
    }
  });
  state.padNodes = [];
}

function syncMasterVolume() {
  if (!state.ctx || !state.masterGain) return;
  const now = state.ctx.currentTime;
  const target = state.playing ? (state.ducked ? 0.16 : 0.92) : 0.0001;
  state.masterGain.gain.cancelScheduledValues(now);
  state.masterGain.gain.setValueAtTime(Math.max(0.0001, state.masterGain.gain.value), now);
  state.masterGain.gain.linearRampToValueAtTime(target, now + (state.playing ? 0.65 : 0.35));
}

export function startAmbientAudio() {
  const ctx = ensureAmbientGraph();
  if (!ctx) return false;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (!state.playing) {
    state.playing = true;
    startContinuousPad(ctx);
    triggerFeltNote(PIANO_MOTIF[state.stepIdx % PIANO_MOTIF.length]);
    state.stepIdx += 1;
    if (state.loopTimer) window.clearInterval(state.loopTimer);
    state.loopTimer = window.setInterval(() => {
      if (!state.playing) return;
      triggerFeltNote(PIANO_MOTIF[state.stepIdx % PIANO_MOTIF.length]);
      state.stepIdx += 1;
    }, 2150);
  }
  syncMasterVolume();
  notify();
  return true;
}

export function stopAmbientAudio() {
  if (!state.playing) return false;
  state.playing = false;
  if (state.loopTimer) {
    window.clearInterval(state.loopTimer);
    state.loopTimer = null;
  }
  syncMasterVolume();
  window.setTimeout(() => {
    if (!state.playing) stopContinuousPad();
  }, 420);
  notify();
  return false;
}

export function toggleAmbientAudio() {
  if (state.playing) {
    return stopAmbientAudio();
  }
  const ok = startAmbientAudio();
  if (ok) playStudioTick(780);
  return ok;
}

export function duckAmbientForVideo(shouldDuck) {
  const next = Boolean(shouldDuck);
  if (state.ducked === next) return;
  state.ducked = next;
  syncMasterVolume();
}

// Subtle Web Audio tactile glass tick for studio & navigation controls
export function playStudioTick(freq = 860, amp = 0.048) {
  const AudioCtx = getAudioCtxClass();
  if (!AudioCtx) return;

  try {
    const ctx = state.ctx || new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.6, now + 0.042);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(amp, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);

    if (!state.ctx) {
      window.setTimeout(() => {
        ctx.close().catch(() => {});
      }, 140);
    }
  } catch {
    // Ignore when audio is restricted or unsupported
  }
}

// Soft hover feedback that fires only while site ambient music is enabled
export function playHoverCue(freq = 1120) {
  if (!state.playing) return;
  playStudioTick(freq, 0.022);
}
