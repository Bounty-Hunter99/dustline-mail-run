// Main loop: tick physics, draw the current phase. Shot mode freezes the
// numbers and the animation clock so the four screenshots always agree
// with each other and stay deterministic frame after frame.
DL.draw = () => {
  if (DL.scene === 'landing') DL.drawLanding();
  else if (DL.scene === 'debrief') DL.drawDebrief();
  else if (DL.scene === 'hangar') DL.drawHangar();
  else DL.drawCover(); // cover draws its own train, behind hero + panels
  DL.drawHelp();
  DL.drawPaused();
};
DL.last = performance.now();
DL.frame = (ts) => {
  const dt = Math.min(0.05, (ts - DL.last) / 1000);
  DL.last = ts;
  DL.update(dt);
  DL.draw();
  requestAnimationFrame(DL.frame);
};
if (DL.scene === 'landing') DL.presetLanding();
if (DL.scene === 'debrief') DL.presetDebrief();
requestAnimationFrame(DL.frame);
