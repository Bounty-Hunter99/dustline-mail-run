// Hangar life (v16): string lights under the arch, poster + bunting,
// mechanic silhouettes at work, crates / barrels / tool cart / ladder,
// a light shaft with floating dust motes and floor shadow + oil stains.
// Fills the empty arch interior of v15; fleet/board/turnaround zoning
// and every number stay exactly where they were.

// Catenary string lights with warm bulbs and a soft halo each.
DL.drawStringLights = (x0, y0, x1, y1, sag, n = 13) => {
  const x = DL.x;
  const pt = (u) => [x0 + (x1 - x0) * u,
    y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * sag];
  x.strokeStyle = 'rgba(20,26,34,.8)'; x.lineWidth = 2;
  x.beginPath();
  for (let i = 0; i <= 24; i++) { const [px, py] = pt(i / 24);
    i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke();
  for (let i = 1; i < n; i++) {
    const [px, py] = pt(i / n);
    x.strokeStyle = 'rgba(20,26,34,.8)'; x.lineWidth = 1.6;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px, py + 7); x.stroke();
    const warm = i % 3 === 0 ? 'rgba(255,160,90,.95)' : 'rgba(255,214,140,.95)';
    DL.glowDot(px, py + 12, 3.6, warm, 3);
  }
};

// Mechanic silhouette with a pose: standing wrench, ladder reach,
// crouched at the wheel, hose hand. Dark against the lit arch.
DL.drawMechanic = (a, b, s = 1, pose = 'stand', shirt = '#274b63') => {
  const x = DL.x;
  x.fillStyle = 'rgba(40,26,16,.4)';
  x.beginPath(); x.ellipse(a + 4 * s, b + 3, 17 * s, 4.5 * s, 0, 0, 7); x.fill();
  const limb = (x0, y0, x1, y1, w, c) => {
    x.strokeStyle = c; x.lineWidth = w * s; x.lineCap = 'round';
    x.beginPath(); x.moveTo(a + x0 * s, b + y0 * s);
    x.lineTo(a + x1 * s, b + y1 * s); x.stroke();
  };
  const head = (hx, hy) => {
    x.beginPath(); x.arc(a + hx * s, b + hy * s, 8.5 * s, 0, 7);
    x.fillStyle = '#e8b48a'; x.fill();
    x.fillStyle = '#c2542a'; // cap
    x.beginPath(); x.arc(a + hx * s, b + (hy - 2) * s, 8.5 * s, Math.PI, 0); x.fill();
    x.fillRect(a + (hx + 4) * s, b + (hy - 4) * s, 10 * s, 3.4 * s);
  };
  if (pose === 'crouch') {
    limb(-2, -22, -14, -2, 8, '#37424e'); limb(4, -22, 16, -4, 8, '#37424e');
    limb(0, -24, 12, -40, 13, shirt);           // leaning torso
    limb(10, -38, 26, -22, 7, shirt);           // arm to wheel hub
    limb(8, -36, 20, -14, 7, shirt);
    head(16, -48);
    x.strokeStyle = '#d8dee4'; x.lineWidth = 3 * s; // wrench
    x.beginPath(); x.moveTo(a + 26 * s, b - 22 * s);
    x.lineTo(a + 34 * s, b - 14 * s); x.stroke();
  } else if (pose === 'reach') {
    limb(-4, -34, -9, 0, 8, '#37424e'); limb(5, -34, 11, 0, 8, '#37424e');
    limb(0, -36, 2, -62, 14, shirt);
    limb(2, -58, 20, -84, 7, shirt);            // arm up to the wing
    limb(0, -56, -16, -40, 7, shirt);
    head(3, -72);
    x.fillStyle = '#ffd98a'; // inspection lamp glow at the hand
    DL.glowDot(a + 22 * s, b - 86 * s, 4 * s, 'rgba(255,220,150,.95)', 4);
  } else if (pose === 'hose') {
    limb(-5, -34, -12, 0, 8, '#37424e'); limb(6, -34, 14, 0, 8, '#37424e');
    limb(0, -36, 0, -62, 14, shirt);
    limb(0, -56, 22, -44, 7, shirt); limb(0, -52, 20, -36, 7, shirt);
    head(1, -72);
  } else { // stand, clipboard
    limb(-5, -34, -11, 0, 8, '#37424e'); limb(6, -34, 12, 0, 8, '#37424e');
    limb(0, -36, 0, -62, 14, shirt);
    limb(0, -56, 17, -46, 7, shirt); limb(0, -52, -14, -38, 7, shirt);
    head(1, -72);
    x.save(); x.translate(a + 20 * s, b - 44 * s); x.rotate(0.24);
    x.fillStyle = '#f7ecd4'; x.fillRect(-8 * s, -11 * s, 16 * s, 22 * s);
    x.fillStyle = '#8a6a4a'; x.fillRect(-8 * s, -11 * s, 16 * s, 4 * s);
    x.restore();
  }
};

