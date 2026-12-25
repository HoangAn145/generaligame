/**
 * Bộ âm thanh & nhạc nền Web Audio API phong cách ấm áp kiểu Spiritfarer
 * (không cần file MP3 ngoài, chạy mượt cả trên file:// lẫn HTTP server).
 * - Nhạc nền (BGM): giai điệu acoustic marimba / kalimba + hợp âm pad dịu dàng + bass nhẹ
 * - Tự động phát ngay khi người chơi chạm/click lần đầu và đồng bộ nút tắt tiếng.
 */
(function () {
  let ctx = null;
  let masterGain = null;
  let sfxGain = null;
  let bgmGain = null;
  let muted = Boolean(window.GameState && window.GameState.data.muted);

  // Trạng thái nhạc nền
  let bgmTimer = null;
  let bgmPlaying = false;
  let bgmStep = 0;
  let bgmMode = "calm"; // 'calm' | 'run'

  // Thang âm F trưởng ấm áp, mơ mộng (Fmaj7 → Dm7 → Bbmaj7 → C7sus4)
  const CHORDS = [
    { bass: 174.61, pad: [261.63, 329.63, 392.0, 440.0] },   // Fmaj7
    { bass: 146.83, pad: [220.0, 261.63, 329.63, 349.23] },  // Dm7
    { bass: 233.08, pad: [293.66, 349.23, 440.0, 466.16] },  // Bbmaj7
    { bass: 130.81, pad: [261.63, 349.23, 392.0, 466.16] },  // C9sus4
    { bass: 174.61, pad: [261.63, 329.63, 440.0, 523.25] },  // Fmaj7
    { bass: 164.81, pad: [246.94, 329.63, 392.0, 493.88] },  // Em7 (mơ màng)
    { bass: 146.83, pad: [220.0, 293.66, 349.23, 440.0] },   // Dm7
    { bass: 130.81, pad: [261.63, 329.63, 392.0, 440.0] },   // C6
  ];

  // Giai điệu chính (mỗi ô nhịp 8 bước nốt móc đơn, null = nghỉ)
  const MELODY = [
    // Ô 1: Fmaj7
    523.25, null, 587.33, 659.25, 587.33, null, 523.25, 440.0,
    // Ô 2: Dm7
    523.25, null, 440.0, 392.0, 440.0, null, 349.23, null,
    // Ô 3: Bbmaj7
    466.16, null, 523.25, 587.33, 698.46, null, 587.33, 523.25,
    // Ô 4: Csus4
    587.33, null, 523.25, 440.0, 392.0, null, null, 440.0,
    // Ô 5: Fmaj7
    523.25, null, 659.25, 698.46, 783.99, null, 698.46, 659.25,
    // Ô 6: Em7
    659.25, null, 587.33, 523.25, 493.88, null, 523.25, null,
    // Ô 7: Dm7
    587.33, null, 523.25, 440.0, 523.25, null, 440.0, 392.0,
    // Ô 8: C6
    392.0, null, 440.0, 523.25, 440.0, null, null, null,
  ];

  const ARP_PATTERN = [0, 2, 1, 3, 2, 1, 3, 0];

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.85;
      masterGain.connect(ctx.destination);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.9;
      sfxGain.connect(masterGain);

      bgmGain = ctx.createGain();
      bgmGain.gain.value = 0.42;
      bgmGain.connect(masterGain);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type, gainPeak, slideTo, targetBus) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak || 0.08, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(targetBus || sfxGain || audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function playPluck(freq, duration, peak) {
    const audio = ensureContext();
    if (!audio || !bgmGain) return;
    const now = audio.currentTime;

    const osc = audio.createOscillator();
    const overtone = audio.createOscillator();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + duration);

    const oGain = audio.createGain();
    oGain.gain.value = 0.22;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak || 0.075, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    overtone.connect(oGain);
    oGain.connect(filter);
    filter.connect(gain);
    gain.connect(bgmGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  function playPadChord(freqs, duration) {
    const audio = ensureContext();
    if (!audio || !bgmGain) return;
    const now = audio.currentTime;
    freqs.forEach((f, idx) => {
      const osc = audio.createOscillator();
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now);
      osc.detune.value = (idx % 2 === 0 ? -4 : 4);

      filter.type = "lowpass";
      filter.frequency.value = 950;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.022, now + 0.35);
      gain.gain.linearRampToValueAtTime(0.016, now + duration - 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(bgmGain);
      osc.start(now);
      osc.stop(now + duration + 0.06);
    });
  }

  function playFluteLead(freq, duration, peak) {
    const audio = ensureContext();
    if (!audio || !bgmGain) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const vibrato = audio.createOscillator();
    const vibGain = audio.createGain();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    vibrato.type = "sine";
    vibrato.frequency.value = 4.6;
    vibGain.gain.value = 2.6;
    vibrato.connect(vibGain);
    vibGain.connect(osc.frequency);

    filter.type = "lowpass";
    filter.frequency.value = 1800;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak || 0.075, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(bgmGain);

    osc.start(now);
    vibrato.start(now);
    osc.stop(now + duration + 0.05);
    vibrato.stop(now + duration + 0.05);
  }

  function tickBGM() {
    if (!bgmPlaying || muted || !ctx || ctx.state !== "running") return;

    const totalSteps = MELODY.length;
    const barIdx = Math.floor(bgmStep / 8) % CHORDS.length;
    const subIdx = bgmStep % 8;
    const chord = CHORDS[barIdx];
    const stepMs = bgmMode === "run" ? 260 : 320;
    const stepSec = stepMs / 1000;

    // Đệm hợp âm ấm áp ở đầu mỗi ô nhịp
    if (subIdx === 0) {
      playPadChord(chord.pad, stepSec * 8.1);
      playPluck(chord.bass, stepSec * 4.5, 0.095);
    }
    if (subIdx === 4) {
      playPluck(chord.bass * (bgmMode === "run" ? 1.5 : 1.0), stepSec * 3.8, 0.068);
    }

    // Arpeggio kalimba nhẹ nhàng kiểu làng ven sông
    const arpFreq = chord.pad[ARP_PATTERN[subIdx]];
    if (arpFreq && (bgmMode === "run" || subIdx % 2 === 0)) {
      playPluck(arpFreq, stepSec * 2.4, bgmMode === "run" ? 0.052 : 0.042);
    }

    // Giai điệu chính du dương trên tiếng sáo/chuông mềm
    const mel = MELODY[bgmStep % totalSteps];
    if (mel) {
      playFluteLead(mel, stepSec * 2.8, bgmMode === "run" ? 0.088 : 0.072);
    }

    // Nhịp gõ shaker gỗ siêu nhẹ khi đang chạy
    if (bgmMode === "run" && (subIdx === 2 || subIdx === 6)) {
      playNoiseBurst(0.05, 0.014, 2400, bgmGain);
    }

    bgmStep = (bgmStep + 1) % totalSteps;
    bgmTimer = setTimeout(tickBGM, stepMs);
  }

  function startBGM(mode) {
    if (mode) bgmMode = mode;
    if (muted) return;
    ensureContext();
    if (bgmPlaying) return;
    bgmPlaying = true;
    clearTimeout(bgmTimer);
    tickBGM();
  }

  function setBGMMode(mode) {
    bgmMode = mode === "run" ? "run" : "calm";
    if (!muted && !bgmPlaying && ctx && ctx.state === "running") {
      startBGM(bgmMode);
    }
  }

  function stopBGM() {
    bgmPlaying = false;
    clearTimeout(bgmTimer);
  }

  function duckBGM(ms) {
    if (!bgmGain || !ctx) return;
    const now = ctx.currentTime;
    bgmGain.gain.cancelScheduledValues(now);
    bgmGain.gain.linearRampToValueAtTime(0.18, now + 0.06);
    bgmGain.gain.linearRampToValueAtTime(0.42, now + (ms || 750) / 1000);
  }

  function playNoiseBurst(duration, gainPeak, filterFreq, targetBus) {
    const audio = ensureContext();
    if (!audio) return;
    const bufferSize = Math.floor(audio.sampleRate * duration);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const source = audio.createBufferSource();
    source.buffer = buffer;

    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq || 1200;
    filter.Q.value = 1.1;

    const gain = audio.createGain();
    const now = audio.currentTime;
    gain.gain.setValueAtTime(gainPeak || 0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(targetBus || sfxGain || audio.destination);
    source.start(now);
  }

  const SoundFX = {
    isMuted() {
      return muted;
    },
    isBGMPlaying() {
      return bgmPlaying && !muted;
    },
    toggleMute() {
      muted = !muted;
      if (window.GameState) {
        window.GameState.data.muted = muted;
        window.GameState.save();
      }
      if (muted) {
        stopBGM();
      } else {
        ensureContext();
        this.click();
        startBGM(bgmMode);
      }
      return muted;
    },
    unlock() {
      ensureContext();
      if (!muted) startBGM(bgmMode);
    },
    startBGM,
    stopBGM,
    setBGMMode,
    click() {
      playTone(520, 0.09, "triangle", 0.06, 660);
    },
    step() {
      playNoiseBurst(0.04, 0.018, 600);
    },
    jump() {
      playTone(300, 0.16, "sine", 0.085, 640);
      playTone(440, 0.12, "triangle", 0.045, 760);
    },
    land() {
      playTone(155, 0.09, "sine", 0.055, 92);
      playNoiseBurst(0.05, 0.022, 420);
    },
    stumble() {
      playTone(220, 0.18, "triangle", 0.075, 125);
      playNoiseBurst(0.12, 0.04, 380);
    },
    gate() {
      duckBGM(900);
      playTone(440, 0.18, "sine", 0.085);
      setTimeout(() => playTone(554.37, 0.2, "sine", 0.085), 90);
      setTimeout(() => playTone(659.25, 0.3, "triangle", 0.09), 180);
    },
    praisePop() {
      duckBGM(1100);
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        setTimeout(() => playTone(n, 0.24, "sine", 0.08), i * 70);
      });
      setTimeout(() => playTone(1318.5, 0.34, "triangle", 0.06), 290);
    },
    selectOption() {
      playTone(587.33, 0.1, "triangle", 0.065, 740);
    },
    colorUnlock() {
      duckBGM(1000);
      const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        setTimeout(() => playTone(n, 0.22, "sine", 0.065), i * 55);
      });
    },
    magnifierPing() {
      playTone(880, 0.2, "sine", 0.07, 1174.66);
      setTimeout(() => playTone(1318.5, 0.26, "triangle", 0.055), 80);
    },
    umbrellaOpen() {
      playNoiseBurst(0.12, 0.035, 1150);
      playTone(330, 0.16, "triangle", 0.065, 587.33);
    },
    shieldGlow() {
      playTone(392.0, 0.32, "sine", 0.065);
      playTone(587.33, 0.34, "triangle", 0.055);
      setTimeout(() => playTone(783.99, 0.42, "sine", 0.06), 90);
    },
    stationEnter(stationId) {
      if (stationId === 4) {
        // Nhẹ tiếng mưa rơi mềm khi bước vào trạm 04
        playNoiseBurst(0.28, 0.025, 2200);
      } else if (stationId === 5) {
        // Tiếng gió thu lướt nhẹ trạm 05
        playNoiseBurst(0.32, 0.022, 850);
      } else if (stationId === 8) {
        // Chuông cầu vồng lấp lánh trạm 08
        [659.25, 783.99, 987.77, 1318.5].forEach((n, i) => {
          setTimeout(() => playTone(n, 0.25, "sine", 0.045), i * 65);
        });
      } else {
        playTone(523.25, 0.16, "sine", 0.045, 659.25);
      }
    },
    giftOpen() {
      playNoiseBurst(0.16, 0.045, 950);
      playTone(392, 0.16, "triangle", 0.065, 523.25);
      setTimeout(() => playTone(659.25, 0.24, "sine", 0.075), 100);
      setTimeout(() => playTone(783.99, 0.32, "triangle", 0.07), 200);
    },
    flipCard() {
      playNoiseBurst(0.09, 0.045, 1950);
      playTone(480, 0.08, "sine", 0.045, 640);
    },
    brush() {
      playNoiseBurst(0.28, 0.048, 1450);
      playTone(349.23, 0.22, "sine", 0.048, 523.25);
    },
    reward() {
      duckBGM(1100);
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        setTimeout(() => playTone(n, 0.28, "triangle", 0.08), i * 85);
      });
    },
    victory() {
      duckBGM(1400);
      const notes = [392.0, 523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => {
        setTimeout(() => playTone(n, 0.44, "triangle", 0.085), i * 105);
      });
    },
  };

  window.SoundFX = SoundFX;
})();
