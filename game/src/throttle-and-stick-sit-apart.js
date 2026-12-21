// Throttle quadrant + stick at bottom right, big and apart (formula 4).
DL.throttleStick = () => {
  const x = DL.x, S = DL.S;
  DL.panel(922, 606, 196, 84, 'rgba(13,28,46,.96)');
  DL.txt('THROTTLE', 1020, 622, 11, '#dfe9ee', 'center', 800);
  DL.txt('FULL', 934, 640, 9.5, DL.C.mute); DL.txt('IDLE', 934, 684, 9.5, DL.C.mute);
  x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(972, 630, 14, 52);
  const ty = 630 + (1 - S.throttle / 100) * 40;
  DL.rr(958, ty, 42, 15, 5); x.fillStyle = '#ff7a3c'; x.fill();
  x.fillStyle = '#37424e'; x.fillRect(958, ty + 6, 42, 3);
  DL.txt(S.throttle + '%', 1096, 664, 27, '#ffffff', 'right', 900);
  DL.txt('RPM 19-100', 1096, 680, 10, DL.C.mute, 'right');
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
