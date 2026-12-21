// Landing detail (v16): tower with blinking beacon, windsock that
// streams with the crosswind, sequenced approach flashers, PAPI glow,
// tire marks, blowing dust haze and lit village edges fill the empty
// sides of the v15 final without moving the decision / final panels.
DL.glowDot = (cx, cy, r, color, halo = 3.2) => {
  const x = DL.x;
  const g = x.createRadialGradient(cx, cy, 1, cx, cy, r * halo);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,200,120,0)');
  x.fillStyle = g;
  x.beginPath(); x.arc(cx, cy, r * halo, 0, 7); x.fill();
  x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fillStyle = '#fff8e6'; x.fill();
};

// Control tower: tapered shaft, lit cab, antenna, red beacon blink.
DL.drawTower = (a, baseY, s = 1) => {
  const x = DL.x, t = DL.S.t;
  x.fillStyle = 'rgba(60,34,18,.35)';
  x.beginPath(); x.ellipse(a + 6 * s, baseY + 3, 34 * s, 6 * s, 0, 0, 7); x.fill();
  x.beginPath(); // shaft
  x.moveTo(a - 17 * s, baseY); x.lineTo(a - 11 * s, baseY - 118 * s);
  x.lineTo(a + 11 * s, baseY - 118 * s); x.lineTo(a + 17 * s, baseY);
  x.closePath(); x.fillStyle = '#8a6a52'; x.fill();
  x.fillStyle = 'rgba(255,190,120,.35)';
  x.fillRect(a + 4 * s, baseY - 118 * s, 8 * s, 118 * s); // sun side
  x.fillStyle = '#ffd98a'; // stair windows
  for (let i = 0; i < 4; i++) x.fillRect(a - 4 * s, baseY - (26 + i * 26) * s, 8 * s, 10 * s);
  // cab with glass band and roof
  DL.rr(a - 30 * s, baseY - 152 * s, 60 * s, 36 * s, 5 * s);
  x.fillStyle = '#37424e'; x.fill();
  x.fillStyle = '#9fd0e8'; x.fillRect(a - 26 * s, baseY - 146 * s, 52 * s, 18 * s);
  x.fillStyle = 'rgba(255,244,200,.85)';
  x.fillRect(a - 20 * s, baseY - 144 * s, 12 * s, 14 * s);
  x.fillRect(a + 6 * s, baseY - 144 * s, 12 * s, 14 * s);
  x.strokeStyle = '#232a30'; x.lineWidth = 2.4 * s;
  for (let i = -2; i <= 2; i++) {
    x.beginPath(); x.moveTo(a + i * 12 * s, baseY - 146 * s);
    x.lineTo(a + i * 12 * s, baseY - 128 * s); x.stroke();
  }
  x.beginPath();
  x.moveTo(a - 36 * s, baseY - 152 * s); x.lineTo(a, baseY - 168 * s);
  x.lineTo(a + 36 * s, baseY - 152 * s); x.closePath();
  x.fillStyle = '#4a2e22'; x.fill();
  // antenna + beacon (blink cycle, frozen in shot mode)
  x.strokeStyle = '#232a30'; x.lineWidth = 2.4 * s;
  x.beginPath(); x.moveTo(a + 18 * s, baseY - 160 * s);
  x.lineTo(a + 18 * s, baseY - 196 * s); x.stroke();
  x.beginPath(); x.moveTo(a + 8 * s, baseY - 188 * s);
  x.lineTo(a + 28 * s, baseY - 188 * s); x.stroke();
  const blink = (t % 1.6) < 0.9;
  if (blink) DL.glowDot(a + 18 * s, baseY - 198 * s, 4.2 * s, 'rgba(255,80,60,.95)');
  else { x.beginPath(); x.arc(a + 18 * s, baseY - 198 * s, 4 * s, 0, 7);
    x.fillStyle = '#a83a2c'; x.fill(); }
  DL.txt('KESTREL TWR', a, baseY + 18 * s, 10.5 * s, '#f7ecd4', 'center', 900);
};

