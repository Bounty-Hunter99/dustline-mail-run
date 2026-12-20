// Pointer drag on the stick box banks and pitches; release recentres.
DL.bindStick = () => {
  let down = false;
  const pos = (e) => {
    const r = DL.cv.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width * DL.W, (e.clientY - r.top) / r.height * DL.H];
  };
  DL.cv.addEventListener('pointerdown', (e) => { down = true; DL.stickAt(pos(e)); });
  DL.cv.addEventListener('pointermove', (e) => { if (down) DL.stickAt(pos(e)); });
  addEventListener('pointerup', () => { down = false; DL.S.bank = 0; DL.S.pitch = 0; });
};
DL.stickAt = ([px, py]) => {
  DL.S.bank = Math.max(-30, Math.min(30, (px - 1200) * 0.8));
  DL.S.pitch = Math.max(-12, Math.min(12, (656 - py) * 0.4));
};
DL.bindStick();
