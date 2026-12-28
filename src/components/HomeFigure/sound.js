// The home machine's sound: each part that answers a ball also plays, while the reader has it on.
// `lap` is how long the Orbiter takes to go round, in seconds. `turn(true)` must come from a click, as
// browsers ask; `play` takes the figure's events as the design library's runtime reports them.
export function machineSound(lap) {
  let audio = null, out = null, master = null, sounding = false;
  // The music is not written down. One key (D major), four chords, each lasting as long as one
  // of the Orbiter's laps (counted from when the sound first starts), and every voice draws its notes from the chord of the moment, with some chance in it.
  // Each chord is its notes as semitones above D3, low to high.
  const CHORDS = [[0, 4, 7, 12, 14, 16, 19, 24], [0, 6, 7, 9, 12, 18, 19, 21], [2, 5, 9, 12, 14, 17, 21, 24], [2, 7, 11, 14, 16, 19, 23, 26]];
  let phrase = { from: 0, by: 1 };
  const chord = () => CHORDS[Math.floor(audio.currentTime / lap) % CHORDS.length];
  const hzOf = (semitones, cents = 0) => 146.83 * 2 ** ((semitones + cents / 100) / 12);
  const any = (n) => Math.floor(Math.random() * n);
  const near = (spread) => (Math.random() * 2 - 1) * spread;
  function tone(type, hz, peak, attack, decay, { to = 0, after = 0, pan = 0 } = {}) {
    const t0 = audio.currentTime + 0.01 + after, osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(hz, t0);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t0 + attack + decay * 0.7);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
    let last = osc.connect(gain);
    if (pan && audio.createStereoPanner) { const side = audio.createStereoPanner(); side.pan.value = pan; last = last.connect(side); }
    last.connect(out);
    osc.start(t0); osc.stop(t0 + attack + decay + 0.05);
  }
  // the mallet: a few milliseconds of filtered noise
  function tap(peak) {
    const t0 = audio.currentTime + 0.01, length = Math.floor(audio.sampleRate * 0.02);
    const buffer = audio.createBuffer(1, length, audio.sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2;
    const source = audio.createBufferSource(), band = audio.createBiquadFilter(), gain = audio.createGain();
    source.buffer = buffer; band.type = "bandpass"; band.frequency.value = 1400; band.Q.value = 0.8; gain.gain.value = peak;
    source.connect(band).connect(gain).connect(out);
    source.start(t0);
  }
  function play(e) {
    if (!sounding) return;
    const notes = chord();
    if (e.voice === "bar") {
      // each pass chooses where on the chord the four bars start and how far apart they step; the longest bar stays the lowest
      if (e.step === 0) { const by = Math.random() < 0.3 ? 2 : 1; phrase = { from: any(notes.length - 3 * by), by }; }
      const hz = hzOf(notes[Math.min(notes.length - 1, phrase.from + e.step * phrase.by)], near(4)), hit = 0.8 + Math.random() * 0.35;
      // a mallet bar: the note, its two tuned overtones (4 and 10 times, as on a marimba) dying fast, and the mallet's tap
      tone("sine", hz, 0.2 * hit, 0.003, 1.3);
      tone("sine", hz * 4, 0.05 * hit, 0.002, 0.22);
      tone("sine", hz * 10, 0.014 * hit, 0.001, 0.06);
      tap(0.05 * hit);
    } else if (e.voice === "tick") tone("triangle", 1900 + near(250), 0.05, 0.001, 0.04);
    else if (e.voice === "knock") tone("sine", 150, 0.45, 0.004, 0.16, { to: 80 });
    else if (e.voice === "lever") {
      // two notes of the chord, a step apart, up or down
      const low = 1 + any(notes.length - 3), up = Math.random() < 0.7, pair = up ? [low, low + 2] : [low + 2, low];
      pair.forEach((index, i) => tone("triangle", hzOf(notes[index] + 12), 0.14, 0.004, 0.13, { after: i * 0.09 }));
    } else if (e.voice === "grow") {
      // a glide up one octave, from a note of the chord
      const from = hzOf(notes[any(4)] + 12);
      tone("sine", from, 0.18, 0.05, 0.6, { to: from * 2 });
    } else if (e.voice === "bloom") {
      // the orchid opens: five bells strummed upward through the chord, never quite the same way twice.
      // Each bell is its note, a soft octave under it for body, and a bright overtone (2.76 times) that fades at once.
      const from = any(notes.length - 4);
      let after = 0;
      for (let i = 0; i < 5; i++) {
        const hz = hzOf(notes[from + i] + 12, near(5)), pan = (i / 4 - 0.5) * 0.9, ring = 2.2 + i * 0.25;
        tone("sine", hz, 0.085, 0.012, ring, { after, pan });
        tone("sine", hz / 2, 0.03, 0.03, ring * 0.7, { after, pan });
        tone("sine", hz * 2.76, 0.016, 0.004, 0.35, { after, pan });
        after += 0.075 + Math.random() * 0.06;
      }
    }
  }
  function turn(on) {
    sounding = on;
    if (on && !audio) {
      audio = new (window.AudioContext || window.webkitAudioContext)();
      master = audio.createGain(); master.gain.value = 0; master.connect(audio.destination);
      out = audio.createGain(); out.gain.value = 0.5; out.connect(master);
      // a little room: one soft echo
      const echo = audio.createDelay(1), back = audio.createGain(), wet = audio.createGain();
      echo.delayTime.value = 0.27; back.gain.value = 0.28; wet.gain.value = 0.3;
      out.connect(echo); echo.connect(back).connect(echo); echo.connect(wet).connect(master);
    }
    if (!audio) return;
    // off is a quick fade, not a stop: whatever is ringing dies away unheard instead of coming back later
    if (on) audio.resume().catch(() => {});
    master.gain.cancelScheduledValues(audio.currentTime);
    master.gain.setTargetAtTime(on ? 1 : 0, audio.currentTime, 0.03);
  }
  const close = () => { sounding = false; audio?.close().catch(() => {}); };
  return { turn, play, close };
}