// Work props: crate stack with stencils, barrels, tool cart, ladder,
// spare prop leaning on the wall, chocks and an oil stain.
DL.drawHangarProps = () => {
  const x = DL.x;
  const crate = (a, b, w, h, label) => {
    x.fillStyle = '#9a6a3e'; x.fillRect(a, b - h, w, h);
    x.strokeStyle = '#6e4a28'; x.lineWidth = 2.4; x.strokeRect(a, b - h, w, h);
    x.beginPath(); x.moveTo(a, b - h); x.lineTo(a + w, b);
    x.moveTo(a + w, b - h); x.lineTo(a, b); x.stroke();
    if (label) DL.txt(label, a + w / 2, b - h / 2 + 4, label.length > 4 ? 9 : 11, '#f7ecd4', 'center', 900);
  };
  crate(132, 556, 56, 46, 'MAIL'); crate(192, 556, 56, 46, '54 KG');
  crate(162, 510, 56, 44, 'FRAGILE'); crate(126, 510, 34, 34, '');
  // barrels with ribs and a funnel
  [[268, '#c2542a'], [300, '#15917b']].forEach(([a, c]) => {
    DL.rr(a, 502, 30, 54, 5); x.fillStyle = c; x.fill();
    x.strokeStyle = 'rgba(20,26,34,.45)'; x.lineWidth = 2;
    [514, 528, 542].forEach((y) => { x.beginPath(); x.moveTo(a, y); x.lineTo(a + 30, y); x.stroke(); });
    x.fillStyle = 'rgba(255,255,255,.22)'; x.fillRect(a + 4, 504, 6, 50);
  });
  DL.txt('OIL', 283, 492, 10.5, '#37424e', 'center', 900);
  // tool cart with drawers and a lamp
  DL.rr(596, 500, 64, 46, 6); x.fillStyle = '#a83a2c'; x.fill();
  x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 1.8;
  [512, 524, 536].forEach((y) => { x.beginPath(); x.moveTo(602, y); x.lineTo(654, y); x.stroke(); });
  x.fillStyle = '#f7ecd4'; x.fillRect(622, 490, 14, 8);
  DL.glowDot(629, 486, 4, 'rgba(255,220,150,.9)', 3.6);
  [[606, 552], [650, 552]].forEach(([a, b]) => {
    x.beginPath(); x.arc(a, b, 7, 0, 7); x.fillStyle = '#232a30'; x.fill();
  });
  // ladder up to the top wing
  x.strokeStyle = '#d8c9ae'; x.lineWidth = 4; x.lineCap = 'round';
  x.beginPath(); x.moveTo(548, 556); x.lineTo(586, 404);
  x.moveTo(578, 556); x.lineTo(612, 408); x.stroke();
  x.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const u = i / 6;
    x.beginPath();
    x.moveTo(548 + 38 * u, 556 - 152 * u);
    x.lineTo(578 + 34 * u, 556 - 148 * u); x.stroke();
  }
  // spare prop leaning on the arch wall, right side
  x.save(); x.translate(798, 442); x.rotate(0.3);
  x.beginPath(); x.ellipse(0, -34, 9, 40, 0, 0, 7); x.fillStyle = '#7a5230'; x.fill();
  x.beginPath(); x.ellipse(0, 34, 9, 40, 0, 0, 7); x.fill();
  x.fillStyle = '#ff7a3c'; x.fillRect(-9, -74, 18, 12); x.fillRect(-9, 62, 18, 12);
  x.beginPath(); x.arc(0, 0, 10, 0, 7); x.fillStyle = '#37424e'; x.fill();
  x.restore();
  // shelf with cans + boxes on the left wall
  x.fillStyle = '#6e4a28'; x.fillRect(140, 372, 104, 7); x.fillRect(140, 420, 104, 7);
  ['#c2542a', '#15917b', '#ffc23d', '#4db8e8'].forEach((c, i) => {
    x.fillStyle = c; x.fillRect(148 + i * 25, 348, 17, 24);
    x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(148 + i * 25, 348, 17, 5);
  });
  crate(150, 420, 40, 34, ''); crate(196, 420, 40, 34, 'DS-16');
  // poster + route map pinned right of the arch crown
  x.save(); x.translate(190, 282); x.rotate(-0.035);
  x.fillStyle = '#f7ecd4'; x.fillRect(-46, -58, 92, 116);
  x.fillStyle = '#c2542a'; x.fillRect(-46, -58, 92, 30);
  DL.txt('FLY THE', 0, -40, 14, '#f7ecd4', 'center', 900);
  DL.txt('SLOT RUN', 0, -22, 14, '#f7ecd4', 'center', 900);
  x.beginPath(); x.arc(0, 16, 22, 0, 7); x.fillStyle = '#ffc23d'; x.fill();
  x.fillStyle = '#37424e';
  x.fillRect(-34, 14, 68, 5); x.fillRect(-4, 4, 8, 26); // plane glyph
  DL.txt('KESTREL AIR', 0, 52, 10.5, '#37424e', 'center', 900);
  x.restore();
  // bunting flags across the upper arch
  const flagCols = ['#ff7a3c', '#ffc23d', '#15917b', '#f7ecd4', '#4db8e8'];
  for (let i = 0; i < 11; i++) {
    const u = i / 10, px = 238 + u * 470;
    const py = 212 + Math.sin(u * Math.PI) * 34;
    x.beginPath(); x.moveTo(px - 13, py); x.lineTo(px + 13, py);
    x.lineTo(px, py + 20); x.closePath();
    x.fillStyle = flagCols[i % flagCols.length]; x.fill();
  }
  x.strokeStyle = 'rgba(20,26,34,.7)'; x.lineWidth = 2;
  x.beginPath();
  for (let i = 0; i <= 20; i++) { const u = i / 20;
    const px = 225 + u * 496, py = 210 + Math.sin(u * Math.PI) * 34;
    i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke();
};

