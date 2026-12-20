// Bottom strip plek RIMELINE: 6 round dials, annunciator grid,
// throttle quadrant and stick, all in one navy band.
DL.gauge = (cx, cy, r, label, val, min, max, unit) => {
  const x = DL.x;
  DL.txt(label, cx, cy - r - 6, 10.5, '#dfe9ee', 'center', 800);
  x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fillStyle = '#0d1c2e'; x.fill();
  x.strokeStyle = 'rgba(200,220,238,.55)'; x.lineWidth = 1.6; x.stroke();
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.75 + i / 10 * Math.PI * 1.5;
    x.beginPath();
    x.moveTo(cx + Math.cos(a) * (r - 7), cy + Math.sin(a) * (r - 7));
    x.lineTo(cx + Math.cos(a) * (r - 2), cy + Math.sin(a) * (r - 2));
    x.strokeStyle = i > 7 ? DL.C.red : '#dfe9ee'; x.lineWidth = 1.6; x.stroke();
  }
  const a = Math.PI * 0.75 +
    (Math.min(max, Math.max(min, val)) - min) / (max - min) * Math.PI * 1.5;
  x.beginPath(); x.moveTo(cx, cy);
  x.lineTo(cx + Math.cos(a) * (r - 9), cy + Math.sin(a) * (r - 9));
  x.strokeStyle = '#ffffff'; x.lineWidth = 2.6; x.stroke();
  x.beginPath(); x.arc(cx, cy, 4, 0, 7); x.fillStyle = DL.C.orange; x.fill();
  DL.txt(DL.fmt(val), cx, cy + r * 0.62, 14, '#ffffff', 'center', 900);
  if (unit) DL.txt(unit, cx, cy + r * 0.62 + 12, 8.5, DL.C.mute, 'center');
};
DL.drawBottomStrip = () => {
  const S = DL.S, x = DL.x;
  x.fillStyle = '#081422'; x.fillRect(0, 596, DL.W, 102);
  x.fillStyle = 'rgba(148,180,205,.35)'; x.fillRect(0, 596, DL.W, 1.5);
  const dials = [
    ['AIRSPEED', S.speed, 0, 140, 'KT'], ['ATTITUDE', Math.abs(S.bank), 0, 45, 'BANK'],
    ['ALTIMETER', S.alt, 0, 4000, 'FT'], ['HEADING', S.heading, 0, 360, 'DEG'],
    ['VERT SPEED', Math.abs(S.vs), 0, 1000, 'FPM'], ['FUEL', S.fuel, 0, 160, 'KG'],
  ];
  dials.forEach((d, i) => DL.gauge(58 + i * 104, 650, 34, ...d));
  // annunciator
  DL.panel(692, 606, 218, 84, 'rgba(13,28,46,.96)');
  DL.txt('ANNUNCIATOR', 801, 622, 10.5, '#dfe9ee', 'center', 800);
  const lamps = [['FILTER', 1], ['POWER LOW', S.filter > 50], ['STALL', 0],
    ['BINGO', S.fuel < 30], ['DUST WALL', S.dustEta > 0], ['MAIL', S.mail > 0],
    ['GEAR', S.gear], ['FLAPS', S.flaps > 0], ['CHT HOT', DL.cht() > 285]];
  lamps.forEach(([name, on], i) => {
    const lx = 700 + (i % 3) * 70, ly = 628 + Math.floor(i / 3) * 20;
    DL.rr(lx, ly, 64, 16, 3);
    x.fillStyle = on ? DL.C.amber : 'rgba(255,255,255,.10)'; x.fill();
    DL.txt(name, lx + 32, ly + 12, 9, on ? '#10161c' : '#7d94a8', 'center', 900);
  });
  DL.throttleStick();
};
