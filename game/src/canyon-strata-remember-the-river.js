// Living canyon detail (v16): the flat mesas of v15 gain sedimentary
// strata, a sparkling river, pine clusters, lit villages, birds, clouds
// and streaming dust, so the ground reads inhabited like the reference
// villages / trees / river / train, without moving any panel or number.
// Everything is a pure function of S.t; shot mode freezes S.t, so the
// four screenshots stay deterministic while live play keeps moving.
DL.rand = (seed) => { // deterministic scatter, same frame every load
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// Horizontal strata clipped inside a mesa polygon: alternating warm bands
// plus short ledge ticks, the layered-rock look of a real canyon wall.
DL.drawStrata = (pts, topY, baseY, tones) => {
  const x = DL.x;
  x.save();
  x.beginPath();
  pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b)));
  x.closePath(); x.clip();
  let band = 0;
  for (let y = topY; y < baseY; y += 19, band++) {
    x.fillStyle = tones[band % tones.length];
    x.beginPath();
    x.moveTo(-20, y);
    for (let px = -20; px <= 1300; px += 110)
      x.lineTo(px, y + Math.sin(px * 0.011 + band * 1.7) * 4);
    x.lineTo(1300, y + 19); x.lineTo(-20, y + 19); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(255,226,180,.20)'; x.lineWidth = 1.6;
    x.beginPath(); x.moveTo(-20, y);
    for (let px = -20; px <= 1300; px += 110)
      x.lineTo(px, y + Math.sin(px * 0.011 + band * 1.7) * 4);
    x.stroke();
  }
  // ledge shadows and scree ticks
  x.strokeStyle = 'rgba(30,20,14,.28)'; x.lineWidth = 2;
  for (let i = 0; i < 46; i++) {
    const lx = DL.rand(i * 3 + topY) * 1280;
    const ly = topY + 16 + DL.rand(i * 7 + baseY) * (baseY - topY - 30);
    x.beginPath(); x.moveTo(lx, ly); x.lineTo(lx + 18 + DL.rand(i) * 44, ly + 2); x.stroke();
  }
  x.fillStyle = 'rgba(255,226,180,.16)';
  for (let i = 0; i < 60; i++)
    x.fillRect(DL.rand(i * 11 + 5) * 1280, topY + DL.rand(i * 13) * (baseY - topY), 7, 2.5);
  x.restore();
};

// Winding river across the ground band with moving sparkle glints.
DL.drawRiver = (groundY) => {
  const x = DL.x, t = DL.S.t;
  const path = () => {
    x.beginPath();
    x.moveTo(-30, groundY + 60);
    x.bezierCurveTo(240, groundY + 34, 430, groundY + 80, 660, groundY + 56);
    x.bezierCurveTo(880, groundY + 36, 1080, groundY + 74, 1310, groundY + 46);
  };
  x.lineCap = 'round';
  path(); x.strokeStyle = '#7a4a2c'; x.lineWidth = 21; x.stroke();      // banks
  path(); x.strokeStyle = '#2a8a9c'; x.lineWidth = 15; x.stroke();      // water
  path(); x.strokeStyle = '#6fc9d4'; x.lineWidth = 7.5; x.stroke();       // shallows
  x.strokeStyle = 'rgba(255,244,200,.95)'; x.lineWidth = 2.4;
  for (let i = 0; i < 34; i++) { // sun glints drifting downstream
    const u = (DL.rand(i * 17) + t * 0.012) % 1;
    const px = -20 + u * 1320;
    const py = groundY + 54 + Math.sin(u * 9.2) * 15 + (DL.rand(i * 3) - 0.5) * 7;
    const w = 6 + DL.rand(i * 5) * 12;
    x.beginPath(); x.moveTo(px - w / 2, py); x.lineTo(px + w / 2, py); x.stroke();
  }
  // reed tufts along the banks
  x.strokeStyle = '#2f6b46'; x.lineWidth = 2;
  for (let i = 0; i < 34; i++) {
    const px = DL.rand(i * 23 + 9) * 1280;
    const py = groundY + 42 + Math.sin(px / 1320 * 9.2) * 15 + (i % 2 ? 11 : -11);
    for (let k = -1; k <= 1; k++) {
      x.beginPath(); x.moveTo(px, py);
      x.quadraticCurveTo(px + k * 3, py - 7, px + k * 6, py - 12); x.stroke();
    }
  }
};

