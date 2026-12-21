// SCREEN 2/4 LANDING — plek RIMELINE final: decision top-left, final panel
// top-right, runway trapezoid centre, cream landing-check card, fuel/radio.
// v16: tower + windsock + approach flashers + PAPI glow + tire marks +
// dust haze + lit villages fill the empty sides; numbers unchanged.
DL.presetLanding = () => Object.assign(DL.S, {
  speed: 62, alt: 640, filter: 81, fuel: 43, mail: 1, gear: true, flaps: 1,
  throttle: 44, vs: -420, heading: 270, dustEta: 0, homeIn: 96, bank: -4,
});
DL.drawLanding = () => {
  const x = DL.x, S = DL.S;
  DL.drawDesert(430);
  DL.drawVillage(930, 442, 0.9);
  DL.drawVillage(110, 472, 0.7);
  DL.drawTower(318, 500, 1.04);
  DL.drawWindsock(922, 518, 1.14);
  DL.drawDustHaze(430);
  // runway trapezoid
  x.beginPath();
  x.moveTo(560, 252); x.lineTo(720, 252); x.lineTo(918, 588); x.lineTo(362, 588);
  x.closePath(); x.fillStyle = '#1c2733'; x.fill();
  x.strokeStyle = '#e8e2d2'; x.lineWidth = 3; x.stroke();
  // asphalt texture: expansion joints in perspective
  x.strokeStyle = 'rgba(255,255,255,.07)'; x.lineWidth = 2;
  for (let i = 1; i < 7; i++) {
    const u = i / 7, y = 252 + u * u * 336, half = 80 + u * u * 198;
    x.beginPath(); x.moveTo(640 - half, y); x.lineTo(640 + half, y); x.stroke();
  }
  DL.drawRunwayWear();
  x.setLineDash([24, 20]); x.beginPath(); x.moveTo(640, 264); x.lineTo(640, 584);
  x.strokeStyle = '#f4ead8'; x.lineWidth = 5; x.stroke(); x.setLineDash([]);
  DL.txt('27', 640, 428, 46, '#f4ead8', 'center', 900);
  x.fillStyle = '#f4ead8';
  for (let i = 0; i < 6; i++) x.fillRect(448 + i * 68, 548, 26, 34);
  // edge lights with halos, growing toward the viewer
  for (let i = 0; i < 8; i++) {
    const u = i / 7, y = 262 + u * 318, spread = 84 + u * 188;
    DL.glowDot(640 - spread, y, 3 + u * 3, 'rgba(255,217,138,.9)', 3);
    DL.glowDot(640 + spread, y, 3 + u * 3, 'rgba(255,217,138,.9)', 3);
  }
  DL.drawApproachLights();
  // PAPI left of threshold, lamps glowing
  DL.panel(398, 392, 34, 92, 'rgba(10,22,38,.95)');
  DL.txt('PAPI', 415, 388, 11, '#ffffff', 'center', 900);
  ['#ffffff', '#ffffff', '#ff5a46', '#ff5a46'].forEach((c, i) => {
    const ly = 408 + i * 20;
    const halo = x.createRadialGradient(415, ly, 2, 415, ly, 19);
    halo.addColorStop(0, c); halo.addColorStop(1, 'rgba(255,200,120,0)');
    x.fillStyle = halo; x.beginPath(); x.arc(415, ly, 19, 0, 7); x.fill();
    x.beginPath(); x.arc(415, ly, 7, 0, 7); x.fillStyle = c; x.fill();
    x.beginPath(); x.arc(412, ly - 2, 2.2, 0, 7);
    x.fillStyle = 'rgba(255,255,255,.9)'; x.fill();
  });
  DL.drawTopStrip();
  DL.drawHeadingTape(640, 34);
  // decision top-left
  DL.panel(14, 44, 330, 150);
  DL.x.fillStyle = DL.C.orange; DL.x.fillRect(14, 44, 330, 3);
  DL.txt('DECISION - FINAL RWY 27', 28, 68, 13, DL.C.amber, 'left', 900);
  DL.pill(196, 50, 140, 24, '#c62f22', 'SHORT FINAL - 9s', '#ffffff', 11.5);
  DL.rr(22, 76, 314, 52, 8); x.fillStyle = 'rgba(46,230,107,.12)'; x.fill();
  x.strokeStyle = DL.C.green; x.lineWidth = 1.4; x.stroke();
  x.beginPath(); x.arc(46, 102, 14, 0, 7); x.fillStyle = DL.C.green; x.fill();
  DL.txt('1', 46, 108, 15, '#10161c', 'center', 900);
  DL.txt('LAND NOW - RWY 27', 70, 96, 14, '#ffffff', 'left', 900);
  DL.txt(`approach ${S.speed} kt - braking -30% dust`, 70, 113, 11.5, '#ffd9a8');
  DL.txt('mail secured - full pay', 70, 127, 11.5, '#9fd8cb');
  DL.rr(22, 134, 314, 52, 8); x.fillStyle = 'rgba(255,255,255,.05)'; x.fill();
  x.strokeStyle = '#4db8e8'; x.stroke();
  x.beginPath(); x.arc(46, 160, 14, 0, 7); x.fillStyle = '#4db8e8'; x.fill();
  DL.txt('2', 46, 166, 15, '#10161c', 'center', 900);
  DL.txt('GO AROUND - CLIMB 1,500', 70, 154, 14, '#ffffff', 'left', 900);
  DL.txt(`power ${DL.power()}% climbs +120 fpm - burn 9 kg`, 70, 171, 11.5, '#ffd9a8');
  DL.txt('second look - wind may ease 14 → 9 kt', 70, 185, 11.5, '#9fd8cb');
  // final panel top-right
  DL.panel(936, 44, 330, 150);
  DL.txt('FINAL - RWY 27 KESTREL FLAT', 950, 68, 13, '#ffffff', 'left', 900);
  DL.txt(`${S.speed} KT`, 950, 104, 34, '#ffffff', 'left', 900);
  DL.txt(`approach ${S.speed} kt - stall ${DL.stall()} (clean 44)`, 1052, 98, 12, DL.C.amber);
  DL.txt(`${DL.fmt(S.alt)} FT`, 950, 142, 30, '#ffffff', 'left', 900);
  DL.txt(`AGL 260 - V/S ${S.vs} fpm`, 1068, 132, 12, '#dfe9ee');
  DL.txt('ON PATH 3.0° - PAPI 2 RED 2 WHITE', 950, 162, 12, DL.C.green, 'left', 800);
  DL.txt('wind 250/14 - cross 7 kt - crab 5°', 950, 180, 12, '#dfe9ee');
  DL.pill(950, 206, 132, 26, DL.C.green, 'HOLD THE CRAB', '#10161c', 12.5);
  // cream landing check card
  DL.rr(1052, 392, 200, 132, 10); x.fillStyle = '#f7ecd4'; x.fill();
  DL.txt('SORTIE LOG - 4/4 DONE', 1068, 418, 13, '#37424e', 'left', 900);
  ['DEPART KESTREL FLAT', 'WALL PUNCHED - FILTER 81%', 'RINGS 8/8 - CHAIN x8',
   'MAIL SECURED - 1 SACK LEFT', 'GEAR + FLAPS DOWN']
    .forEach((s, i) => DL.txt('✓ ' + s, 1068, 442 + i * 17, 11, '#37424e', 'left', 700));
  // fuel bottom-left, radio bottom-right, centre pill
  DL.panel(14, 500, 330, 84);
  DL.txt(`FUEL ${S.fuel}/${S.tank} kg - 16 MIN - ${DL.rangeKm()} KM RANGE`, 28, 526, 13, '#ffffff', 'left', 900);
  DL.txt(`BINGO ${S.bingo} kg - RWY 27 inside gold arc`, 28, 548, 12, DL.C.green, 'left', 800);
  DL.txt('wind 250/14G20 - shear 22 kt', 28, 568, 11.5, DL.C.mute);
  DL.pill(452, 498, 376, 26, DL.C.amber,
    `FILTER 81% - POWER 57% - GEAR DOWN - BRAKING -30% DUST`, '#10161c', 12);
  DL.panel(742, 548, 524, 36);
  DL.txt('RADIO - KESTREL TOWER: Wind 250 at 14, gusting 20. RWY 27, cleared land.',
    1004, 571, 12, '#f7ecd4', 'center', 700);
  DL.drawBottomStrip();
  DL.drawFooter();
};
