// Debrief keepsakes (v16): a mini route-profile inside the crash
// panel, a rotated GOLD stamp + medal row on the feats panel, event
// markers on the recorder graph and a 4-frame photo strip of the
// sortie in the quote bar. Score lines and the 26,120 total untouched.

// Altitude profile over the canyon: mesa silhouette, dust band, the
// flown line with the punch dip, ring ticks and the home runway.
DL.drawRouteProfile = (a, b, w, h) => {
  const x = DL.x;
  DL.rr(a, b, w, h, 8); x.fillStyle = 'rgba(16,29,48,.92)'; x.fill();
  x.strokeStyle = 'rgba(255,194,61,.45)'; x.lineWidth = 1.2; x.stroke();
  DL.txt('ROUTE PROFILE - KESTREL TO RED MESA', a + 10, b + 17, 10, DL.C.amber, 'left', 900);
  const gy = b + h - 16, top = b + 26;
  // dust band shading 900-1,600 ft
  x.fillStyle = 'rgba(255,150,60,.20)';
  x.fillRect(a + 8, top + 12, w - 16, 26);
  DL.txt('DUST 900-1,600', a + w - 10, top + 10, 8.5, DL.C.amber, 'right', 800);
  // canyon silhouette
  x.beginPath();
  x.moveTo(a + 8, gy);
  [[0.08, 0.34], [0.2, 0.34], [0.3, 0.55], [0.44, 0.55], [0.54, 0.38],
   [0.68, 0.38], [0.78, 0.6], [0.9, 0.6]].forEach(([u, v]) =>
    x.lineTo(a + 8 + u * (w - 16), gy - v * (gy - top)));
  x.lineTo(a + w - 8, gy); x.closePath();
  x.fillStyle = '#7a4a30'; x.fill();
  x.strokeStyle = 'rgba(255,190,120,.5)'; x.lineWidth = 1.4; x.stroke();
  // river thread at the canyon floor
  x.strokeStyle = '#57b6c4'; x.lineWidth = 2.4;
  x.beginPath(); x.moveTo(a + 10, gy - 3);
  x.bezierCurveTo(a + w * 0.35, gy - 9, a + w * 0.62, gy + 1, a + w - 12, gy - 4);
  x.stroke();
  // flown line: cruise, dip through the wall, climb home
  const pts = [[0.03, 0.78], [0.24, 0.8], [0.42, 0.66], [0.52, 0.5],
    [0.6, 0.62], [0.78, 0.72], [0.97, 0.16]];
  x.beginPath();
  pts.forEach(([u, v], i) => {
    const px = a + 8 + u * (w - 16), py = gy - v * (gy - top);
    i ? x.lineTo(px, py) : x.moveTo(px, py);
  });
  x.strokeStyle = DL.C.green; x.lineWidth = 2.6; x.stroke();
  pts.forEach(([u, v], i) => {
    const px = a + 8 + u * (w - 16), py = gy - v * (gy - top);
    x.beginPath(); x.arc(px, py, i === 3 ? 5 : 3.4, 0, 7);
    x.fillStyle = i === 3 ? DL.C.amber : '#f7ecd4'; x.fill();
  });
  DL.txt('PUNCH 04:41', a + 8 + 0.52 * (w - 16), gy - 0.5 * (gy - top) + 16,
    8.5, DL.C.amber, 'center', 900);
  DL.txt('KESTREL 27', a + 12, b + h - 4, 8.5, '#dfe9ee', 'left', 800);
  DL.txt('RED MESA', a + w - 10, b + h - 4, 8.5, '#dfe9ee', 'right', 800);
};

// Rotated rubber stamp + medal discs for the feats panel corner.
DL.drawGoldStamp = (cx, cy) => {
  const x = DL.x;
  x.save(); x.translate(cx, cy); x.rotate(-0.16);
  x.strokeStyle = 'rgba(46,230,107,.9)'; x.lineWidth = 3;
  DL.rr(-74, -26, 148, 52, 8); x.stroke();
  x.lineWidth = 1.4; DL.rr(-67, -19, 134, 38, 6); x.stroke();
  DL.txt('SORTIE 3 - GOLD', 0, -1, 16, 'rgba(46,230,107,.95)', 'center', 900);
  DL.txt('812 / 1000 - MAIL ON TIME', 0, 15, 9, 'rgba(46,230,107,.85)', 'center', 800);
  x.restore();
  // three medal discs on ribbons under the stamp
  ['#ffc23d', '#d8dee4', '#e08a4c'].forEach((c, i) => {
    const mx = cx - 44 + i * 44, my = cy + 52;
    x.fillStyle = i === 0 ? '#c2542a' : '#274b63';
    x.beginPath(); x.moveTo(mx - 8, my - 24); x.lineTo(mx, my - 8);
    x.lineTo(mx + 8, my - 24); x.lineTo(mx + 4, my - 26);
    x.lineTo(mx, my - 15); x.lineTo(mx - 4, my - 26); x.closePath(); x.fill();
    x.beginPath(); x.arc(mx, my, 13, 0, 7); x.fillStyle = c; x.fill();
    x.beginPath(); x.arc(mx, my, 9, 0, 7);
    x.strokeStyle = 'rgba(90,58,20,.6)'; x.lineWidth = 1.6; x.stroke();
    DL.txt('★', mx, my + 5, 12, '#7a4a10', 'center', 900);
  });
};