// Pine / cottonwood clusters: dark layered canopies with warm rim light.
DL.drawTree = (a, b, s = 1, pine = true) => {
  const x = DL.x;
  x.fillStyle = 'rgba(60,34,18,.35)';
  x.beginPath(); x.ellipse(a + 4 * s, b + 2, 15 * s, 4 * s, 0, 0, 7); x.fill();
  x.fillStyle = '#4a3220'; x.fillRect(a - 2 * s, b - 14 * s, 4 * s, 14 * s);
  if (pine) {
    const tiers = [[20, 12], [15, 24], [10, 35]];
    tiers.forEach(([w, h], i) => {
      x.beginPath();
      x.moveTo(a - w * s, b - h * s); x.lineTo(a, b - (h + 17) * s);
      x.lineTo(a + w * s, b - h * s); x.closePath();
      x.fillStyle = ['#173d2c', '#1f4d36', '#276040'][i]; x.fill();
      x.strokeStyle = 'rgba(255,190,110,.45)'; x.lineWidth = 1.6 * s;
      x.beginPath(); x.moveTo(a, b - (h + 17) * s); x.lineTo(a + w * s, b - h * s); x.stroke();
    });
  } else {
    [[0, -30, 17], [-13, -21, 12], [13, -22, 13], [0, -18, 14]].forEach(([dx, dy, r], i) => {
      x.beginPath(); x.arc(a + dx * s, b + dy * s, r * s, 0, 7);
      x.fillStyle = ['#2c6b3e', '#35804a', '#2c6b3e', '#3f9155'][i]; x.fill();
    });
    x.fillStyle = 'rgba(255,214,140,.55)';
    for (let i = 0; i < 7; i++)
      x.fillRect(a + (DL.rand(i * 7 + a) - 0.5) * 30 * s, b - (16 + DL.rand(i + a) * 22) * s, 3, 3);
  }
};
DL.drawTreeCluster = (a, b, n, s = 1) => {
  for (let i = 0; i < n; i++)
    DL.drawTree(a + i * 30 * s + (DL.rand(i * 3 + a) - 0.5) * 14,
      b + (DL.rand(i * 5 + a) - 0.5) * 12, s * (0.75 + DL.rand(i + a) * 0.55), i % 3 !== 2);
};

// Richer cacti: ribbed arms, flower crowns, ground shadow, baby pups.
DL.drawCactusRich = (a, b, s = 1) => {
  const x = DL.x;
  x.fillStyle = 'rgba(60,34,18,.35)';
  x.beginPath(); x.ellipse(a + 5 * s, b + 2, 17 * s, 4.5 * s, 0, 0, 7); x.fill();
  const body = (cx, top, w, h) => {
    DL.rr(cx - w / 2, top, w, h, w / 2); x.fillStyle = '#1f5c40'; x.fill();
    x.strokeStyle = 'rgba(140,230,180,.4)'; x.lineWidth = 1.4 * s;
    for (let i = -1; i <= 1; i++) {
      x.beginPath(); x.moveTo(cx + i * w * 0.26, top + 4 * s);
      x.lineTo(cx + i * w * 0.26, top + h - 3 * s); x.stroke();
    }
    x.fillStyle = '#ff8fab';
    x.beginPath(); x.arc(cx, top - 1 * s, 3.4 * s, 0, 7); x.fill();
    x.fillStyle = '#ffd166';
    x.beginPath(); x.arc(cx, top - 1 * s, 1.5 * s, 0, 7); x.fill();
  };
  body(a, b - 46 * s, 13 * s, 46 * s);
  x.fillStyle = '#1f5c40';
  x.fillRect(a - 20 * s, b - 30 * s, 8 * s, 6 * s);
  x.fillRect(a + 12 * s, b - 36 * s, 8 * s, 6 * s);
  body(a - 20 * s, b - 42 * s, 9 * s, 18 * s);
  body(a + 20 * s, b - 50 * s, 9 * s, 20 * s);
  body(a + 30 * s, b - 16 * s, 8 * s, 16 * s); // pup
};

