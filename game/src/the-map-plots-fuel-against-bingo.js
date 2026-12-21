// Cover map as a real parchment terrain chart, same family as the
// result map: canyon contours, river, rail, dust-wall band, gold
// bingo arc around home, travelled route solid, route ahead dashed.
DL.drawMap = (a, b, w, h) => {
  const x = DL.x, S = DL.S;
  DL.panel(a, b, w, h);
  DL.txt('MAP - THE SLOT RUN', a + 14, b + 24, 13, '#ffffff', 'left', 900);
  DL.txt('GOLD = BINGO ARC', a + w - 14, b + 24, 11, DL.C.amber, 'right', 800);

  const mx = a + 10, my = b + 34, mw = w - 20, mh = h - 54;
  const px = (s) => mx + 14 + s.x * (mw - 28);
  const py = (s) => my + 10 + s.y * (mh - 34);

  x.save();
  DL.rr(mx, my, mw, mh, 8); x.clip();
  const grad = x.createLinearGradient(mx, my, mx + mw, my + mh);
  grad.addColorStop(0, '#eccd97'); grad.addColorStop(0.55, '#dfb377');
  grad.addColorStop(1, '#d29e5f');
  x.fillStyle = grad; x.fillRect(mx, my, mw, mh);

  // Graticule.
  x.strokeStyle = 'rgba(122,82,40,.28)'; x.lineWidth = 1;
  for (let i = 1; i < 6; i++) {
    x.beginPath(); x.moveTo(mx + (mw / 6) * i, my);
    x.lineTo(mx + (mw / 6) * i, my + mh); x.stroke();
    x.beginPath(); x.moveTo(mx, my + (mh / 4) * i);
    x.lineTo(mx + mw, my + (mh / 4) * i); x.stroke();
  }

  // Mesa contours, top-left and bottom-right.
  x.strokeStyle = 'rgba(146,94,44,.55)';
  [[mx + 52, my + 34, 58, 20], [mx + 52, my + 34, 42, 14],
   [mx + 52, my + 34, 26, 8], [mx + mw - 44, my + mh - 30, 52, 17],
   [mx + mw - 44, my + mh - 30, 36, 11]].forEach(([cx, cy, rx, ry]) => {
    x.beginPath(); x.ellipse(cx, cy, rx, ry, -0.25, 0, 7); x.stroke();
  });
  DL.txt('DUSTLINE CANYON', mx + 14, my + 20, 9, 'rgba(101,62,28,.85)', 'left', 900);

  // River threading the canyon floor.
  x.beginPath();
  x.moveTo(mx - 4, my + mh - 26);
  x.bezierCurveTo(mx + mw * 0.3, my + mh - 44, mx + mw * 0.55, my + mh - 12,
    mx + mw + 4, my + mh - 34);
  x.strokeStyle = 'rgba(57,150,160,.75)'; x.lineWidth = 3; x.stroke();

  // Red Mesa Freight rail along the bottom.
  x.beginPath();
  x.moveTo(mx - 4, my + mh - 14); x.lineTo(mx + mw + 4, my + mh - 20);
  x.strokeStyle = 'rgba(74,48,28,.8)'; x.lineWidth = 2;
  x.setLineDash([7, 5]); x.stroke(); x.setLineDash([]);

  // Dust-wall band ahead of The Slot, hatched orange.
  const wallX = mx + mw * 0.63, wallW = mw * 0.17;
  x.save();
  x.translate(wallX + wallW / 2, my + mh / 2); x.rotate(0.32);
  x.fillStyle = 'rgba(232,110,36,.58)';
  x.fillRect(-wallW / 2, -mh * 0.72, wallW, mh * 1.44);
  x.strokeStyle = 'rgba(180,64,14,.8)'; x.lineWidth = 2.4;
  for (let i = -8; i < 9; i++) {
    x.beginPath(); x.moveTo(-wallW / 2, i * 14);
    x.lineTo(wallW / 2, i * 14 + 16); x.stroke();
  }
  x.restore();

  // Gold bingo arc around home (Kestrel Flat).
  const home = DL.stops[0];
  x.beginPath(); x.arc(px(home), py(home), 62, -1.25, 0.55);
  x.strokeStyle = DL.C.amber; x.lineWidth = 3;
  x.setLineDash([6, 4]); x.stroke(); x.setLineDash([]);
  DL.txt('BINGO 18 KG', mx + 12, my + 58, 9, '#8a5a10', 'left', 900);

  // Route: dark casing, travelled leg solid green, ahead dashed cream.
  const route = (from, to) => {
    x.beginPath();
    for (let i = from; i <= to; i++) {
      const s = DL.stops[i];
      i === from ? x.moveTo(px(s), py(s)) : x.lineTo(px(s), py(s));
    }
  };
  route(0, DL.stops.length - 1);
  x.strokeStyle = 'rgba(46,32,18,.85)'; x.lineWidth = 5; x.stroke();
  route(0, DL.stopIndex);
  x.strokeStyle = '#1e9e52'; x.lineWidth = 3; x.stroke();
  route(DL.stopIndex, DL.stops.length - 1);
  x.strokeStyle = '#fff6df'; x.lineWidth = 2.4;
  x.setLineDash([5, 4]); x.stroke(); x.setLineDash([]);

  // Stop pins: home runway, done checks, current plane, ahead dots.
  DL.stops.forEach((s, i) => {
    const cx = px(s), cy = py(s);
    if (i === DL.stopIndex) {
      x.beginPath(); x.arc(cx, cy, 11, 0, 7);
      x.fillStyle = DL.C.amber; x.fill();
      x.strokeStyle = '#5c3a10'; x.lineWidth = 2; x.stroke();
      DL.txt('✈', cx, cy + 6, 16, '#3a2408', 'center', 900);
    } else {
      x.beginPath(); x.arc(cx, cy, 7, 0, 7);
      x.fillStyle = i < DL.stopIndex ? '#1e9e52' : '#f7ecd4'; x.fill();
      x.strokeStyle = '#5c3a10'; x.lineWidth = 1.6; x.stroke();
      DL.txt(i < DL.stopIndex ? '✓' : String(i + 1), cx, cy + 3.5, 9,
        i < DL.stopIndex ? '#ffffff' : '#5c3a10', 'center', 900);
    }
  });
  DL.txt('KESTREL 27', px(DL.stops[0]) - 8, py(DL.stops[0]) + 20, 9.5, '#4a2f14', 'left', 900);
  DL.txt('RED MESA', px(DL.stops[1]) - 66, py(DL.stops[1]) + 4, 9.5, '#4a2f14', 'left', 900);
  DL.txt('THE SLOT - YOU', px(DL.stops[2]) - 58, py(DL.stops[2]) - 16, 9.5, '#4a2f14', 'left', 900);
  DL.txt('HARROWMERE', px(DL.stops[4]) - 84, py(DL.stops[4]) - 14, 9.5, '#4a2f14', 'left', 900);

  // Wall label + compass + scale.
  DL.pill(mx + mw - 122, my + mh - 54, 110, 18, 'rgba(16,29,48,.92)',
    `DUST WALL ${DL.clock(S.dustEta)}`, '#ffb37a', 10);
  x.beginPath(); x.arc(mx + mw - 16, my + 42, 11, 0, 7);
  x.fillStyle = 'rgba(16,29,48,.92)'; x.fill();
  DL.txt('N', mx + mw - 16, my + 46, 11, '#f7ecd4', 'center', 900);
  x.strokeStyle = '#4a2f14'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(mx + mw - 58, my + mh - 8);
  x.lineTo(mx + mw - 14, my + mh - 10); x.stroke();
  DL.txt('10 KM', mx + mw - 36, my + mh - 26, 8.5, '#4a2f14', 'center', 900);

  x.restore();
  DL.rr(mx, my, mw, mh, 8);
  x.strokeStyle = 'rgba(90,58,26,.8)'; x.lineWidth = 1.6; x.stroke();

  // Causal strip under the chart, same numbers as the panels.
  DL.txt(`RING ${S.ring}/${S.rings} · FILTER ${Math.round(S.filter)}% · ${DL.power()}% PWR · WALL ${DL.clock(S.dustEta)}`,
    a + w / 2, b + h - 6, 10.5, '#dfe9ee', 'center', 800);
};