// Light shaft from the arch crown + drifting dust motes inside it.
DL.drawHangarAir = () => {
  const x = DL.x, t = DL.S.t;
  const g = x.createLinearGradient(0, 140, 0, 560);
  g.addColorStop(0, 'rgba(255,224,170,.20)');
  g.addColorStop(1, 'rgba(255,224,170,0)');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(372, 142); x.lineTo(560, 142); x.lineTo(700, 560); x.lineTo(270, 560);
  x.closePath(); x.fill();
  for (let i = 0; i < 70; i++) {
    const px = 300 + DL.rand(i * 7 + 3) * 380 + Math.sin(t * 0.6 + i * 1.9) * 9;
    const py = 170 + ((DL.rand(i * 11) * 380 + t * (5 + DL.rand(i) * 8)) % 380);
    x.fillStyle = `rgba(255,232,190,${0.25 + DL.rand(i * 3) * 0.5})`;
    x.beginPath(); x.arc(px, py, 1.4 + DL.rand(i * 5) * 1.8, 0, 7); x.fill();
  }
  // floor: plane shadow, oil stains, painted guide lines, chocks
  x.fillStyle = 'rgba(70,46,26,.30)';
  x.beginPath(); x.ellipse(470, 548, 268, 20, 0, 0, 7); x.fill();
  x.fillStyle = 'rgba(30,24,20,.4)';
  [[452, 540, 34], [540, 552, 22], [382, 554, 16]].forEach(([a, b, r]) => {
    x.beginPath(); x.ellipse(a, b, r, r * 0.32, 0, 0, 7); x.fill();
  });
  x.strokeStyle = 'rgba(255,194,61,.75)'; x.lineWidth = 4;
  x.setLineDash([26, 18]);
  x.beginPath(); x.moveTo(120, 566); x.lineTo(820, 566); x.stroke();
  x.setLineDash([]);
};
