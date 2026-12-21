// One 1280x720 canvas. FLAT VECTOR art drawn in code, RIMELINE class.
// v16 detail pass: strata-banded mesas, river, tree/cactus clusters,
// lit villages, birds/clouds/sun glow and a hero with ribbed wings,
// rivets, prop blur, exhaust, nav lights and a ground shadow. Zoning
// and every causal number are unchanged from v15.
DL.cv = document.getElementById('c');
DL.x = DL.cv.getContext('2d');
DL.shade = (a) => { DL.x.fillStyle = `rgba(6,12,22,${a})`; DL.x.fillRect(0, 0, DL.W, DL.H); };

const FAR_MESA = [[0, 400], [120, 300], [300, 300], [380, 360], [560, 300],
  [760, 300], [860, 370], [1040, 310], [1280, 340], [1280, 560], [0, 560]];
const NEAR_MESA = [[0, 460], [180, 372], [360, 372], [470, 430], [680, 378],
  [900, 378], [1010, 440], [1280, 410], [1280, 600], [0, 600]];

// Layered living desert: dusk sky, sun glow, strata mesas, river ground.
DL.drawDesert = (groundY = 470) => {
  const x = DL.x;
  const g = x.createLinearGradient(0, 0, 0, DL.H);
  g.addColorStop(0, '#16283f'); g.addColorStop(0.34, '#5d7d99');
  g.addColorStop(0.58, '#d9b48c'); g.addColorStop(0.72, '#f2c184');
  g.addColorStop(1, '#8a5a3c');
  x.fillStyle = g; x.fillRect(0, 0, DL.W, DL.H);
  x.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 70; i++) x.fillRect((i * 173) % 1280, 26 + (i * 53) % 150, 2, 2);
  DL.drawCloud(300, 112, 0.8, 'rgba(232,238,246,.55)');
  DL.drawCloud(860, 92, 0.65, 'rgba(232,238,246,.45)');
  DL.drawCloud(620, 150, 0.55, 'rgba(247,236,212,.4)');
  DL.drawSunGlow(468, 268);
  DL.drawBirds(452, 168, 7, 0.9);
  DL.drawBirds(806, 132, 5, 0.7);
  const mesa = (pts, fill) => { x.beginPath(); pts.forEach(([a, b], i) =>
    i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fillStyle = fill; x.fill(); };
  mesa(FAR_MESA, '#4a6482');
  DL.drawStrata(FAR_MESA, 298, 478,
    ['rgba(90,118,150,.34)', 'rgba(62,88,116,.34)', 'rgba(112,138,168,.28)',
     'rgba(74,100,132,.34)']);
  mesa(NEAR_MESA, '#33506e');
  DL.drawStrata(NEAR_MESA, 370, 520,
    ['rgba(122,84,58,.32)', 'rgba(70,96,128,.36)', 'rgba(150,104,66,.27)',
     'rgba(52,78,108,.36)', 'rgba(110,76,52,.3)']);
  x.fillStyle = '#e8d9bd';
  [[120, 300, 180], [560, 300, 200], [1040, 310, 150], [180, 372, 180], [680, 378, 220]]
    .forEach(([a, b, w]) => x.fillRect(a, b, w, 7));
  x.strokeStyle = 'rgba(255,205,140,.65)'; x.lineWidth = 3; x.lineCap = 'round';
  [[300, 300, 380, 360], [760, 300, 860, 370], [360, 372, 470, 430],
   [900, 378, 1010, 440]].forEach(([a, b, c, d]) => {
    x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke();
  });
  DL.drawTreeCluster(196, 376, 4, 0.62);
  DL.drawTreeCluster(712, 382, 5, 0.66);
  DL.drawTreeCluster(1068, 346, 3, 0.55);
  DL.drawTreeCluster(596, 304, 3, 0.5);
  const gg = x.createLinearGradient(0, groundY, 0, DL.H);
  gg.addColorStop(0, '#d69c64'); gg.addColorStop(1, '#a06a3e');
  x.fillStyle = gg; x.fillRect(0, groundY, DL.W, DL.H - groundY);
  x.fillStyle = '#b87a4c';
  for (let i = 0; i < 26; i++) x.fillRect((i * 211) % 1280, groundY + 14 + (i * 37) % 90, 34, 5);
  DL.drawRiver(groundY);
  x.fillStyle = '#8a5a3c';
  for (let i = 0; i < 18; i++) { x.beginPath();
    x.ellipse((i * 157 + 40) % 1280, groundY + 22 + (i * 43) % 84, 13, 6, 0, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(214,170,96,.8)'; x.lineWidth = 1.8;
  for (let i = 0; i < 90; i++) {
    const px = DL.rand(i * 13 + 4) * 1280;
    const py = groundY + 12 + DL.rand(i * 17) * 104;
    x.beginPath(); x.moveTo(px, py);
    x.quadraticCurveTo(px + 3, py - 6, px + 7, py - 9); x.stroke();
    x.beginPath(); x.moveTo(px, py);
    x.quadraticCurveTo(px - 3, py - 6, px - 6, py - 8); x.stroke();
  }
  x.fillStyle = 'rgba(70,90,52,.75)';
  for (let i = 0; i < 26; i++) {
    const px = DL.rand(i * 19 + 8) * 1280;
    const py = groundY + 16 + DL.rand(i * 23) * 96;
    x.beginPath(); x.ellipse(px, py, 11 + DL.rand(i) * 9, 5.5, 0, 0, 7); x.fill();
  }
  const dg = x.createLinearGradient(760, 0, 1080, 0);
  dg.addColorStop(0, 'rgba(255,150,60,0)'); dg.addColorStop(1, 'rgba(255,130,50,.40)');
  x.fillStyle = dg; x.fillRect(760, 90, 320, groundY - 60);
  DL.drawDustStreamers(groundY);
  DL.drawCacti(groundY);
};
DL.drawCacti = (gy) => {
  [[70, gy + 66, 1], [210, gy + 92, 0.8], [360, gy + 58, 0.65], [900, gy + 74, 0.9],
   [1040, gy + 56, 0.7], [1180, gy + 88, 1.05], [520, gy + 100, 0.6], [760, gy + 104, 0.55],
   [150, gy + 44, 0.5], [660, gy + 52, 0.48], [1120, gy + 40, 0.45]]
    .forEach(([a, b, s]) => DL.drawCactusRich(a, b, s));
  DL.drawTreeCluster(430, gy + 40, 3, 0.72);
  DL.drawTreeCluster(830, gy + 44, 3, 0.66);
};
// Lit village: varied roofs, chimneys with smoke, church tower, water
// tower, string lights between houses and warm window glow.
DL.drawVillage = (a, b, s = 1) => {
  const x = DL.x, t = DL.S.t;
  const roofs = ['#4a2e22', '#6e3a26', '#37424e', '#7a4a30', '#4a2e22', '#5c3626'];
  const walls = ['#8a5a3c', '#a06a44', '#7a4a30', '#96603c', '#8a5a3c', '#a8744c'];
  for (let i = 0; i < 6; i++) {
    const hx = a + i * 44 * s, hh = (22 + (i % 3) * 8) * s;
    x.fillStyle = 'rgba(60,34,18,.3)';
    x.beginPath(); x.ellipse(hx + 20 * s, b + 2, 24 * s, 4 * s, 0, 0, 7); x.fill();
    x.fillStyle = walls[i]; x.fillRect(hx, b - hh, 36 * s, hh);
    x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(hx, b - hh, 36 * s, 4 * s);
    x.beginPath(); x.moveTo(hx - 4 * s, b - hh); x.lineTo(hx + 18 * s, b - hh - 13 * s);
    x.lineTo(hx + 40 * s, b - hh); x.closePath(); x.fillStyle = roofs[i]; x.fill();
    if (i % 2 === 0) {
      x.fillStyle = '#5c4a3c'; x.fillRect(hx + 26 * s, b - hh - 14 * s, 7 * s, 12 * s);
      for (let k = 0; k < 3; k++) {
        const u = ((t * 0.24 + k / 3 + i * 0.17) % 1);
        x.beginPath();
        x.arc(hx + 30 * s + u * 16 * s, b - hh - (18 + u * 26) * s,
          (3.5 + u * 6) * s, 0, 7);
        x.fillStyle = `rgba(240,238,232,${0.5 * (1 - u)})`; x.fill();
      }
    }
    x.fillStyle = '#3a2618'; x.fillRect(hx + 15 * s, b - 13 * s, 8 * s, 13 * s);
    [[7, 8], [23, 8]].forEach(([dx, dy]) => {
      DL.glowDot(hx + (dx + 3.5) * s, b - hh + (dy + 3.5) * s, 2.6 * s,
        'rgba(255,205,120,.85)', 2.6);
      x.fillStyle = '#ffd98a'; x.fillRect(hx + dx * s, b - hh + dy * s, 7 * s, 7 * s);
      x.strokeStyle = 'rgba(58,38,24,.8)'; x.lineWidth = 1.1 * s;
      x.beginPath();
      x.moveTo(hx + (dx + 3.5) * s, b - hh + dy * s);
      x.lineTo(hx + (dx + 3.5) * s, b - hh + (dy + 7) * s);
      x.moveTo(hx + dx * s, b - hh + (dy + 3.5) * s);
      x.lineTo(hx + (dx + 7) * s, b - hh + (dy + 3.5) * s); x.stroke();
    });
  }
  const cx = a + 118 * s;
  x.fillStyle = '#96603c'; x.fillRect(cx, b - 58 * s, 22 * s, 58 * s);
  x.beginPath(); x.moveTo(cx - 4 * s, b - 58 * s); x.lineTo(cx + 11 * s, b - 92 * s);
  x.lineTo(cx + 26 * s, b - 58 * s); x.closePath(); x.fillStyle = '#37424e'; x.fill();
  x.strokeStyle = '#f7ecd4'; x.lineWidth = 2 * s;
  x.beginPath(); x.moveTo(cx + 11 * s, b - 102 * s); x.lineTo(cx + 11 * s, b - 90 * s);
  x.moveTo(cx + 6 * s, b - 97 * s); x.lineTo(cx + 16 * s, b - 97 * s); x.stroke();
  DL.glowDot(cx + 11 * s, b - 44 * s, 3.4 * s, 'rgba(255,205,120,.9)', 2.8);
  x.fillStyle = '#ffd98a'; x.fillRect(cx + 7 * s, b - 50 * s, 8 * s, 12 * s);
  const wx = a + 268 * s;
  x.strokeStyle = '#5c4632'; x.lineWidth = 3 * s;
  x.beginPath();
  x.moveTo(wx - 13 * s, b); x.lineTo(wx - 8 * s, b - 40 * s);
  x.moveTo(wx + 13 * s, b); x.lineTo(wx + 8 * s, b - 40 * s);
  x.moveTo(wx - 11 * s, b - 18 * s); x.lineTo(wx + 11 * s, b - 18 * s); x.stroke();
  DL.rr(wx - 17 * s, b - 66 * s, 34 * s, 28 * s, 6 * s);
  x.fillStyle = '#7a5230'; x.fill();
  x.beginPath(); x.moveTo(wx - 19 * s, b - 66 * s); x.lineTo(wx, b - 80 * s);
  x.lineTo(wx + 19 * s, b - 66 * s); x.closePath(); x.fillStyle = '#4a2e22'; x.fill();
  DL.txt('DS-16', wx, b - 48 * s, 7.5 * s, '#f7ecd4', 'center', 900);
  DL.drawStringLights(a + 18 * s, b - 34 * s, a + 240 * s, b - 38 * s, 13 * s, 11);
};
// HERO: front-view biplane, whole, centre frame — RIMELINE hero position.
// v16: ribbed + riveted wings, dust-caked leading edges, prop blur disc
// with rotating streaks, exhaust puffs, nav-light glow, scarf flutter.
DL.drawHero = (cx, cy, s = 1, bankDeg = 0) => {
  const x = DL.x, t = DL.S.t;
  x.fillStyle = 'rgba(70,40,20,.34)';
  x.beginPath(); x.ellipse(cx + 14, cy + 152 * s, 210 * s, 17 * s, 0, 0, 7); x.fill();
  x.fillStyle = 'rgba(70,40,20,.22)';
  x.beginPath(); x.ellipse(cx + 14, cy + 152 * s, 150 * s, 12 * s, 0, 0, 7); x.fill();
  x.save(); x.translate(cx, cy); x.rotate(bankDeg * Math.PI / 180);
  x.scale(s, s);
  // v19: no detached tail peek — in v18 it floated over the ring and
  // read as a broken part. Front hero stays whole and upright.
  const wing = (y, half, h, label) => {
    DL.rr(-half, y, half * 2, h, h / 2); x.fillStyle = '#f3e3c2'; x.fill();
    x.strokeStyle = '#8a6a4a'; x.lineWidth = 2; x.stroke();
    x.strokeStyle = 'rgba(160,124,84,.55)'; x.lineWidth = 1.4;
    for (let rx = -half + 26; rx < half - 12; rx += 24) {
      x.beginPath(); x.moveTo(rx, y + 3); x.lineTo(rx, y + h - 3); x.stroke();
    }
    x.strokeStyle = 'rgba(120,88,54,.7)';
    x.beginPath(); x.moveTo(-half + 8, y + h - 6); x.lineTo(half - 8, y + h - 6); x.stroke();
    x.fillStyle = 'rgba(90,64,40,.75)';
    for (let rx = -half + 18; rx < half - 8; rx += 24) {
      x.beginPath(); x.arc(rx, y + 5, 1.5, 0, 7); x.fill();
    }
    x.fillStyle = '#ff7a3c';
    x.fillRect(-half, y, 34, h); x.fillRect(half - 34, y, 34, h);
    x.fillStyle = 'rgba(255,255,255,.28)';
    x.fillRect(-half, y, 34, 5); x.fillRect(half - 34, y, 34, 5);
    for (let i = 0; i < 34; i++) {
      const px = -half + 14 + i * (half * 2 - 28) / 34;
      // v18: coating thickens toward the dust-wall (+x) side
      const clump = (3 + DL.rand(i * 7 + half) * 6) * (0.55 + (px / half + 1) * 0.85);
      x.fillStyle = `rgba(196,124,62,${0.55 + DL.rand(i + half) * 0.4})`;
      x.beginPath(); x.ellipse(px, y + 3.5, 8, clump * 0.55, 0, 0, 7); x.fill();
      x.fillStyle = 'rgba(214,150,84,.5)';
      x.fillRect(px - 2, y + 5, 4, 5 + DL.rand(i * 3) * 8);
    }
    if (label) label();
  };
  x.fillStyle = '#e8d3ac'; x.fillRect(-88, 66, 176, 15);
  x.fillStyle = '#ff7a3c'; x.fillRect(-88, 66, 26, 15); x.fillRect(62, 66, 26, 15);
  x.strokeStyle = 'rgba(140,104,66,.7)'; x.lineWidth = 1.4;
  x.beginPath(); x.moveTo(-88, 76); x.lineTo(88, 76); x.stroke();
  wing(38, 196, 24);
  x.strokeStyle = 'rgba(70,54,38,.55)'; x.lineWidth = 1.6;
  [-150, -70, 70, 150].forEach((sx) => {
    x.beginPath(); x.moveTo(sx, -38); x.lineTo(-sx * 0.4, 40); x.stroke();
  });
  x.strokeStyle = '#5a4632'; x.lineWidth = 5;
  [-150, -70, 70, 150].forEach((sx) => {
    x.beginPath(); x.moveTo(sx, -38); x.lineTo(sx * 0.92, 40); x.stroke();
    x.fillStyle = '#37424e';
    x.beginPath(); x.arc(sx, -38, 3.4, 0, 7); x.fill();
    x.beginPath(); x.arc(sx * 0.92, 40, 3.4, 0, 7); x.fill();
  });
  wing(-62, 238, 27, () => {
    DL.txt('DUST RUNNER', -150, -42, 15, '#7a4a26', 'center', 900);
    DL.txt('C-DUST', 148, -42, 17, '#37424e', 'center', 900);
  });
  DL.glowDot(-238, -48, 4.5, 'rgba(255,70,50,.95)', 3.6);
  DL.glowDot(238, -48, 4.5, 'rgba(46,230,107,.95)', 3.6);
  x.beginPath(); x.moveTo(0, -60);
  x.bezierCurveTo(58, -52, 66, 4, 50, 60); x.bezierCurveTo(38, 96, 16, 114, 0, 114);
  x.bezierCurveTo(-16, 114, -38, 96, -50, 60); x.bezierCurveTo(-66, 4, -58, -52, 0, -60);
  x.fillStyle = '#f7ecd4'; x.fill(); x.strokeStyle = '#8a6a4a'; x.lineWidth = 2; x.stroke();
  x.save(); x.clip();
  x.fillStyle = 'rgba(214,170,110,.35)'; x.fillRect(18, -60, 50, 180);
  x.strokeStyle = 'rgba(150,112,70,.6)'; x.lineWidth = 1.4;
  [-34, 2, 62, 88].forEach((py) => {
    x.beginPath(); x.moveTo(-66, py); x.quadraticCurveTo(0, py + 9, 66, py); x.stroke();
  });
  x.fillStyle = 'rgba(90,64,40,.7)';
  for (let i = 0; i < 9; i++) {
    x.beginPath(); x.arc(-44 + i * 11, 60, 1.5, 0, 7); x.fill();
    x.beginPath(); x.arc(-40 + i * 10, 90, 1.5, 0, 7); x.fill();
  }
  x.fillStyle = '#15917b'; x.fillRect(-52, 34, 104, 11);
  x.fillStyle = '#ff7a3c'; x.fillRect(-52, 47, 104, 6);
  x.fillStyle = 'rgba(196,124,62,.55)';
  x.beginPath(); x.ellipse(0, 108, 44, 15, 0, 0, 7); x.fill();
  x.restore();
  [-46, 46].forEach((ex) => {
    x.fillStyle = '#4a3a2c'; x.fillRect(ex - 4, 56, 8, 20);
    for (let k = 0; k < 4; k++) {
      const u = ((t * 1.5 + k / 4 + (ex > 0 ? 0.3 : 0)) % 1);
      x.beginPath();
      x.arc(ex + Math.sign(ex) * u * 30, 82 + u * 42, 4 + u * 10, 0, 7);
      x.fillStyle = `rgba(120,110,100,${0.4 * (1 - u)})`; x.fill();
    }
  });
  x.beginPath(); x.ellipse(0, -14, 34, 38, 0, 0, 7);
  x.fillStyle = '#274b63'; x.fill(); x.strokeStyle = '#f7ecd4'; x.lineWidth = 3; x.stroke();
  x.beginPath(); x.ellipse(-11, -30, 12, 20, 0.5, 0, 7);
  x.fillStyle = 'rgba(180,220,240,.4)'; x.fill();
  const scarf = Math.sin(t * 11) * 5;
  x.strokeStyle = '#ff7a3c'; x.lineWidth = 6; x.lineCap = 'round';
  x.beginPath(); x.moveTo(9, -12);
  x.quadraticCurveTo(30, -8 + scarf, 46, -16 + scarf * 1.6); x.stroke();
  x.beginPath(); x.arc(0, -24, 13, 0, 7); x.fillStyle = '#e8b48a'; x.fill();
  x.fillStyle = '#5a3a26'; x.fillRect(-12, -40, 24, 8);
  x.fillStyle = '#f2f2f2'; x.fillRect(-11, -30, 22, 5);
  x.fillStyle = '#274b63'; x.fillRect(-10, -30, 8, 5); x.fillRect(2, -30, 8, 5);
  x.fillStyle = 'rgba(255,255,255,.85)'; x.fillRect(-8, -29, 3, 2); x.fillRect(4, -29, 3, 2);
  x.beginPath(); x.ellipse(0, 66, 23, 60, 0, 0, 7);
  x.fillStyle = 'rgba(90,68,48,.18)'; x.fill();
  x.strokeStyle = 'rgba(120,92,62,.5)'; x.lineWidth = 2;
  x.beginPath(); x.ellipse(0, 66, 23, 60, 0, 0, 7); x.stroke();
  for (let i = 0; i < 3; i++) {
    const a = t * 22 + i * Math.PI * 2 / 3;
    x.strokeStyle = 'rgba(70,52,38,.38)'; x.lineWidth = 7; x.lineCap = 'round';
    x.beginPath(); x.moveTo(0, 66);
    x.lineTo(Math.sin(a) * 20, 66 + Math.cos(a) * 54); x.stroke();
  }
  x.beginPath(); x.arc(0, 66, 15, 0, 7); x.fillStyle = '#ff7a3c'; x.fill();
  x.beginPath(); x.arc(-4, 61, 5, 0, 7); x.fillStyle = 'rgba(255,255,255,.5)'; x.fill();
  x.beginPath(); x.arc(0, 66, 6, 0, 7); x.fillStyle = '#37424e'; x.fill();
  // v18: intake scoop beside the cowl, visibly caked — filter state on hero
  DL.rr(38, 78, 40, 26, 7); x.fillStyle = '#37424e'; x.fill();
  x.strokeStyle = '#f7ecd4'; x.lineWidth = 1.6; x.stroke();
  for (let i = 0; i < 12; i++) {
    x.fillStyle = `rgba(214,140,70,${0.65 + DL.rand(i * 3) * 0.35})`;
    x.beginPath();
    x.ellipse(43 + DL.rand(i * 7) * 30, 82 + DL.rand(i * 11) * 18,
      5 + DL.rand(i) * 5, 3.4, 0, 0, 7); x.fill();
  }
  x.strokeStyle = 'rgba(247,236,212,.85)'; x.lineWidth = 1.6;
  x.beginPath(); x.moveTo(78, 90); x.lineTo(104, 94); x.stroke();
  DL.rr(104, 84, 108, 24, 6); x.fillStyle = 'rgba(122,46,30,.94)'; x.fill();
  DL.txt(`FILTER ${Math.round(DL.S.filter)}% CAKED`, 158, 100, 11.5, '#ffe2c4', 'center', 900);
  x.strokeStyle = '#37424e'; x.lineWidth = 6;
  x.beginPath(); x.moveTo(-24, 96); x.lineTo(-62, 132); x.moveTo(24, 96); x.lineTo(62, 132); x.stroke();
  x.beginPath(); x.moveTo(-62, 132); x.lineTo(62, 132); x.lineWidth = 4; x.stroke();
  [-62, 62].forEach((wx) => {
    x.beginPath(); x.arc(wx, 138, 17, 0, 7); x.fillStyle = '#232a30'; x.fill();
    x.strokeStyle = 'rgba(200,210,218,.5)'; x.lineWidth = 2;
    x.beginPath(); x.arc(wx, 138, 12, 0, 7); x.stroke();
    x.beginPath(); x.arc(wx, 138, 7, 0, 7); x.fillStyle = '#c9d4dc'; x.fill();
    x.fillStyle = '#ff7a3c'; x.fillRect(wx - 17, 122, 34, 6);
  });
  const sway = Math.sin(t * 2.2) * 4;
  x.strokeStyle = '#5a4632'; x.lineWidth = 4;
  x.beginPath(); x.moveTo(-104, 60); x.lineTo(-104 + sway, 78); x.stroke();
  DL.rr(-126 + sway, 78, 44, 36, 8); x.fillStyle = '#b07a44'; x.fill();
  x.strokeStyle = '#7a4a26'; x.lineWidth = 2; x.stroke();
  x.beginPath(); x.moveTo(-126 + sway, 90); x.lineTo(-82 + sway, 90); x.stroke();
  DL.txt('MAIL', -104 + sway, 105, 11, '#fff3da', 'center', 900);
  x.restore();
};
// Side-profile plane for the hangar, same livery, v16 surface detail.
DL.drawSidePlane = (cx, cy, s = 1) => {
  const x = DL.x; x.save(); x.translate(cx, cy); x.scale(s, s);
  x.beginPath();
  x.moveTo(-210, 10); x.bezierCurveTo(-215, -38, -120, -52, -20, -50);
  x.bezierCurveTo(90, -48, 180, -30, 212, 2); x.bezierCurveTo(220, 26, 160, 44, 60, 46);
  x.bezierCurveTo(-80, 48, -205, 42, -210, 10);
  x.fillStyle = '#f7ecd4'; x.fill(); x.strokeStyle = '#8a6a4a'; x.lineWidth = 2; x.stroke();
  x.save(); x.clip();
  x.fillStyle = 'rgba(214,170,110,.3)'; x.fillRect(-220, 14, 440, 40);
  x.strokeStyle = 'rgba(150,112,70,.55)'; x.lineWidth = 1.4;
  [-160, -96, 132, 172].forEach((px) => {
    x.beginPath(); x.moveTo(px, -52); x.lineTo(px, 48); x.stroke();
  });
  x.fillStyle = 'rgba(90,64,40,.7)';
  for (let i = 0; i < 22; i++) {
    x.beginPath(); x.arc(-196 + i * 19, 18, 1.5, 0, 7); x.fill();
  }
  x.fillStyle = '#15917b'; x.fillRect(-206, 22, 410, 10);
  x.fillStyle = '#ff7a3c'; x.fillRect(-206, 34, 410, 6);
  x.fillStyle = 'rgba(196,124,62,.5)';
  x.beginPath(); x.ellipse(120, 44, 90, 12, 0, 0, 7); x.fill();
  x.restore();
  DL.rr(122, -34, 40, 66, 7); x.strokeStyle = 'rgba(120,88,54,.85)';
  x.lineWidth = 2; x.stroke();
  x.fillStyle = '#37424e'; x.fillRect(150, -2, 9, 4);
  x.fillStyle = '#8a6a4a'; x.fillRect(126, 40, 32, 5); x.fillRect(132, 52, 26, 5);
  x.fillStyle = '#4a3a2c'; x.fillRect(168, 34, 26, 8);
  x.beginPath(); x.moveTo(-208, -6); x.lineTo(-196, -96); x.lineTo(-138, -96);
  x.lineTo(-118, -20); x.closePath(); x.fillStyle = '#274b63'; x.fill();
  x.fillStyle = '#ff7a3c'; x.fillRect(-196, -96, 58, 30);
  x.strokeStyle = 'rgba(247,236,212,.6)'; x.lineWidth = 1.8;
  x.beginPath(); x.moveTo(-152, -92); x.lineTo(-140, -22); x.stroke();
  DL.txt('DS-16', -170, -34, 15, '#f7ecd4', 'center', 900);
  x.fillStyle = '#e8d3ac'; x.fillRect(-226, 26, 74, 13);
  x.fillStyle = '#ff7a3c'; x.fillRect(-226, 26, 16, 13);
  x.fillStyle = '#274b63';
  DL.rr(-30, -44, 150, 34, 12); x.fill();
  x.fillStyle = '#9fd0e8';
  [-18, 22, 62].forEach((wx) => { DL.rr(wx, -40, 32, 26, 6); x.fill(); });
  x.fillStyle = 'rgba(255,255,255,.55)';
  [-14, 26, 66].forEach((wx) => x.fillRect(wx, -38, 9, 5));
  x.beginPath(); x.arc(38, -26, 9, 0, 7); x.fillStyle = '#e8b48a'; x.fill();
  x.fillStyle = '#5a3a26'; x.fillRect(30, -36, 16, 6);
  DL.txt('DUST RUNNER', -128, 2, 15, '#c2542a', 'center', 900);
  DL.txt('C-DUST', -128, 20, 19, '#37424e', 'center', 900);
  DL.rr(-112, -78, 252, 17, 8); x.fillStyle = '#f3e3c2'; x.fill();
  x.strokeStyle = '#8a6a4a'; x.lineWidth = 2; x.stroke();
  x.strokeStyle = 'rgba(160,124,84,.6)'; x.lineWidth = 1.4;
  for (let rx = -92; rx < 132; rx += 22) {
    x.beginPath(); x.moveTo(rx, -76); x.lineTo(rx, -63); x.stroke();
  }
  for (let i = 0; i < 18; i++) {
    x.fillStyle = `rgba(196,124,62,${0.5 + DL.rand(i * 7) * 0.4})`;
    x.beginPath(); x.ellipse(-104 + i * 13.4, -76, 7, 3.4, 0, 0, 7); x.fill();
  }
  x.fillStyle = '#ff7a3c'; x.fillRect(-112, -78, 30, 17); x.fillRect(110, -78, 30, 17);
  x.strokeStyle = 'rgba(70,54,38,.5)'; x.lineWidth = 1.5;
  x.beginPath(); x.moveTo(-58, -61); x.lineTo(84, 32);
  x.moveTo(72, -61); x.lineTo(-44, 36); x.stroke();
  x.strokeStyle = '#d8c9ae'; x.lineWidth = 5;
  x.beginPath(); x.moveTo(-58, -61); x.lineTo(-44, 36); x.moveTo(72, -61); x.lineTo(84, 32);
  x.moveTo(-6, -61); x.lineTo(2, -46); x.stroke();
  x.beginPath(); x.moveTo(-96, 34); x.lineTo(96, 22); x.lineTo(118, 40); x.lineTo(-74, 52);
  x.closePath(); x.fillStyle = '#f3e3c2'; x.fill(); x.strokeStyle = '#8a6a4a'; x.stroke();
  x.fillStyle = '#ff7a3c'; x.fillRect(88, 24, 28, 15);
  x.strokeStyle = 'rgba(160,124,84,.6)'; x.lineWidth = 1.4;
  for (let rx = -70; rx < 90; rx += 22) {
    x.beginPath(); x.moveTo(rx, 36 - rx * 0.06); x.lineTo(rx + 8, 48 - rx * 0.06); x.stroke();
  }
  x.beginPath(); x.ellipse(222, 0, 10, 74, 0, 0, 7); x.fillStyle = 'rgba(70,52,38,.65)'; x.fill();
  x.fillStyle = '#ff7a3c'; x.fillRect(214, -74, 16, 14); x.fillRect(214, 60, 16, 14);
  x.beginPath(); x.moveTo(206, -12); x.lineTo(238, 0); x.lineTo(206, 14); x.closePath();
  x.fillStyle = '#ff7a3c'; x.fill();
  x.strokeStyle = '#d8c9ae'; x.lineWidth = 7;
  x.beginPath(); x.moveTo(-30, 46); x.lineTo(-44, 96); x.moveTo(70, 44); x.lineTo(84, 96); x.stroke();
  [-44, 84].forEach((wx) => {
    x.beginPath(); x.arc(wx, 104, 20, 0, 7); x.fillStyle = '#232a30'; x.fill();
    x.strokeStyle = 'rgba(200,210,218,.5)'; x.lineWidth = 2;
    x.beginPath(); x.arc(wx, 104, 13, 0, 7); x.stroke();
    x.beginPath(); x.arc(wx, 104, 8, 0, 7); x.fillStyle = '#c9d4dc'; x.fill();
    x.fillStyle = '#ffc23d';
    x.beginPath(); x.moveTo(wx - 30, 124); x.lineTo(wx - 18, 124); x.lineTo(wx - 18, 112);
    x.closePath(); x.fill();
    x.beginPath(); x.moveTo(wx + 30, 124); x.lineTo(wx + 18, 124); x.lineTo(wx + 18, 112);
    x.closePath(); x.fill();
  });
  x.restore();
};
DL.drawArt = () => DL.drawDesert(); // legacy name, now flat vector

// v18 (GLACIERMAIL pattern, dust identity): the verb is IN the scene —
// a billowing dust wall fills the right-centre sky, a bright clear-air
// corridor shafts through it to the ring, and the hero rides its edge.
DL.drawDustWall = () => {
  const x = DL.x, t = DL.S.t;
  // wall silhouette: solid scalloped mass right of the corridor so it
  // reads as a WALL against the pale sky, not fog (cycle-3 audit fix)
  const wg = x.createLinearGradient(620, 0, 1280, 0);
  wg.addColorStop(0, 'rgba(196,110,50,.34)');
  wg.addColorStop(0.45, 'rgba(178,92,42,.50)');
  wg.addColorStop(1, 'rgba(150,72,34,.62)');
  x.fillStyle = wg; x.beginPath();
  x.moveTo(1280, 30); x.lineTo(1280, 560); x.lineTo(770, 560);
  const scallop = [[735,500],[790,450],[740,395],[800,340],[750,285],
    [810,230],[765,175],[825,120],[795,70],[855,30]];
  scallop.forEach(([sx,sy]) => x.quadraticCurveTo(sx-46, sy+26, sx, sy));
  x.closePath(); x.fill();
  // wall body: layered billows, denser toward the right edge
  const billows = [
    [700,120,135],[820,100,155],[950,130,170],[1080,110,175],[1200,140,165],
    [675,240,130],[800,230,150],[935,250,175],[1070,240,185],[1195,265,170],
    [700,370,140],[830,380,160],[965,390,180],[1100,400,185],[1220,400,165],
    [760,495,150],[900,505,175],[1040,510,185],[1175,505,170]];
  billows.forEach(([bx,by,r],i)=>{
    const g=x.createRadialGradient(bx,by,r*0.15,bx,by,r);
    const a=0.26+ Math.max(0,(bx-660))/560*0.20;
    g.addColorStop(0,`rgba(216,138,66,${a})`);
    g.addColorStop(0.65,`rgba(196,112,52,${a*0.72})`);
    g.addColorStop(1,'rgba(180,96,44,0)');
    x.fillStyle=g; x.beginPath(); x.arc(bx,by,r,0,7); x.fill();
  });
  // darker churning cores + lit rims so it reads as a wall, not fog
  billows.forEach(([bx,by,r],i)=>{
    const wob=Math.sin(t*0.9+i*1.7)*7;
    x.fillStyle='rgba(132,66,30,.20)';
    x.beginPath(); x.ellipse(bx+18,by+16+wob,r*0.52,r*0.34,0.4,0,7); x.fill();
    x.strokeStyle='rgba(255,196,120,.26)'; x.lineWidth=5; x.lineCap='round';
    x.beginPath(); x.arc(bx,by+wob,r*0.62,Math.PI*0.95,Math.PI*1.55); x.stroke();
  });
  // dust streaks streaming left off the wall face, past the hero
  x.lineCap='round';
  for(let i=0;i<26;i++){
    const sy=120+DL.rand(i*3+1)*400, sx=800+DL.rand(i*7+2)*430;
    const len=46+DL.rand(i*5)*90;
    x.strokeStyle=`rgba(232,160,84,${0.20+DL.rand(i)*0.30})`;
    x.lineWidth=2.5+DL.rand(i*11)*4;
    x.beginPath(); x.moveTo(sx,sy);
    x.quadraticCurveTo(sx-len*0.55,sy-7,sx-len,sy+3); x.stroke();
  }
  // CLEAR-AIR CORRIDOR: bright shaft punched through the wall,
  // from upper-right sky down through the ring toward the hero.
  const shaft=(w,alpha)=>{
    const g=x.createLinearGradient(880,60,600,470);
    g.addColorStop(0,`rgba(255,244,205,${alpha})`);
    g.addColorStop(0.55,`rgba(190,232,235,${alpha*0.85})`);
    g.addColorStop(1,`rgba(190,232,235,0)`);
    x.fillStyle=g; x.beginPath();
    x.moveTo(880-w,40); x.lineTo(880+w,40);
    x.lineTo(640+w*0.62,478); x.lineTo(640-w*0.62,478);
    x.closePath(); x.fill();
  };
  shaft(96,0.34); shaft(64,0.44); shaft(36,0.52);
  x.strokeStyle='rgba(255,248,220,.75)'; x.lineWidth=3; x.lineCap='round';
  x.beginPath(); x.moveTo(880-70,44); x.lineTo(640-42,472); x.stroke();
  x.beginPath(); x.moveTo(880+70,44); x.lineTo(640+42,472); x.stroke();
  // corridor edge curls: dust rolling around the clean slot
  for(let i=0;i<9;i++){
    const u=i/8, ex=880+(640-880)*u, ey=70+(470-70)*u, r=20+u*26;
    [-1,1].forEach(side=>{
      const cxp=ex+side*(104-u*38), cyp=ey+Math.sin(t*1.3+i)*5;
      const g=x.createRadialGradient(cxp,cyp,2,cxp,cyp,r);
      g.addColorStop(0,'rgba(222,146,72,.55)'); g.addColorStop(1,'rgba(222,146,72,0)');
      x.fillStyle=g; x.beginPath(); x.arc(cxp,cyp,r,0,7); x.fill();
    });
  }
  // label the slot where it exits the wall, clear of panels
  DL.pill(782,84,150,24,'rgba(10,34,44,.90)','CLEAR-AIR SLOT','#bdeef2',11.5);
};
