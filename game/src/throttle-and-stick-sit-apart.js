// Throttle quadrant + stick at bottom right, big and apart (formula 4).
DL.throttleStick = () => {
  const x = DL.x, S = DL.S;
  // v18 GLACIERMAIL sliders: THR / FLP / DUST, values causal from state
  DL.panel(922, 606, 196, 84, 'rgba(13,28,46,.96)');
  const sliders = [
    ['THR', S.throttle, S.throttle + '%', '#ff7a3c'],
    ['FLP', S.flaps * 50, String(S.flaps), '#4db8e8'],
    ['DUST', S.filter, Math.round(S.filter) + '%', '#e8a34c'],
  ];
  sliders.forEach(([label, pct, val, color], i) => {
    const sx = 956 + i * 62;
    DL.txt(label, sx, 622, 11, '#dfe9ee', 'center', 900);
    x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(sx - 5, 630, 10, 40);
    x.fillStyle = color;
    const fillH = Math.min(100, Math.max(0, pct)) / 100 * 40;
    x.fillRect(sx - 5, 670 - fillH, 10, fillH);
    const ty = 630 + (1 - Math.min(100, Math.max(0, pct)) / 100) * 32;
    DL.rr(sx - 17, ty, 34, 13, 5); x.fillStyle = color; x.fill();
    x.fillStyle = '#10161c'; x.fillRect(sx - 17, ty + 5, 34, 3);
    DL.txt(val, sx, 686, 11.5, '#ffffff', 'center', 900);
  });
  DL.panel(1128, 606, 140, 84, 'rgba(13,28,46,.96)');
  DL.txt('STICK', 1198, 622, 11, '#dfe9ee', 'center', 800);
  x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 1.4;
  x.beginPath(); x.ellipse(1198, 672, 46, 13, 0, 0, 7); x.stroke();
  const sx = 1198 + S.bank * 0.5, sy = 640 - S.pitch * 0.4;
  x.strokeStyle = '#8fa5b8'; x.lineWidth = 5;
  x.beginPath(); x.moveTo(1198, 672); x.lineTo(sx, sy + 8); x.stroke();
  DL.rr(sx - 17, sy - 8, 34, 15, 7); x.fillStyle = '#232a30'; x.fill();
  x.beginPath(); x.arc(sx + 8, sy - 1, 4.5, 0, 7); x.fillStyle = DL.C.red; x.fill();
  DL.txt('drag / WASD', 1140, 686, 9.5, DL.C.mute);
  DL.txt(`roll ${S.bank}°`, 1256, 686, 9.5, DL.C.mute, 'right');
};
