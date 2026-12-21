// Thin black multiplication strip on top, exactly RIMELINE zoning:
// claim left, content count right. Scene title lives in the scene.
DL.drawTopStrip = () => {
  const x = DL.x;
  x.fillStyle = '#060b12'; x.fillRect(0, 0, DL.W, 24);
  DL.txt('9 SORTIES x 5 STOPS x 3 AIRFRAMES x 4 WINDS = 540 ROUTES',
    14, 17, 12.5, '#f7ecd4', 'left', 800);
  DL.txt('9 JOBS - 5 STOPS - 14 VILLAGES - 24 REFITS - 36 FEATS - 28 FAULTS',
    DL.W - 14, 17, 12.5, '#f7ecd4', 'right', 800);
  x.fillStyle = DL.C.orange; x.fillRect(0, 24, DL.W, 2);
};
DL.drawHeadingTape = (cx, y) => {
  const S = DL.S, x = DL.x;
  DL.panel(cx - 210, y, 420, 42, 'rgba(10,22,38,.92)');
  DL.txt(`CRS ${S.heading - 5}°`, cx - 196, y + 28, 12, DL.C.mute);
  DL.txt('RWY 27 - KESTREL FLAT', cx + 196, y + 28, 12, DL.C.mute, 'right');
  for (let i = -4; i <= 4; i++) {
    const tx = cx + i * 38;
    x.fillStyle = '#dfe9ee'; x.fillRect(tx, y + 6, 2, i % 2 ? 8 : 13);
    if (i === -2) DL.txt(String(((S.heading + i * 3) % 360 + 360) % 360),
      tx + 1, y + 32, 11, '#dfe9ee', 'center');
  }
  DL.pill(cx - 30, y + 20, 60, 20, DL.C.amber, `${S.heading}°`, '#10161c', 13);
  x.beginPath(); x.moveTo(cx - 7, y + 2); x.lineTo(cx + 7, y + 2); x.lineTo(cx, y + 12);
  x.closePath(); x.fillStyle = DL.C.amber; x.fill();
};
DL.drawFooter = () => {
  DL.txt('W/S pitch - A/D roll - Q/E rudder - SHIFT/CTRL throttle - SPACE drop mail - 1 punch low - 2 climb over - F flaps - G gear - C camera',
    DL.W / 2, DL.H - 6, 12, '#e8dcc2', 'center', 600);
};
DL.drawTitleBlock = () => {
  DL.txt('DUSTLINE', 20, 76, 46, 'rgba(8,18,32,.55)', 'left', 900);
  DL.txt('DUSTLINE', 18, 74, 46, '#ffffff', 'left', 900);
  DL.rr(18, 84, 350, 27, 6); DL.x.fillStyle = 'rgba(10,22,38,.92)'; DL.x.fill();
  DL.txt('dust cuts power 96% → 57% after the wall', 28, 103, 15, '#ffffff', 'left', 900);
  DL.pill(18, 117, 258, 25, DL.C.orange, 'PUNCH LOW OR CLIMB OVER', '#10161c', 13.5);
};
