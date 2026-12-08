(() => {
  "use strict";
  const SFX_CONFIG = Object.freeze({
    baseHz: 523.25, steps: Object.freeze([0, 2, 4, 7, 9]),
    streakResetMs: 900, streakMax: 14,
    coinGain: 0.12, coinAttackMs: 5, coinMs: 140, octaveMix: 0.3,
    bigN: 10, bigDelayMs: 30, bigSemis: 7, minGapMs: 40, maxVoices: 6,
    rubyHz: Object.freeze([659.255, 783.991, 1046.502]),
    rubyGapMs: 70, rubyMs: 300, rubyGain: 0.16,
    thudHz: Object.freeze([90, 50]), thudMs: 120, thudGain: 0.2,
    masterGain: 0.5, muteRampMs: 30, storageKey: "cm_mute"
  });
  const c = SFX_CONFIG;
  const seconds = ms => ms / 1000;
  const transpose = (hz, semis) => hz * 2 ** (semis / 12);
  function noteHz(streak) {
    const octave = Math.floor(streak / c.steps.length);
    return transpose(c.baseHz, c.steps[streak % c.steps.length]) * 2 ** octave;
  }
  function nextStreak(streak, dtMs) {
    return dtMs >= 0 && dtMs <= c.streakResetMs ? Math.min(c.streakMax, streak + 1) : 0;
  }

  let ctx, master, muted = false, previousCoin, streak = 0;
  const voices = new Set();

  function init() {
    if (!ctx) {
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Audio) return;
      ctx = new Audio();
      master = ctx.createGain();
      const compressor = ctx.createDynamicsCompressor();
      try { muted = globalThis.localStorage.getItem(c.storageKey) === "true"; } catch {}
      master.gain.value = muted ? 0 : c.masterGain;
      master.connect(compressor);
      compressor.connect(ctx.destination);
    }
    if (ctx.state === "suspended") return ctx.resume().catch(() => {});
  }

  function hasRoom(start, end) {
    // Concurrent count can only increase at the start of a scheduled note.
    const overlaps = [...voices].filter(v => v.end > start && v.start < end);
    return [start, ...overlaps.map(v => v.start).filter(t => t > start)].every(
      t => overlaps.filter(v => v.start <= t && t < v.end).length < c.maxVoices
    );
  }

  function play(start, durationMs, peak, tones) {
    const end = start + seconds(durationMs);
    if (!hasRoom(start, end)) return;
    const voice = {start, end};
    voices.add(voice);
    const envelope = ctx.createGain();
    envelope.connect(master);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(peak, start + seconds(c.coinAttackMs));
    envelope.gain.linearRampToValueAtTime(0, end);
    let remaining = tones.length;
    for (const {type, hz, mix = 1, toHz} of tones) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = mix;
      osc.type = type;
      osc.frequency.setValueAtTime(hz, start);
      if (toHz !== undefined) osc.frequency.linearRampToValueAtTime(toHz, end);
      osc.connect(gain);
      gain.connect(envelope);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
        if (--remaining === 0) {
          envelope.disconnect();
          voices.delete(voice);
        }
      };
      osc.start(start);
      osc.stop(end);
    }
  }

  function coinNote(hz, start) {
    play(start, c.coinMs, c.coinGain, [
      {type: "triangle", hz}, {type: "sine", hz: hz * 2, mix: c.octaveMix}
    ]);
  }
  function coin(n, tMs) {
    if (!ctx) return;
    const dt = previousCoin === undefined ? Infinity : tMs - previousCoin;
    previousCoin = tMs;
    streak = nextStreak(streak, dt);
    if (dt >= 0 && dt < c.minGapMs) return;
    const hz = noteHz(streak);
    const start = ctx.currentTime;
    coinNote(hz, start);
    if (n >= c.bigN) coinNote(transpose(hz, c.bigSemis), start + seconds(c.bigDelayMs));
  }
  function ruby(tMs) {
    if (!ctx) return;
    const start = ctx.currentTime;
    c.rubyHz.forEach((hz, i) => play(start + seconds(i * c.rubyGapMs), c.rubyMs,
      c.rubyGain, [{type: "sine", hz}]));
  }
  function thud(tMs) {
    if (ctx) play(ctx.currentTime, c.thudMs, c.thudGain,
      [{type: "sine", hz: c.thudHz[0], toHz: c.thudHz[1]}]);
  }
  function setMuted(value) {
    if (!ctx) return;
    muted = Boolean(value);
    const now = ctx.currentTime;
    if (master.gain.cancelAndHoldAtTime) master.gain.cancelAndHoldAtTime(now);
    else {
      const current = master.gain.value;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(current, now);
    }
    master.gain.linearRampToValueAtTime(muted ? 0 : c.masterGain, now + seconds(c.muteRampMs));
    try { globalThis.localStorage.setItem(c.storageKey, String(muted)); } catch {}
  }

  const Sfx = {init, coin, ruby, thud, setMuted, isMuted: () => muted};
  if (typeof window !== "undefined") window.Sfx = Sfx;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {Sfx, SFX_CONFIG, noteHz, nextStreak};
  }
})();