// Photo strip: 4 mini frames of the sortie (ring, wall, final, hangar)
// with white borders and captions, like prints pinned to the debrief.
DL.drawPhotoStrip = (a, b) => {
  const x = DL.x;
  const frame = (i, label, draw) => {
    const fx = a + i * 92;
    x.save(); x.translate(fx + 42, b + 24); x.rotate((i % 2 ? 1 : -1) * 0.03);
    x.fillStyle = '#f7ecd4'; x.fillRect(-42, -24, 84, 52);
    x.save(); x.beginPath(); x.rect(-38, -20, 76, 36); x.clip();
    draw(); x.restore();
    DL.txt(label, 0, 26, 8, '#37424e', 'center', 800);
    x.restore();
  };
  const sky = (c0, c1) => { const g = x.createLinearGradient(0, -20, 0, 16);
    g.addColorStop(0, c0); g.addColorStop(1, c1);
    x.fillStyle = g; x.fillRect(-38, -20, 76, 36); };
  const miniPlane = (px, py, s) => {
    x.fillStyle = '#f3e3c2'; x.fillRect(px - 22 * s, py - 3 * s, 44 * s, 6 * s);
    x.fillStyle = '#ff7a3c'; x.fillRect(px - 22 * s, py - 3 * s, 7 * s, 6 * s);
    x.fillRect(px + 15 * s, py - 3 * s, 7 * s, 6 * s);
    x.beginPath(); x.ellipse(px, py + 4 * s, 7 * s, 11 * s, 0, 0, 7);
    x.fillStyle = '#f7ecd4'; x.fill();
    x.beginPath(); x.arc(px, py + 8 * s, 3.4 * s, 0, 7);
    x.fillStyle = '#ff7a3c'; x.fill();
  };
  frame(0, 'RING 3/8', () => {
    sky('#33506e', '#f2c184');
    for (let i = 0; i < 16; i++) {
      const a0 = i / 16 * Math.PI * 2;
      x.beginPath(); x.arc(0, -4, 15, a0, a0 + 0.32);
      x.strokeStyle = i % 2 ? '#f3e3c2' : '#ff7a3c'; x.lineWidth = 3.4; x.stroke();
    }
    miniPlane(0, 6, 0.8);
  });
  frame(1, 'THE WALL', () => {
    sky('#5d7d99', '#e8a05c');
    const g = x.createLinearGradient(2, 0, 38, 0);
    g.addColorStop(0, 'rgba(255,140,60,0)'); g.addColorStop(1, 'rgba(255,120,40,.9)');
    x.fillStyle = g; x.fillRect(2, -20, 36, 36);
    x.fillStyle = '#8a5a3c'; x.fillRect(-38, 10, 76, 6);
    miniPlane(-12, 0, 0.9);
  });
  frame(2, 'FINAL 27', () => {
    sky('#33506e', '#d9b48c');
    x.beginPath(); x.moveTo(-7, -8); x.lineTo(7, -8); x.lineTo(26, 16);
    x.lineTo(-26, 16); x.closePath(); x.fillStyle = '#1c2733'; x.fill();
    x.strokeStyle = '#f4ead8'; x.lineWidth = 2; x.setLineDash([4, 4]);
    x.beginPath(); x.moveTo(0, -6); x.lineTo(0, 15); x.stroke(); x.setLineDash([]);
    DL.txt('27', 0, 10, 11, '#f4ead8', 'center', 900);
  });
  frame(3, 'HOME', () => {
    sky('#c98d6a', '#f2b183');
    x.beginPath(); x.moveTo(-30, 16); x.lineTo(-30, -2);
    x.bezierCurveTo(-30, -18, 30, -18, 30, -2); x.lineTo(30, 16);
    x.closePath(); x.fillStyle = '#33506e'; x.fill();
    miniPlane(0, 6, 1);
  });
};
