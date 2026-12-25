// "Ode to Joy" (Beethoven, 1824) as data. The music pictures draw it and the Listen button plays it, so they always agree.
(() => {
  // Letters are pitches; the number after one is its length in beats. Sixteen bars of four beats.
  const TUNE = "E E F G|G F E D|C C D E|E1.5 D.5 D2|E E F G|G F E D|C C D E|D1.5 C.5 C2|D D E C|D E.5 F.5 E C|D E.5 F.5 E D|C D g2|E E F G|G F E D|C C D E|D1.5 C.5 C2";
  const MIDI = { g: 55, C: 60, D: 62, E: 64, F: 65, G: 67 };
  const HARMONY = ["C", "G", "C", "G", "C", "G", "C", "GC", "G", "G", "G", "CG", "C", "G", "C", "GC"];
  const NOTES = { C: [48, 52, 55], G: [47, 50, 55] };
  const melody = [], chords = [];
  let beat = 0;
  TUNE.split("|").forEach(bar => bar.split(" ").forEach(w => { const d = +w.slice(1) || 1; melody.push({ name: w[0], midi: MIDI[w[0]], at: beat, len: d }); beat += d; }));
  HARMONY.forEach((h, i) => [...h].forEach((c, k) => chords.push({ name: c, at: i * 4 + k * 2, len: 4 / h.length })));
  // The bar in which each player joins.
  const ENTER = { melody: 0, bass: 4, chords: 8, drums: 12 };

  let ctx = null, out = null;
  const BPM = 116, SEC = 60 / BPM;
  // Starts the given players; "joins" keeps each one silent until its bar. Returns a clock in beats, or null without audio.
  function play(players, bars, joins) {
    stop();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = ctx || new AC(); ctx.resume();
    out = ctx.createGain(); out.gain.value = .5; out.connect(ctx.destination);
    const t0 = ctx.currentTime + .12, end = bars * 4, on = (who, at) => players.includes(who) && at < end && (!joins || at >= ENTER[who] * 4);
    const tone = (midi, at, len, type, vol, bright) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(), s = t0 + at * SEC, e = s + len * SEC;
      o.type = type; o.frequency.value = 440 * 2 ** ((midi - 69) / 12); f.type = "lowpass"; f.frequency.value = bright;
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol, s + .015); g.gain.exponentialRampToValueAtTime(vol * .45, s + Math.min(.35, len * SEC * .6)); g.gain.setValueAtTime(vol * .45, Math.max(s + .36, e - .06)); g.gain.linearRampToValueAtTime(0, Math.max(s + .42, e));
      o.connect(f).connect(g).connect(out); o.start(s); o.stop(Math.max(s + .45, e + .05));
    };
    melody.forEach(m => on("melody", m.at) && tone(m.midi + 12, m.at, m.len * .95, "triangle", .5, 3200));
    chords.forEach(c => {
      if (on("chords", c.at)) NOTES[c.name].forEach(m => tone(m + 12, c.at, c.len, "sawtooth", .055, 1100));
      if (on("bass", c.at)) for (let b = 0; b < c.len; b += 2) tone(NOTES[c.name][0] - 12, c.at + b, 1.8, "triangle", .55, 500);
    });
    if (players.includes("drums")) for (let b = joins ? ENTER.drums * 4 : 0; b < end; b++) {
      const s = t0 + b * SEC, g = ctx.createGain(); g.connect(out);
      if (b % 2 === 0) { const o = ctx.createOscillator(); o.frequency.setValueAtTime(130, s); o.frequency.exponentialRampToValueAtTime(45, s + .12); g.gain.setValueAtTime(.8, s); g.gain.exponentialRampToValueAtTime(.001, s + .22); o.connect(g); o.start(s); o.stop(s + .25); }
      else { const n = ctx.createBufferSource(), buf = ctx.createBuffer(1, ctx.sampleRate * .15, ctx.sampleRate), d = buf.getChannelData(0), f = ctx.createBiquadFilter(); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; n.buffer = buf; f.type = "highpass"; f.frequency.value = 1800; g.gain.setValueAtTime(.22, s); g.gain.exponentialRampToValueAtTime(.001, s + .13); n.connect(f).connect(g); n.start(s); }
    }
    return () => (ctx.currentTime - t0) / SEC;
  }
  function stop() { if (out) { out.gain.setTargetAtTime(0, ctx.currentTime, .02); const o = out; setTimeout(() => o.disconnect(), 200); out = null; } }
  window.SONG = { melody, chords, ENTER, play, stop };
})();
