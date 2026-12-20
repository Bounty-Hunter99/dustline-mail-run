// Engine note tracks delivered power: a choked filter sounds strangled.
// Audio only starts after a user gesture, never in shot mode.
DL.audio = null;
DL.engineSound = () => {
  if (DL.frozen || DL.audio) return;
  try {
    DL.audio = new (window.AudioContext || window.webkitAudioContext)();
    const osc = DL.audio.createOscillator(), gain = DL.audio.createGain();
    osc.type = 'sawtooth'; gain.gain.value = 0.015;
    osc.connect(gain).connect(DL.audio.destination); osc.start();
    setInterval(() => { osc.frequency.value = 40 + DL.power() * 0.9; }, 200);
  } catch { /* silence is fine */ }
};
addEventListener('pointerdown', DL.engineSound, { once: true });
addEventListener('keydown', DL.engineSound, { once: true });
