// Touch: left half of the screen is decision 1, right half decision 2,
// a two-finger tap drops mail. Same verbs, no separate mobile rules.
DL.bindTouch = () => {
  DL.cv.addEventListener('touchstart', (e) => {
    if (e.touches.length >= 2) { DL.dropMail(); return; }
    const r = DL.cv.getBoundingClientRect();
    const px = (e.touches[0].clientX - r.left) / r.width;
    if (DL.scene === 'cover' && !DL.S.decision) DL.choose(px < 0.5 ? 1 : 2);
  }, { passive: true });
};
DL.bindTouch();
