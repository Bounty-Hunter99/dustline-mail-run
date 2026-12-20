// Keyboard: WASD/arrows fly, SHIFT/CTRL throttle, SPACE drops mail,
// 1/2 take the decision, F flaps, G gear, ENTER advances the phase.
DL.phases = ['cover', 'landing', 'debrief', 'hangar'];
DL.nextPhase = () => {
  const i = DL.phases.indexOf(DL.scene);
  DL.scene = DL.phases[(i + 1) % DL.phases.length];
  if (DL.scene === 'landing') DL.presetLanding();
  if (DL.scene === 'cover') DL.resetRun();
};
addEventListener('keydown', (e) => {
  const S = DL.S, k = e.key.toLowerCase();
  if (k === 'w' || k === 'arrowup') S.pitch = Math.min(12, S.pitch + 2);
  if (k === 's' || k === 'arrowdown') S.pitch = Math.max(-12, S.pitch - 2);
  if (k === 'a' || k === 'arrowleft') S.bank = Math.max(-30, S.bank - 5);
  if (k === 'd' || k === 'arrowright') S.bank = Math.min(30, S.bank + 5);
  if (e.key === 'Shift') S.throttle = Math.min(100, S.throttle + 6);
  if (e.key === 'Control') S.throttle = Math.max(20, S.throttle - 6);
  if (e.key === ' ') { e.preventDefault(); DL.dropMail(); }
  if (k === '1' || k === '2') DL.choose(Number(k));
  if (k === 'f') { S.flaps = (S.flaps + 1) % 3; DL.say('FLAPS ' + S.flaps); }
  if (k === 'g') { S.gear = !S.gear; DL.say(S.gear ? 'GEAR DOWN' : 'GEAR UP'); }
  if (e.key === 'Enter') DL.nextPhase();
  if (k === 'r' && DL.scene === 'debrief') { DL.scene = 'cover'; DL.resetRun(); }
});
