// P pauses the wall and the physics; the HUD stays readable.
DL.paused = false;
addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'p') DL.paused = !DL.paused; });
DL.drawPaused = () => {
  if (!DL.paused) return;
  DL.shade(0.45);
  DL.txt('PAUSED - THE WALL WAITS', 640, 360, 30, '#fff', 'center', 900);
};