// Windsock streaming in the 250/14 crosswind, orange/white bands, flap.
DL.drawWindsock = (a, baseY, s = 1) => {
  const x = DL.x, t = DL.S.t;
  x.fillStyle = 'rgba(60,34,18,.35)';
  x.beginPath(); x.ellipse(a + 8 * s, baseY + 3, 26 * s, 5 * s, 0, 0, 7); x.fill();
  x.strokeStyle = '#d8dee4'; x.lineWidth = 4 * s;
  x.beginPath(); x.moveTo(a, baseY); x.lineTo(a, baseY - 108 * s); x.stroke();
  x.strokeStyle = 'rgba(216,222,228,.5)'; x.lineWidth = 1.6 * s;
  x.beginPath(); x.moveTo(a, baseY - 60 * s); x.lineTo(a - 26 * s, baseY); x.stroke();
  x.beginPath(); x.moveTo(a, baseY - 60 * s); x.lineTo(a + 26 * s, baseY); x.stroke();
  const flap = Math.sin(t * 6.5) * 5 * s, droop = 14 * s;
  const segs = ['#ff7a3c', '#f7ecd4', '#ff7a3c', '#f7ecd4', '#ff7a3c'];
  let px = a, py = baseY - 106 * s;
  segs.forEach((c, i) => {
    const w0 = (15 - i * 2.2) * s, w1 = (15 - (i + 1) * 2.2) * s;
    const nx = px + 17 * s, ny = py + droop / 5 + Math.sin(t * 6.5 - i * 0.9) * 3.4 * s;
    x.beginPath();
    x.moveTo(px, py - w0 / 2); x.lineTo(nx, ny - w1 / 2);
    x.lineTo(nx, ny + w1 / 2); x.lineTo(px, py + w0 / 2);
    x.closePath(); x.fillStyle = c; x.fill();
    px = nx; py = ny;
  });
  x.beginPath(); x.arc(a, baseY - 106 * s, 8 * s, 0, 7);
  x.strokeStyle = '#37424e'; x.lineWidth = 2.6 * s; x.stroke();
  DL.txt('250/14G20', a + 34 * s, baseY + 18 * s, 10.5 * s, '#f7ecd4', 'center', 900);
  void flap;
};

// Sequenced approach flashers marching toward the threshold (the
// "rabbit"), centreline + touchdown-zone lights on the runway itself.
DL.drawApproachLights = () => {
  const x = DL.x, t = DL.S.t;
  const phase = Math.floor(t * 2.2) % 7; // frozen mid-sequence in shots
  for (let i = 0; i < 7; i++) {
    const u = i / 6, y = 196 + u * 52, spread = 26 + u * 54;
    const lit = i === phase || i === (phase + 6) % 7;
    [-1, 0, 1].forEach((k) => {
      const px = 640 + k * spread * 0.55;
      if (lit && k === 0) DL.glowDot(px, y, 3.4 + u * 2.4, 'rgba(255,255,255,.95)', 4.2);
      else if (k !== 0) DL.glowDot(px, y, 2 + u * 1.8, 'rgba(255,217,138,.8)', 2.6);
      else { x.beginPath(); x.arc(px, y, 2.4 + u * 2, 0, 7);
        x.fillStyle = 'rgba(240,246,250,.75)'; x.fill(); }
    });
    x.strokeStyle = 'rgba(216,222,228,.35)'; x.lineWidth = 1.6;
    x.beginPath(); x.moveTo(640 - spread * 0.55, y); x.lineTo(640 + spread * 0.55, y); x.stroke();
  }
};

// Tire marks, dust streaks and braking scuffs on the runway surface.
DL.drawRunwayWear = () => {
  const x = DL.x;
  x.lineCap = 'round';
  const mark = (off, wobble, alpha, width) => {
    x.strokeStyle = `rgba(8,10,14,${alpha})`; x.lineWidth = width;
    x.beginPath();
    x.moveTo(640 + off * 0.32, 300);
    x.bezierCurveTo(640 + off * 0.55 + wobble, 400, 640 + off * 0.8 - wobble, 490,
      640 + off, 586);
    x.stroke();
  };
  mark(-58, 9, 0.5, 13); mark(58, -9, 0.5, 13);
  mark(-44, -14, 0.34, 9); mark(44, 14, 0.34, 9);
  mark(-86, 20, 0.22, 8); mark(92, -18, 0.22, 8);
  // dust blown across the surface, warmer near the threshold
  for (let i = 0; i < 30; i++) {
    const u = DL.rand(i * 7 + 2), y = 280 + u * 300;
    const half = 74 + u * 196;
    const px = 640 + (DL.rand(i * 11) - 0.5) * half * 1.7;
    x.fillStyle = `rgba(232,170,105,${0.10 + u * 0.16})`;
    x.beginPath(); x.ellipse(px, y, 22 + u * 46, 3.5 + u * 5, -0.06, 0, 7); x.fill();
  }
  // threshold green + far-end red light bars
  for (let i = 0; i < 6; i++)
    DL.glowDot(452 + i * 75, 584, 4, 'rgba(46,230,107,.9)', 3);
  for (let i = 0; i < 5; i++)
    DL.glowDot(584 + i * 28, 256, 2.6, 'rgba(255,90,70,.9)', 2.8);
};

// Low dust haze banks hugging the ground on both sides of the final.
DL.drawDustHaze = (groundY) => {
  const x = DL.x, t = DL.S.t;
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1;
    const px = 640 + side * (330 + DL.rand(i * 7) * 280)
      + Math.sin(t * 0.7 + i * 2.4) * 16;
    const py = groundY + 16 + DL.rand(i * 11) * 74;
    const g = x.createRadialGradient(px, py, 4, px, py, 96);
    g.addColorStop(0, 'rgba(240,180,110,.30)');
    g.addColorStop(1, 'rgba(240,180,110,0)');
    x.fillStyle = g;
    x.beginPath(); x.ellipse(px, py, 110, 30, 0, 0, 7); x.fill();
  }
};
