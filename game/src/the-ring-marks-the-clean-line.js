// Segmented orange/cream ring behind the hero, RIMELINE style, with a
// soft halo, centre tick marks and a slowly rotating highlight segment
// so the clean line feels alive in play (frozen still in shot mode).
DL.drawRing = (cx, cy, r) => {
  const x = DL.x, t = DL.S.t;
  const halo = x.createRadialGradient(cx, cy, r * 0.55, cx, cy, r * 1.45);
  halo.addColorStop(0, 'rgba(255,190,110,.16)');
  halo.addColorStop(1, 'rgba(255,190,110,0)');
  x.fillStyle = halo; x.fillRect(cx - r * 1.5, cy - r * 1.5, r * 3, r * 3);
  DL.pill(cx - 104, cy - r - 30, 208, 22, 'rgba(10,22,38,.88)',
    `RING ${DL.S.ring}/${DL.S.rings} - DEAD CENTRE +400`, DL.C.amber, 12.5);
  for (let i = 0; i < 24; i++) {
    const a0 = i / 24 * Math.PI * 2, a1 = a0 + Math.PI * 2 / 24 * 0.82;
    x.beginPath(); x.arc(cx, cy, r, a0, a1);
    x.strokeStyle = i % 2 ? '#f7e8c8' : '#ff6a26'; x.lineWidth = 14; x.stroke();
    x.beginPath(); x.arc(cx, cy, r - 5, a0, a1);
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2.4; x.stroke();
  }
  // rotating highlight chasing around the ring
  const ha = (t * 0.7) % (Math.PI * 2);
  x.beginPath(); x.arc(cx, cy, r, ha, ha + 0.5);
  x.strokeStyle = 'rgba(255,246,218,.95)'; x.lineWidth = 15; x.stroke();
  // centre cross ticks: dead centre is worth +400, mark it
  x.strokeStyle = 'rgba(247,236,212,.85)'; x.lineWidth = 2.4; x.lineCap = 'round';
  [[0, -16, 0, -7], [0, 7, 0, 16], [-16, 0, -7, 0], [7, 0, 16, 0]].forEach(
    ([a, b, c, d]) => { x.beginPath(); x.moveTo(cx + a, cy + b);
      x.lineTo(cx + c, cy + d); x.stroke(); });
  DL.glowDot(cx, cy, 3.2, 'rgba(255,220,150,.9)', 3);
};
// Grit streaks inside the dust wall, depth-scaled, blowing leftwards.
DL.drawDustParticles = () => {
  const x = DL.x, t = DL.S.t;
  for (let i = 0; i < 76; i++) {
    const depth = DL.rand(i * 3 + 1);
    const px = 700 + ((DL.rand(i * 7) * 460 - t * (26 + depth * 66)) % 460 + 460) % 460;
    const py = 90 + DL.rand(i * 11) * 396 + Math.sin(t * 2.6 + i * 1.7) * 5;
    x.fillStyle = `rgba(255,${186 + depth * 42 | 0},112,${0.3 + depth * 0.55})`;
    const sz = 1.7 + depth * 3.4;
    x.fillRect(px, py, sz * 2.6, sz * 0.72);
  }
};
