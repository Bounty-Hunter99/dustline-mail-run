// SCREEN 3/4 RESULT MAP (v21, atas kata wok: debrief ganti result map) —
// the flown route plotted on a parchment canyon map: outbound solid,
// return dashed, dust wall band punched through, numbered event pins
// locked to the same timeline/numbers as cover/landing/hangar
// (band in 02:10 filter 34, card 04:35 filter 58 power 68, punch 04:41,
// ridge 05:19 filter 81 power 57, sack 07:26 stall 52->48, final 09:05,
// touchdown 11:44 sink 212 centre 2.4). Score lines sum to 26,120.
DL.scoreLines = [
  ['Rings 8 threaded', 8000], ['Mail delivered 3 sacks', 1950],
  ['Chain x8 held', 6400], ['Dead centre x2', 700],
  ['Wall punched on time', 900], ['Landing on the marks', 1500],
  ['Gold time bonus', 6670],
];
DL.presetDebrief = () => Object.assign(DL.S, {
  filter: 81, fuel: 43, homeIn: 219, speed: 62, mail: 1, chain: 8, bank: 0,
});
DL.drawDebrief = () => {
  const x = DL.x, S = DL.S;
  const g = x.createLinearGradient(0, 0, 0, DL.H);
  g.addColorStop(0, '#101d30'); g.addColorStop(0.7, '#1c2436'); g.addColorStop(1, '#4a3423');
  x.fillStyle = g; x.fillRect(0, 0, DL.W, DL.H);
  x.fillStyle = 'rgba(122,84,58,.20)';
  x.beginPath(); x.moveTo(0, 720); x.lineTo(0, 668); x.lineTo(220, 640);
  x.lineTo(430, 668); x.lineTo(700, 636); x.lineTo(980, 666);
  x.lineTo(1280, 642); x.lineTo(1280, 720); x.closePath(); x.fill();
  DL.drawTopStrip();
  DL.txt(`RESULT MAP - SORTIE ${S.sortie}/9 - ${DL.sortieName().toUpperCase()}`,
    18, 66, 30, '#ffffff', 'left', 900);
  DL.txt('Kestrel Flat to Red Mesa and home - mail delivered - punch bought the clock',
    18, 90, 14, '#dfe9ee');
  DL.panel(1002, 34, 264, 64);
  DL.txt('LANDING GRADE', 1134, 52, 11.5, DL.C.mute, 'center', 800);
  DL.txt('A', 1036, 92, 38, DL.C.green, 'left', 900);
  DL.txt('812 / 1000', 1096, 78, 19, '#ffffff', 'left', 800);
  DL.txt('MEDAL - GOLD', 1096, 94, 11.5, DL.C.amber, 'left', 800);

  // ---- the map -------------------------------------------------------
  DL.panel(14, 104, 842, 486);
  const mx = 26, my = 116, mw = 818, mh = 462;
  x.save(); DL.rr(mx, my, mw, mh, 8); x.clip();
  const mg = x.createLinearGradient(mx, my, mx + mw, my + mh);
  mg.addColorStop(0, '#ecd3a0'); mg.addColorStop(0.55, '#dfb47c'); mg.addColorStop(1, '#c98d5a');
  x.fillStyle = mg; x.fillRect(mx, my, mw, mh);
  // graticule
  x.strokeStyle = 'rgba(122,74,48,.20)'; x.lineWidth = 1;
  for (let gx = mx + 68; gx < mx + mw; gx += 68) {
    x.beginPath(); x.moveTo(gx, my); x.lineTo(gx, my + mh); x.stroke();
  }
  for (let gy = my + 66; gy < my + mh; gy += 66) {
    x.beginPath(); x.moveTo(mx, gy); x.lineTo(mx + mw, gy); x.stroke();
  }
  // mesa masses with contour rings
  const mesa = (cx, cy, rx, ry, tone) => {
    for (let i = 3; i >= 1; i--) {
      x.beginPath(); x.ellipse(cx, cy, rx * i / 3, ry * i / 3, -0.25, 0, 7);
      x.fillStyle = tone; x.globalAlpha = 0.16 + (3 - i) * 0.13; x.fill();
      x.globalAlpha = 0.55; x.strokeStyle = 'rgba(122,74,48,.55)';
      x.lineWidth = 1.3; x.stroke(); x.globalAlpha = 1;
    }
  };
  mesa(180, 210, 150, 62, '#a86436');
  mesa(430, 170, 170, 58, '#9c5f34');
  mesa(730, 180, 150, 66, '#a86436');
  mesa(300, 520, 190, 58, '#9c5f34');
  mesa(760, 520, 170, 62, '#a86436');
  // canyon river + rail line along the floor
  x.strokeStyle = '#3f9db0'; x.lineWidth = 7; x.lineCap = 'round';
  x.beginPath(); x.moveTo(mx - 10, 548);
  x.bezierCurveTo(240, 512, 420, 566, 620, 530);
  x.bezierCurveTo(730, 512, 800, 540, mx + mw + 10, 522); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(mx - 10, 545);
  x.bezierCurveTo(240, 509, 420, 563, 620, 527);
  x.bezierCurveTo(730, 509, 800, 537, mx + mw + 10, 519); x.stroke();
  x.strokeStyle = '#6b4630'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(mx - 10, 574); x.lineTo(mx + mw + 10, 556); x.stroke();
  x.lineWidth = 2;
  for (let tx = mx + 14; tx < mx + mw; tx += 26) {
    const ty = 574 - (tx - mx) / mw * 18;
    x.beginPath(); x.moveTo(tx, ty - 5); x.lineTo(tx, ty + 5); x.stroke();
  }
  DL.txt('RED MESA FREIGHT', 560, 550, 10, '#6b4630', 'left', 900);
  // villages: dot clusters with names, place labels on the land
  const village = (vx, vy, name, align = 'left') => {
    for (let i = 0; i < 7; i++) {
      const px = vx + Math.sin(i * 2.7) * 16, py = vy + Math.cos(i * 1.9) * 9;
      x.fillStyle = i % 2 ? '#8a5a3c' : '#f7ecd4';
      x.fillRect(px - 3, py - 3, 6, 6);
      x.strokeStyle = 'rgba(90,58,32,.7)'; x.lineWidth = 0.8; x.strokeRect(px - 3, py - 3, 6, 6);
    }
    DL.txt(name, vx + (align === 'left' ? 22 : -22), vy + 4, 11, '#5d3a22', align, 900);
  };
  village(120, 270, 'Cold Creek');
  village(795, 205, 'Harrowmere', 'right');
  DL.txt('RED MESA', 748, 302, 11, '#5d3a22', 'left', 900);
  DL.txt('THE SLOT', 285, 238, 13, 'rgba(93,58,34,.75)', 'center', 900);
  DL.txt('DUSTLINE CANYON', 185, 198, 13, 'rgba(93,58,34,.55)', 'center', 900);
  // gold bingo arc around home
  x.setLineDash([9, 7]);
  x.beginPath(); x.arc(122, 502, 308, -1.25, 0.55);
  x.strokeStyle = '#b8860b'; x.lineWidth = 3.4; x.stroke(); x.setLineDash([]);
  DL.pill(300, 196, 132, 20, 'rgba(16,29,48,.92)', 'BINGO ARC 18 KG', DL.C.amber, 10.5);
  // dust wall band, hatched, route punches through it
  x.beginPath();
  x.moveTo(520, my - 6); x.lineTo(652, my - 6); x.lineTo(560, my + mh + 6);
  x.lineTo(428, my + mh + 6); x.closePath();
  x.fillStyle = 'rgba(255,122,40,.42)'; x.fill();
  x.save(); x.clip();
  x.strokeStyle = 'rgba(214,84,20,.35)'; x.lineWidth = 6;
  for (let hx = 380; hx < 760; hx += 36) {
    x.beginPath(); x.moveTo(hx, my + mh + 10); x.lineTo(hx + 150, my - 10); x.stroke();
  }
  x.restore();
  x.strokeStyle = 'rgba(214,84,20,.8)'; x.lineWidth = 2.4;
  x.beginPath(); x.moveTo(520, my); x.lineTo(428, my + mh); x.stroke();
  x.beginPath(); x.moveTo(652, my); x.lineTo(560, my + mh); x.stroke();
  DL.pill(492, 128, 196, 24, '#c2542a', 'DUST WALL 900-1,600 FT', '#ffffff', 12);

  // route: outbound solid green, return dashed cream, dark casing under both
  const out = [[122, 502], [215, 425], [330, 355], [470, 295], [600, 225], [715, 285]];
  const back = [[715, 285], [640, 430], [430, 478], [196, 532]];
  const trace = (pts, color, width, dash = []) => {
    x.beginPath();
    pts.forEach(([px, py], i) => {
      if (!i) { x.moveTo(px, py); return; }
      const [qx, qy] = pts[i - 1];
      x.quadraticCurveTo(qx, qy, (qx + px) / 2, (qy + py) / 2);
    });
    const [lx, ly] = pts[pts.length - 1]; x.lineTo(lx, ly);
    x.strokeStyle = color; x.lineWidth = width; x.lineCap = 'round';
    x.setLineDash(dash); x.stroke(); x.setLineDash([]);
  };
  trace(out, 'rgba(16,29,48,.85)', 9); trace(back, 'rgba(16,29,48,.85)', 9);
  trace(out, DL.C.green, 5);
  trace(back, '#f7ecd4', 5, [13, 9]);
  // 8 rings threaded along the outbound leg
  const ringPts = [[168, 462], [262, 392], [330, 355], [402, 322],
    [470, 295], [538, 258], [600, 225], [662, 248]];
  ringPts.forEach(([px, py], i) => {
    x.beginPath(); x.arc(px, py, 11, 0, 7);
    x.fillStyle = 'rgba(16,29,48,.9)'; x.fill();
    x.strokeStyle = i % 2 ? '#f7ecd4' : DL.C.orange; x.lineWidth = 3.4; x.stroke();
    DL.txt('✓', px, py + 4, 10, DL.C.green, 'center', 900);
  });
  DL.pill(238, 452, 168, 22, 'rgba(16,29,48,.92)', 'RINGS 8/8 - CHAIN x8', '#ffffff', 11.5);
  // drop zone star at the sack-away point
  x.save(); x.translate(715, 285); x.rotate(0.3);
  x.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 10 : 24, a = i / 10 * Math.PI * 2 - Math.PI / 2;
    i ? x.lineTo(Math.cos(a) * r, Math.sin(a) * r)
      : x.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  x.closePath(); x.fillStyle = DL.C.amber; x.fill();
  x.strokeStyle = '#7a4a10'; x.lineWidth = 2; x.stroke(); x.restore();
  // runway at home + parked plane at touchdown
  x.save(); x.translate(142, 512); x.rotate(-0.06);
  x.fillStyle = '#22303f'; x.fillRect(-72, -11, 144, 22);
  x.strokeStyle = '#f7ecd4'; x.lineWidth = 2; x.setLineDash([10, 8]);
  x.beginPath(); x.moveTo(-66, 0); x.lineTo(66, 0); x.stroke(); x.setLineDash([]);
  DL.txt('27', -58, 6, 15, '#f7ecd4', 'center', 900); x.restore();
  x.save(); x.translate(592, 444); x.rotate(2.62);
  x.fillStyle = '#f7ecd4'; x.fillRect(-26, -4, 52, 8);
  x.fillStyle = DL.C.orange; x.fillRect(-26, -4, 9, 8); x.fillRect(17, -4, 9, 8);
  x.beginPath(); x.ellipse(0, 3, 8, 15, 0, 0, 7); x.fillStyle = '#f7ecd4'; x.fill();
  x.beginPath(); x.arc(0, 9, 4.5, 0, 7); x.fillStyle = DL.C.orange; x.fill(); x.restore();

  // numbered event pins + callouts, timeline-locked
  const pin = (n, px, py, label, lx, ly, w, tone = DL.C.amber) => {
    x.strokeStyle = 'rgba(16,29,48,.75)'; x.lineWidth = 1.8;
    x.beginPath(); x.moveTo(px, py); x.lineTo(lx + w / 2, ly + 11); x.stroke();
    DL.pill(lx, ly, w, 22, 'rgba(16,29,48,.94)', label, '#ffffff', 11);
    x.beginPath(); x.arc(px, py, 13, 0, 7); x.fillStyle = tone; x.fill();
    x.strokeStyle = '#101d30'; x.lineWidth = 2.2; x.stroke();
    DL.txt(String(n), px, py + 5, 13, '#10161c', 'center', 900);
  };
  pin(1, 122, 502, '00:00 KESTREL FLAT - TAKEOFF', 40, 440, 218, DL.C.green);
  pin(2, 215, 425, '02:10 BAND IN - FILTER 34%', 52, 382, 204);
  pin(3, 330, 355, '04:35 SLOT - F58% PWR 68%', 196, 292, 198);
  pin(4, 470, 295, '04:41 PUNCH LOW - 38 S WALL', 392, 330, 214, DL.C.orange);
  pin(5, 600, 225, '05:19 RIDGE - F81% PWR 57%', 612, 168, 206);
  pin(6, 715, 285, '07:26 SACK AWAY - STALL 52→48', 606, 322, 232, DL.C.green);
  pin(7, 640, 430, '09:05 FINAL RWY 27 - CRAB 5°', 628, 452, 212);
  pin(8, 196, 532, '11:44 TD - SINK 212 - CTR 2.4 M', 238, 512, 228, DL.C.green);
  // compass, scale, legend
  x.beginPath(); x.arc(806, 152, 24, 0, 7);
  x.fillStyle = 'rgba(16,29,48,.92)'; x.fill();
  x.strokeStyle = DL.C.amber; x.lineWidth = 2; x.stroke();
  x.beginPath(); x.moveTo(806, 134); x.lineTo(812, 152); x.lineTo(806, 148);
  x.lineTo(800, 152); x.closePath(); x.fillStyle = DL.C.amber; x.fill();
  DL.txt('N', 806, 170, 12, '#ffffff', 'center', 900);
  DL.pill(40, 130, 292, 24, 'rgba(16,29,48,.94)',
    'KESTREL FLAT → RED MESA → HOME', '#ffffff', 12.5);
  x.fillStyle = '#101d30'; x.fillRect(700, 560, 60, 7);
  x.fillStyle = '#f7ecd4'; x.fillRect(760, 560, 60, 7);
  x.strokeStyle = '#101d30'; x.lineWidth = 1.4; x.strokeRect(700, 560, 120, 7);
  DL.txt('0', 700, 556, 10, '#5d3a22', 'center', 900);
  DL.txt('10 KM', 820, 556, 10, '#5d3a22', 'center', 900);
  x.restore();
  DL.rr(mx, my, mw, mh, 8);
  x.strokeStyle = 'rgba(255,194,61,.5)'; x.lineWidth = 1.6; x.stroke();

  // ---- right column: result numbers ----------------------------------
  DL.panel(870, 104, 396, 486);
  DL.txt('RESULT - SCORE BREAKDOWN', 886, 132, 13.5, '#ffffff', 'left', 900);
  DL.scoreLines.forEach(([label, v], i) => {
    const ry = 160 + i * 25;
    DL.txt(label, 886, ry, 13, '#e6eef4');
    DL.txt(DL.fmt(v), 1250, ry, 13, '#ffffff', 'right', 800);
    x.strokeStyle = 'rgba(148,180,205,.18)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(886, ry + 7); x.lineTo(1250, ry + 7); x.stroke();
  });
  const total = DL.scoreLines.reduce((a, [, v]) => a + v, 0);
  DL.pill(886, 338, 364, 30, DL.C.amber, `TOTAL SCORE ${DL.fmt(total)}`, '#10161c', 15);
  const stat = (sx, sy, head, big, sub, tone) => {
    DL.rr(sx, sy, 176, 62, 8); x.fillStyle = 'rgba(255,255,255,.06)'; x.fill();
    x.strokeStyle = 'rgba(148,180,205,.35)'; x.lineWidth = 1.1; x.stroke();
    DL.txt(head, sx + 12, sy + 20, 10.5, DL.C.mute, 'left', 800);
    DL.txt(big, sx + 12, sy + 44, 19, tone, 'left', 900);
    DL.txt(sub, sx + 12, sy + 59, 10.5, '#dfe9ee');
  };
  stat(886, 382, 'MAIL', '3 SACKS', 'delivered on time', DL.C.green);
  stat(1074, 382, 'FUEL HOME', '43 KG', 'bingo 18 - inside arc', '#ffffff');
  stat(886, 452, 'FILTER / POWER', '81% / 57%', 'punch cost, held home', DL.C.amber);
  stat(1074, 452, 'LANDING', '212 FPM', 'centre 2.4 m - float 148', '#ffffff');
  DL.txt('FEATS EARNED', 886, 536, 12, '#ffffff', 'left', 900);
  const feats = DL.earnedFeats().slice(0, 3);
  feats.forEach((f, i) =>
    DL.txt('✓ ' + f, 886, 552 + i * 16, 12, DL.C.green, 'left', 700));
  x.save(); x.translate(1158, 542); x.rotate(-0.12);
  x.strokeStyle = 'rgba(46,230,107,.9)'; x.lineWidth = 3;
  DL.rr(-82, -22, 164, 44, 8); x.stroke();
  x.lineWidth = 1.4; DL.rr(-75, -16, 150, 32, 6); x.stroke();
  DL.txt('SORTIE 3 - GOLD', 0, -1, 16, 'rgba(46,230,107,.95)', 'center', 900);
  DL.txt('812 / 1000 - MAIL ON TIME', 0, 14, 9, 'rgba(46,230,107,.85)', 'center', 800);
  x.restore();
  ['#ffc23d', '#d8dee4', '#e08a4c'].forEach((c, i) => {
    const mx2 = 1114 + i * 44;
    x.beginPath(); x.arc(mx2, 578, 10, 0, 7); x.fillStyle = c; x.fill();
    DL.txt('★', mx2, 582, 10, '#7a4a10', 'center', 900);
  });

  // quote bar with the sortie photo strip
  DL.panel(14, 602, 1252, 62);
  DL.txt('MARA VOSS: "You punched while the filter was cheap.', 30, 628, 14, '#ffffff', 'left', 800);
  DL.txt('That is the whole job."', 30, 648, 14, '#ffffff', 'left', 800);
  DL.txt('ENTER hangar - R fly it again - H turnaround', 330, 648, 12, DL.C.mute);
  DL.drawPhotoStrip(716, 606);
  DL.pill(1120, 620, 128, 28, DL.C.amber, 'SCORE ' + DL.fmt(total), '#10161c', 13);
};