// Clouds with warm undersides, drifting slowly; birds on a flap cycle.
DL.drawCloud = (a, b, s = 1, tone = 'rgba(247,236,212,.92)') => {
  const x = DL.x;
  const drift = ((DL.S.t * 6 * s) % 1400);
  const cx = ((a + drift) % 1420) - 70;
  x.fillStyle = tone;
  [[0, 0, 34], [-30, 6, 24], [30, 6, 26], [-8, -12, 26], [16, -9, 22]].forEach(([dx, dy, r]) => {
    x.beginPath(); x.ellipse(cx + dx * s, b + dy * s, r * s, r * 0.52 * s, 0, 0, 7); x.fill();
  });
  x.fillStyle = 'rgba(255,170,100,.35)';
  x.beginPath(); x.ellipse(cx, b + 13 * s, 52 * s, 8 * s, 0, 0, 7); x.fill();
};
DL.drawBirds = (a, b, n = 7, s = 1) => {
  const x = DL.x, t = DL.S.t;
  x.strokeStyle = 'rgba(24,34,48,.85)'; x.lineWidth = 2.2 * s; x.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1;
    const px = a + ((t * 26) % 150) - row * 26 * s;
    const py = b + side * row * 13 * s + Math.sin(t * 2 + i) * 3;
    const flap = Math.sin(t * 9 + i * 1.7) * 6 * s;
    x.beginPath();
    x.moveTo(px - 10 * s, py - flap);
    x.quadraticCurveTo(px - 3 * s, py + 2 * s, px, py);
    x.quadraticCurveTo(px + 3 * s, py + 2 * s, px + 10 * s, py - flap);
    x.stroke();
  }
};

// Dust streamers: long translucent ribbons blowing off the wall, plus
// grit particles with depth (near = bigger, faster, warmer).
DL.drawDustStreamers = (groundY) => {
  const x = DL.x, t = DL.S.t;
  for (let i = 0; i < 9; i++) {
    const y = 120 + i * 42 + Math.sin(t * 0.9 + i * 2.1) * 9;
    const len = 150 + DL.rand(i * 7) * 190;
    const head = 1130 - ((t * (46 + i * 7) + i * 173) % 620);
    const g = x.createLinearGradient(head - len, 0, head, 0);
    g.addColorStop(0, 'rgba(255,170,90,0)');
    g.addColorStop(1, `rgba(255,170,90,${0.10 + (i % 3) * 0.05})`);
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(head - len, y);
    x.quadraticCurveTo(head - len / 2, y - 13, head, y - 4);
    x.quadraticCurveTo(head - len / 2, y + 10, head - len, y + 6);
    x.closePath(); x.fill();
  }
  for (let i = 0; i < 84; i++) {
    const depth = DL.rand(i * 3 + 1);
    const px = 1280 - ((DL.rand(i * 7) * 1280 + t * (40 + depth * 110)) % 1340);
    const py = 84 + DL.rand(i * 11) * (groundY - 60) + Math.sin(t * 3 + i) * 4;
    x.fillStyle = `rgba(255,${185 + depth * 40 | 0},110,${0.25 + depth * 0.55})`;
    const sz = 1.6 + depth * 3.2;
    x.fillRect(px, py, sz * 2.2, sz * 0.7);
  }
};

// Sun with layered glow and faint rays, low over the far mesa.
DL.drawSunGlow = (cx, cy) => {
  const x = DL.x;
  const halo = x.createRadialGradient(cx, cy, 8, cx, cy, 190);
  halo.addColorStop(0, 'rgba(255,224,160,.85)');
  halo.addColorStop(0.35, 'rgba(255,190,110,.34)');
  halo.addColorStop(1, 'rgba(255,170,90,0)');
  x.fillStyle = halo; x.fillRect(cx - 190, cy - 190, 380, 380);
  x.strokeStyle = 'rgba(255,214,150,.38)'; x.lineWidth = 5; x.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2 + 0.4;
    x.beginPath();
    x.moveTo(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52);
    x.lineTo(cx + Math.cos(a) * (84 + (i % 2) * 26), cy + Math.sin(a) * (84 + (i % 2) * 26));
    x.stroke();
  }
  x.beginPath(); x.arc(cx, cy, 36, 0, 7); x.fillStyle = '#ffe9bb'; x.fill();
  x.beginPath(); x.arc(cx, cy, 29, 0, 7); x.fillStyle = '#fff6da'; x.fill();
};
