// Circular route map with gold bingo arc, RIMELINE right-column layout.
DL.drawMap = (a, b, w, h) => {
  const x = DL.x, S = DL.S;
  DL.panel(a, b, w, h);
  DL.txt('MAP - THE SLOT RUN', a + 14, b + 24, 13, '#ffffff', 'left', 900);
  DL.txt('GOLD = BINGO ARC', a + w - 14, b + 24, 11, DL.C.amber, 'right', 800);
  const cx = a + 86, cy = b + h / 2 + 16, r = Math.min(72, h / 2 - 22);
  x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fillStyle = '#12283f'; x.fill();
  x.strokeStyle = 'rgba(148,180,205,.5)'; x.lineWidth = 1.4; x.stroke();
  x.beginPath(); x.arc(cx, cy, r * 0.72, -0.4, 2.4);
  x.strokeStyle = DL.C.amber; x.lineWidth = 3; x.stroke();
  DL.txt('N', cx, cy - r + 16, 12, '#dfe9ee', 'center', 900);
  const px = (s) => cx - r + 12 + s.x * (r * 2 - 24);
  const py = (s) => cy - r + 16 + s.y * (r * 2 - 32);
  x.beginPath();
  DL.stops.forEach((s, i) => i ? x.lineTo(px(s), py(s)) : x.moveTo(px(s), py(s)));
  x.strokeStyle = DL.C.teal; x.lineWidth = 2; x.stroke();
  DL.stops.forEach((s, i) => {
    x.beginPath(); x.arc(px(s), py(s), i === DL.stopIndex ? 7 : 5, 0, 7);
    x.fillStyle = i === DL.stopIndex ? DL.C.amber : '#dfe9ee'; x.fill();
    DL.txt(String(i + 3), px(s), py(s) + 4, 9, '#10161c', 'center', 900);
  });
  DL.txt('RED MESA', cx - r + 8, cy - 8, 10, '#a9bfd2');
  DL.txt('KESTREL 27', cx - 6, cy + r - 8, 10, '#a9bfd2');
  const tx = a + 176;
  DL.txt(`RING ${S.ring} / ${S.rings}`, tx, b + 52, 12.5, '#ffffff', 'left', 800);
  DL.txt(`FILTER ${Math.round(S.filter)}% - ${DL.power()}% PWR`, tx, b + 72, 12, DL.C.amber, 'left', 800);
  DL.txt('DUST BAND', tx, b + 92, 11.5, '#dfe9ee');
  DL.txt('900-1,600 ft', tx, b + 108, 11.5, '#dfe9ee');
  DL.txt(`WALL ${DL.clock(S.dustEta)} - 14 kt`, tx, b + 128, 11.5, '#9fd8cb');
  DL.txt('HOME', tx, b + 150, 11, DL.C.mute);
  DL.txt('KESTREL RWY 27', tx, b + 166, 12.5, '#ffffff', 'left', 900);
};
