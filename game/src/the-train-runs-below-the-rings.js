// The Red Mesa freight really runs below the rings now (v16): rails and
// sleepers across the ground band, a locomotive with headlight and
// smoke, lit mail/freight cars trailing behind the hero. Drawn before
// the hero and panels, so it never covers the radio bar or a number.
DL.train = { cars: 14, speedKt: 38, name: 'Red Mesa freight' };
DL.trainX = () => 600 + ((DL.S.t * 34) % 820);
DL.drawTrain = (railY = 508) => {
  const x = DL.x, t = DL.S.t;
  // ballast, sleepers, twin rails with a steel glint
  x.fillStyle = 'rgba(90,62,40,.55)'; x.fillRect(0, railY + 2, DL.W, 9);
  x.fillStyle = '#5c4632';
  for (let px = 6; px < DL.W; px += 26) x.fillRect(px, railY + 3, 15, 5);
  x.fillStyle = '#d8dee4'; x.fillRect(0, railY, DL.W, 2.4);
  x.fillStyle = 'rgba(216,222,228,.65)'; x.fillRect(0, railY + 7, DL.W, 1.8);
  const headX = DL.trainX();
  const carCols = ['#7a4a30', '#15917b', '#c2542a', '#8a6a3e', '#5c6e7a'];
  const car = (cx, col, label) => {
    x.fillStyle = 'rgba(60,34,18,.35)';
    x.beginPath(); x.ellipse(cx + 26, railY + 4, 30, 4, 0, 0, 7); x.fill();
    DL.rr(cx, railY - 30, 52, 26, 4); x.fillStyle = col; x.fill();
    x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(cx, railY - 30, 52, 5);
    x.strokeStyle = 'rgba(30,22,16,.5)'; x.lineWidth = 1.6;
    for (let i = 1; i < 4; i++) {
      x.beginPath(); x.moveTo(cx + i * 13, railY - 30);
      x.lineTo(cx + i * 13, railY - 4); x.stroke();
    }
    DL.glowDot(cx + 12, railY - 18, 3.4, 'rgba(255,205,120,.9)', 3);
    DL.glowDot(cx + 38, railY - 18, 3.4, 'rgba(255,205,120,.9)', 3);
    x.fillStyle = '#ffd98a'; // lit slit windows
    x.fillRect(cx + 8, railY - 22, 9, 7); x.fillRect(cx + 34, railY - 22, 9, 7);
    if (label) DL.txt(label, cx + 26, railY - 8, 8.5, '#f7ecd4', 'center', 900);
    x.fillStyle = '#232a30';
    [cx + 11, cx + 41].forEach((wx) => {
      x.beginPath(); x.arc(wx, railY - 1, 5.5, 0, 7); x.fill();
      x.beginPath(); x.arc(wx, railY - 1, 2.2, 0, 7);
      x.fillStyle = '#c9d4dc'; x.fill(); x.fillStyle = '#232a30';
    });
  };
  for (let i = 4; i >= 0; i--)
    car(headX - 64 - (i + 1) * 58, carCols[i], i === 1 ? 'MAIL' : i === 3 ? 'DS-16' : '');
  // locomotive: boiler, cab with lit window, stack smoke, cowcatcher
  const lx = headX - 64;
  x.fillStyle = 'rgba(60,34,18,.35)';
  x.beginPath(); x.ellipse(lx + 34, railY + 4, 38, 4.5, 0, 0, 7); x.fill();
  DL.rr(lx, railY - 26, 46, 20, 7); x.fillStyle = '#37424e'; x.fill();
  x.fillStyle = '#ff7a3c'; x.fillRect(lx, railY - 13, 46, 5);
  DL.rr(lx - 22, railY - 42, 26, 38, 4); x.fillStyle = '#274b63'; x.fill();
  x.fillStyle = '#ffd98a'; x.fillRect(lx - 17, railY - 37, 15, 13);
  x.strokeStyle = '#232a30'; x.lineWidth = 1.6;
  x.strokeRect(lx - 17, railY - 37, 15, 13);
  x.fillStyle = '#232a30'; x.fillRect(lx + 32, railY - 40, 9, 16); // stack
  x.fillRect(lx + 29, railY - 43, 15, 5);
  x.beginPath(); x.arc(lx + 18, railY - 30, 6, 0, 7); // steam dome
  x.fillStyle = '#c9a24c'; x.fill();
  for (let k = 0; k < 5; k++) {
    const u = ((t * 0.9 + k / 5) % 1);
    x.beginPath();
    x.arc(lx + 36 - u * 44, railY - 48 - u * 30, 5 + u * 11, 0, 7);
    x.fillStyle = `rgba(242,240,236,${0.55 * (1 - u)})`; x.fill();
  }
  x.beginPath(); // cowcatcher
  x.moveTo(lx + 46, railY - 4); x.lineTo(lx + 64, railY - 1);
  x.lineTo(lx + 46, railY - 20); x.closePath();
  x.fillStyle = '#c2542a'; x.fill();
  DL.glowDot(lx + 50, railY - 24, 5.6, 'rgba(255,230,170,.98)', 5.2);
  x.fillStyle = '#232a30';
  [lx - 12, lx + 12, lx + 36].forEach((wx, i) => {
    x.beginPath(); x.arc(wx, railY - 2, i === 1 ? 8 : 6, 0, 7); x.fill();
    x.beginPath(); x.arc(wx, railY - 2, 2.6, 0, 7);
    x.fillStyle = '#c9d4dc'; x.fill(); x.fillStyle = '#232a30';
  });
  DL.rr(lx - 28, railY - 60, 124, 16, 5); x.fillStyle = 'rgba(10,22,38,.82)'; x.fill();
  DL.txt('RED MESA FREIGHT', lx + 34, railY - 48, 8.5, '#f7ecd4', 'center', 900);
};
