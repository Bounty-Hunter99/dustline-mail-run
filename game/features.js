// Dustline Courier feature module: audio, particles, help, gamepad, saves.
// Self-contained; it never touches the game's own state or rendering.
// Shot mode (?shot=...) disables everything so screenshots stay identical.
(function () {
  'use strict';
  // --- Shot-mode guard: bail before creating any DOM/canvas/audio node ---
  var params = null;
  try { params = new URLSearchParams(window.location.search); }
  catch (err) { params = null; }
  if (params && params.has('shot')) return;
  // --- Small helpers ---
  function clamp(value, min, max) {
    if (value < min) return min;
    if (value > max) return max;
    return value;
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rand(min, max) { return min + Math.random() * (max - min); }
  // --- Persistent settings (one localStorage key, all access guarded) ---
  var STORAGE_KEY = 'dustline-courier-features-v1';
  var settings = { muted: false, volume: 0.7, helpSeen: false,
    bestScore: 0, particleDensity: 1 };
  function loadSettings() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return;
      if (typeof parsed.muted === 'boolean') settings.muted = parsed.muted;
      if (typeof parsed.volume === 'number') {
        settings.volume = clamp(parsed.volume, 0, 1);
      }
      if (typeof parsed.helpSeen === 'boolean') {
        settings.helpSeen = parsed.helpSeen;
      }
      if (typeof parsed.bestScore === 'number' && parsed.bestScore >= 0) {
        settings.bestScore = Math.floor(parsed.bestScore);
      }
      if (typeof parsed.particleDensity === 'number') {
        settings.particleDensity = clamp(parsed.particleDensity, 0, 2);
      }
    } catch (err) { /* storage unavailable: keep in-memory defaults */ }
  }
  function saveSettings() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (err) { /* quota/privacy: settings simply will not persist */ }
  }
  function recordScore(score) {
    var value = Math.floor(Number(score) || 0);
    if (value <= settings.bestScore) return false;
    settings.bestScore = value;
    saveSettings();
    return true;
  }
  // Manual best-score entry: press K, type a number, it is kept if higher.
  function promptBestScore() {
    var answer = window.prompt('Best score (current ' +
      settings.bestScore + '):', String(settings.bestScore));
    if (answer === null) return;
    if (recordScore(parseInt(answer, 10))) refreshHelpFooter();
  }
  // --- Shared feature state ---
  var state = { audioReady: false, throttle: 0.45, helpOpen: false,
    reducedMotion: false, lastFrameMs: 0, keysDown: Object.create(null) };
  try {
    var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    state.reducedMotion = !!(motionQuery && motionQuery.matches);
    if (motionQuery && typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', function (event) {
        state.reducedMotion = !!event.matches;
      });
    }
  } catch (err) { state.reducedMotion = false; }
  loadSettings();
  // --- WebAudio engine state ---
  var audio = {
    ctx: null, master: null,
    engineOscA: null, engineOscB: null,
    engineGain: null, engineFilter: null,
    noiseSource: null, noiseGain: null, noiseFilter: null
  };
  function makeNoiseBuffer(ctx, seconds) {
    var length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
    var buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    var last = 0;
    for (var i = 0; i < length; i++) {
      var white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02; // brownish: closer to prop wash
      data[i] = last * 3.2;
    }
    return buffer;
  }
  function applyVolume() {
    if (!audio.master || !audio.ctx) return;
    var target = settings.muted ? 0 : settings.volume;
    var t = audio.ctx.currentTime;
    audio.master.gain.cancelScheduledValues(t);
    audio.master.gain.setTargetAtTime(target, t, 0.05);
  }
  // Biplane engine: two detuned oscillators + filtered noise for prop wash.
  function startEngine() {
    var ctx = audio.ctx;
    audio.engineFilter = ctx.createBiquadFilter();
    audio.engineFilter.type = 'lowpass';
    audio.engineFilter.frequency.value = 420;
    audio.engineFilter.Q.value = 0.8;
    audio.engineGain = ctx.createGain();
    audio.engineGain.gain.value = 0;
    audio.engineOscA = ctx.createOscillator();
    audio.engineOscA.type = 'sawtooth';
    audio.engineOscA.frequency.value = 55;
    audio.engineOscB = ctx.createOscillator();
    audio.engineOscB.type = 'square';
    audio.engineOscB.frequency.value = 27.5;
    var oscBGain = ctx.createGain();
    oscBGain.gain.value = 0.5;
    audio.engineOscA.connect(audio.engineFilter);
    audio.engineOscB.connect(oscBGain);
    oscBGain.connect(audio.engineFilter);
    audio.engineFilter.connect(audio.engineGain);
    audio.engineGain.connect(audio.master);
    audio.noiseFilter = ctx.createBiquadFilter();
    audio.noiseFilter.type = 'bandpass';
    audio.noiseFilter.frequency.value = 600;
    audio.noiseFilter.Q.value = 0.6;
    audio.noiseGain = ctx.createGain();
    audio.noiseGain.gain.value = 0;
    audio.noiseSource = ctx.createBufferSource();
    audio.noiseSource.buffer = makeNoiseBuffer(ctx, 2);
    audio.noiseSource.loop = true;
    audio.noiseSource.connect(audio.noiseFilter);
    audio.noiseFilter.connect(audio.noiseGain);
    audio.noiseGain.connect(audio.master);
    audio.engineOscA.start();
    audio.engineOscB.start();
    audio.noiseSource.start();
    updateEngine(0);
  }
  // Pitch, brightness and loudness all follow the throttle value.
  function updateEngine(smoothing) {
    if (!state.audioReady || !audio.ctx) return;
    var t = audio.ctx.currentTime;
    var throttle = clamp(state.throttle, 0, 1);
    var baseFreq = lerp(48, 118, throttle);
    var tau = typeof smoothing === 'number' ? smoothing : 0.08;
    audio.engineOscA.frequency.setTargetAtTime(baseFreq, t, tau);
    audio.engineOscB.frequency.setTargetAtTime(baseFreq / 2, t, tau);
    audio.engineFilter.frequency.setTargetAtTime(
      lerp(320, 1100, throttle), t, tau);
    audio.engineGain.gain.setTargetAtTime(
      lerp(0.035, 0.11, throttle), t, tau);
    audio.noiseFilter.frequency.setTargetAtTime(
      lerp(420, 1400, throttle), t, tau);
    audio.noiseGain.gain.setTargetAtTime(
      lerp(0.012, 0.05, throttle), t, tau);
  }
  // Audio only starts after the first keydown/click (autoplay policy).
  function initAudio() {
    if (state.audioReady) {
      if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume();
      return;
    }
    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    try { audio.ctx = new AudioCtor(); } catch (err) { return; }
    audio.master = audio.ctx.createGain();
    audio.master.gain.value = settings.muted ? 0 : settings.volume;
    audio.master.connect(audio.ctx.destination);
    state.audioReady = true;
    startEngine();
  }
  // --- One-shot sound effects ---
  function tone(freqStart, freqEnd, seconds, type, peakGain, delay) {
    if (!state.audioReady || !audio.ctx) return;
    var ctx = audio.ctx;
    var start = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freqStart, start);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, freqEnd), start + seconds);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peakGain || 0.12, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    osc.connect(gain);
    gain.connect(audio.master);
    osc.start(start);
    osc.stop(start + seconds + 0.05);
  }
  function noiseBurst(seconds, filterFreq, peakGain, delay) {
    if (!state.audioReady || !audio.ctx) return;
    var ctx = audio.ctx;
    var start = ctx.currentTime + (delay || 0);
    var source = ctx.createBufferSource();
    source.buffer = makeNoiseBuffer(ctx, Math.max(0.1, seconds));
    var filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, start);
    filter.frequency.exponentialRampToValueAtTime(90, start + seconds);
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peakGain || 0.15, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(audio.master);
    source.start(start);
    source.stop(start + seconds + 0.05);
  }
  function playRingChime() { // bright two-note chime, key F
    tone(1318.5, 1318.5, 0.28, 'sine', 0.14, 0);
    tone(1760, 1760, 0.42, 'sine', 0.12, 0.09);
    tone(2637, 2637, 0.3, 'triangle', 0.05, 0.09);
  }
  function playMailWhistle() { // falling whistle + thump, key G
    tone(1900, 520, 0.85, 'sine', 0.07, 0);
    noiseBurst(0.18, 500, 0.12, 0.82);
  }
  function playDustAlarm() { // two-tone dust-wall warning, key B
    for (var i = 0; i < 3; i++) {
      tone(740, 740, 0.16, 'square', 0.045, i * 0.36);
      tone(554, 554, 0.16, 'square', 0.045, i * 0.36 + 0.18);
    }
  }
  function playLandingThud() { // low thud + rumble, key T
    tone(96, 42, 0.45, 'sine', 0.28, 0);
    noiseBurst(0.5, 320, 0.2, 0);
    noiseBurst(0.35, 180, 0.1, 0.12);
  }
  function playClick() { // mechanical toggle click, keys P / C
    tone(880, 660, 0.07, 'triangle', 0.06, 0);
    noiseBurst(0.05, 2400, 0.04, 0);
  }
  function toggleMute() {
    settings.muted = !settings.muted;
    saveSettings();
    applyVolume();
    return settings.muted;
  }
  function setVolume(next) {
    settings.volume = clamp(Number(next) || 0, 0, 1);
    saveSettings();
    applyVolume();
    return settings.volume;
  }
  function nudgeThrottle(delta) {
    state.throttle = clamp(state.throttle + delta, 0, 1);
    updateEngine(0.06);
  }
  // Holding W spools up, S spools down, Shift boosts while held.
  function pollThrottleKeys(dt) {
    var before = state.throttle;
    if (state.keysDown['KeyW']) nudgeThrottle(0.55 * dt);
    if (state.keysDown['KeyS']) nudgeThrottle(-0.55 * dt);
    if (state.keysDown['ShiftLeft'] || state.keysDown['ShiftRight']) {
      state.throttle = clamp(state.throttle + 0.9 * dt, 0, 1);
    }
    if (state.throttle !== before) updateEngine(0.05);
  }
  // --- Particle overlay: click-through canvas above the game ---
  // Drifting dust, exhaust puffs, confetti on Space. Reduced-motion
  // users get no ambient particles and a smaller confetti burst.
  var particles = [];
  var overlay = null;
  var overlayCtx = null;
  var MAX_PARTICLES = 420;
  function createOverlay() {
    overlay = document.createElement('canvas');
    overlay.setAttribute('aria-hidden', 'true');
    var overlayStyle = { position: 'fixed', left: '0', top: '0',
      width: '100%', height: '100%', pointerEvents: 'none', zIndex: '40' };
    for (var key in overlayStyle) overlay.style[key] = overlayStyle[key];
    document.body.appendChild(overlay);
    overlayCtx = overlay.getContext('2d');
    resizeOverlay();
    window.addEventListener('resize', resizeOverlay);
  }
  function resizeOverlay() {
    if (!overlay) return;
    var dpr = clamp(window.devicePixelRatio || 1, 1, 2);
    overlay.width = Math.floor(window.innerWidth * dpr);
    overlay.height = Math.floor(window.innerHeight * dpr);
    if (overlayCtx) overlayCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function pushParticle(particle) {
    if (particles.length >= MAX_PARTICLES) particles.shift();
    particles.push(particle);
  }
  function spawnDust() {
    if (state.reducedMotion) return;
    var count = Math.round(2 * settings.particleDensity);
    for (var i = 0; i < count; i++) {
      pushParticle({ kind: 'dust', x: rand(-20, window.innerWidth),
        y: rand(0, window.innerHeight), vy: rand(-8, 14),
        vx: rand(-90, -35) - state.throttle * 120,
        size: rand(1, 3.2), life: 0, maxLife: rand(1.6, 3.4) });
    }
  }
  function spawnExhaust() {
    if (state.reducedMotion) return;
    // Puffs start near lower-centre, where the chase plane sits.
    pushParticle({ kind: 'exhaust',
      x: window.innerWidth * 0.5 + rand(-26, 26),
      y: window.innerHeight * 0.72 + rand(-8, 8), vx: rand(-16, 16),
      vy: rand(36, 70) + state.throttle * 60, size: rand(4, 9),
      life: 0, maxLife: rand(0.7, 1.3) });
  }
  var CONFETTI_COLORS = ['#e8a33d', '#c7512f', '#2f7f7a', '#f2d492', '#7a4a21'];
  function spawnConfetti() {
    var count = state.reducedMotion ? 24 : 90;
    for (var i = 0; i < count; i++) {
      pushParticle({ kind: 'confetti',
        x: window.innerWidth * 0.5 + rand(-140, 140),
        y: window.innerHeight * 0.38, vx: rand(-260, 260),
        vy: rand(-340, -90), size: rand(4, 8), life: 0,
        maxLife: rand(1.4, 2.4), spin: rand(-9, 9),
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        angle: rand(0, Math.PI * 2) });
    }
  }
  function stepParticles(dt) {
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) { particles.splice(i, 1); continue; }
      if (p.kind === 'confetti') {
        p.vy += 520 * dt;       // gravity
        p.vx *= (1 - 0.9 * dt); // air drag
        p.angle += p.spin * dt;
      } else if (p.kind === 'exhaust') {
        p.size += 14 * dt;      // puffs expand as they drift back
        p.vx *= (1 - 0.6 * dt);
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }
  function drawParticles() {
    if (!overlayCtx) return;
    overlayCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var fade = clamp(1 - p.life / p.maxLife, 0, 1);
      if (p.kind === 'confetti') {
        overlayCtx.save();
        overlayCtx.translate(p.x, p.y);
        overlayCtx.rotate(p.angle);
        overlayCtx.globalAlpha = fade;
        overlayCtx.fillStyle = p.color;
        overlayCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        overlayCtx.restore();
      } else {
        overlayCtx.globalAlpha = (p.kind === 'exhaust' ? 0.16 : 0.35) * fade;
        overlayCtx.fillStyle = p.kind === 'exhaust' ? '#e9dcc8' : '#d9a45b';
        overlayCtx.beginPath();
        overlayCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        overlayCtx.fill();
      }
    }
    overlayCtx.globalAlpha = 1;
  }
  // --- Help overlay: H toggles, Esc closes, hidden by default ---
  var helpPanel = null;
  var HELP_ROWS = [
    ['W / A / S / D', 'Steer and climb / descend'],
    ['Shift', 'Boost throttle while held'],
    ['Space', 'Celebrate — confetti burst'],
    ['F', 'Thread the ring (chime)'], ['G', 'Drop mail sack (whistle)'],
    ['B', 'Dust-wall warning alarm'], ['T', 'Touchdown thud'],
    ['P', 'Pause / resume'], ['C', 'Switch camera'],
    ['1 / 2', 'Choose decision option'], ['M', 'Mute / unmute sound'],
    ['K', 'Enter best score manually'], ['H', 'Toggle this help panel'],
    ['Esc', 'Close this help panel']
  ];
  function buildHelpPanel() {
    helpPanel = document.createElement('div');
    helpPanel.setAttribute('role', 'dialog');
    helpPanel.setAttribute('aria-label', 'Dustline Courier controls');
    var panelStyle = {
      position: 'fixed', left: '50%', top: '50%', zIndex: '60',
      transform: 'translate(-50%, -50%)', display: 'none',
      maxWidth: 'min(92vw, 430px)', padding: '18px 22px',
      borderRadius: '12px', background: 'rgba(24, 16, 10, 0.92)',
      color: '#f2e3c8', border: '1px solid rgba(232, 163, 61, 0.55)',
      fontFamily: 'system-ui, sans-serif',
      boxShadow: '0 18px 50px rgba(0, 0, 0, 0.45)'
    };
    for (var prop in panelStyle) helpPanel.style[prop] = panelStyle[prop];
    var title = document.createElement('h2');
    title.textContent = 'Dustline Courier — Controls';
    title.style.margin = '0 0 10px';
    title.style.fontSize = '18px';
    title.style.letterSpacing = '0.04em';
    helpPanel.appendChild(title);
    var table = document.createElement('table');
    table.style.borderCollapse = 'collapse';
    table.style.width = '100%';
    table.style.fontSize = '14px';
    for (var i = 0; i < HELP_ROWS.length; i++) {
      var row = document.createElement('tr');
      var keyCell = document.createElement('td');
      keyCell.textContent = HELP_ROWS[i][0];
      keyCell.style.padding = '3px 14px 3px 0';
      keyCell.style.fontWeight = '700';
      keyCell.style.whiteSpace = 'nowrap';
      keyCell.style.color = '#e8a33d';
      var descCell = document.createElement('td');
      descCell.textContent = HELP_ROWS[i][1];
      descCell.style.padding = '3px 0';
      row.appendChild(keyCell);
      row.appendChild(descCell);
      table.appendChild(row);
    }
    helpPanel.appendChild(table);
    var footer = document.createElement('p');
    footer.id = 'dustline-help-footer';
    footer.style.margin = '12px 0 0';
    footer.style.fontSize = '12px';
    footer.style.opacity = '0.85';
    helpPanel.appendChild(footer);
    document.body.appendChild(helpPanel);
    refreshHelpFooter();
  }
  function refreshHelpFooter() {
    if (!helpPanel) return;
    var footer = helpPanel.querySelector('#dustline-help-footer');
    if (!footer) return;
    footer.textContent = 'Best score: ' + settings.bestScore +
      ' · Sound: ' + (settings.muted ? 'muted' : 'on') +
      ' · Volume: ' + Math.round(settings.volume * 100) + '%';
  }
  function setHelpOpen(open) {
    state.helpOpen = !!open;
    if (!helpPanel) return;
    helpPanel.style.display = state.helpOpen ? 'block' : 'none';
    if (state.helpOpen) {
      settings.helpSeen = true;
      saveSettings();
      refreshHelpFooter();
    }
  }
  function toggleHelp() { setHelpOpen(!state.helpOpen); }
  // --- Gamepad: left stick becomes WASD events, buttons Space/F/G/B ---
  var padState = { connected: false, axesHeld: {}, buttonsHeld: {} };
  var PAD_BUTTON_KEYS = { 0: 'Space', 1: 'KeyF', 2: 'KeyG', 3: 'KeyB' };
  function dispatchKey(code, isDown) {
    window.dispatchEvent(new KeyboardEvent(isDown ? 'keydown' : 'keyup', {
      code: code, key: code.replace('Key', '').toLowerCase(), bubbles: true
    }));
  }
  function setPadKey(code, isDown, store) {
    if (!!store[code] === isDown) return;
    store[code] = isDown;
    dispatchKey(code, isDown);
  }
  function pollGamepad() {
    if (!navigator.getGamepads) return;
    var pads = navigator.getGamepads();
    var pad = null;
    for (var i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i].connected) { pad = pads[i]; break; }
    }
    if (!pad) return;
    var deadZone = 0.35;
    var x = pad.axes[0] || 0;
    var y = pad.axes[1] || 0;
    setPadKey('KeyA', x < -deadZone, padState.axesHeld);
    setPadKey('KeyD', x > deadZone, padState.axesHeld);
    setPadKey('KeyW', y < -deadZone, padState.axesHeld);
    setPadKey('KeyS', y > deadZone, padState.axesHeld);
    for (var index in PAD_BUTTON_KEYS) {
      var button = pad.buttons[Number(index)];
      setPadKey(PAD_BUTTON_KEYS[index], !!(button && button.pressed),
        padState.buttonsHeld);
    }
  }
  window.addEventListener('gamepadconnected', function () {
    padState.connected = true;
  });
  window.addEventListener('gamepaddisconnected', function () {
    padState.connected = false;
    var code; // release held keys so nothing sticks after disconnect
    for (code in padState.axesHeld) setPadKey(code, false, padState.axesHeld);
    for (code in padState.buttonsHeld) {
      setPadKey(code, false, padState.buttonsHeld);
    }
  });
  // --- Keyboard wiring ---
  function onKeyDown(event) {
    initAudio(); // first interaction unlocks audio (autoplay policy)
    state.keysDown[event.code] = true;
    if (event.repeat) return;
    switch (event.code) {
      case 'KeyM': toggleMute(); refreshHelpFooter(); break;
      case 'KeyH': toggleHelp(); break;
      case 'KeyK': promptBestScore(); break;
      case 'Escape': if (state.helpOpen) setHelpOpen(false); break;
      case 'Space': spawnConfetti(); break;
      case 'KeyF': playRingChime(); break;
      case 'KeyG': playMailWhistle(); break;
      case 'KeyB': playDustAlarm(); break;
      case 'KeyT': playLandingThud(); break;
      case 'KeyP': case 'KeyC': playClick(); break;
      case 'Equal': setVolume(settings.volume + 0.1); break;
      case 'Minus': setVolume(settings.volume - 0.1); break;
      default: break;
    }
  }
  function onKeyUp(event) { state.keysDown[event.code] = false; }
  // --- Main feature loop (delta clamped so tab-switches do not jump) ---
  var exhaustTimer = 0;
  var dustTimer = 0;
  function frame(timestamp) {
    var dt = state.lastFrameMs
      ? clamp((timestamp - state.lastFrameMs) / 1000, 0, 0.05) : 0.016;
    state.lastFrameMs = timestamp;
    pollThrottleKeys(dt);
    pollGamepad();
    dustTimer -= dt;
    if (dustTimer <= 0) { spawnDust(); dustTimer = 0.12; }
    exhaustTimer -= dt;
    if (exhaustTimer <= 0) {
      spawnExhaust();
      exhaustTimer = lerp(0.16, 0.05, state.throttle);
    }
    stepParticles(dt);
    drawParticles();
    window.requestAnimationFrame(frame);
  }
  // --- Init ---
  function init() {
    createOverlay();
    buildHelpPanel();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('pointerdown', initAudio);
    window.requestAnimationFrame(frame);
  }
  window.DustlineFeatures = { // small public surface for debugging
    recordScore: recordScore,
    toggleMute: toggleMute,
    setVolume: setVolume,
    toggleHelp: toggleHelp,
    confetti: spawnConfetti,
    settings: settings
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
