// SCREEN 4/4 HANGAR — plek RIMELINE: sunset, arched hangar centre-left with
// big side-profile plane, fleet cards bottom-left, board + turnaround right.
// v16: string lights, bunting, poster, shelves, crates/barrels/tool cart,
// ladder, spare prop, four mechanics at work, light shaft + dust motes.
DL.drawHangar = () => {
  const x = DL.x, S = DL.S;
  const g = x.createLinearGradient(0, 0, 0, DL.H);
  g.addColorStop(0, '#2c4a6e'); g.addColorStop(0.45, '#c98d6a');
  g.addColorStop(0.72, '#f2b183'); g.addColorStop(1, '#e8d9bd');
  x.fillStyle = g; x.fillRect(0, 0, DL.W, DL.H);
  DL.drawCloud(180, 150, 0.7, 'rgba(247,220,190,.5)');
  DL.drawBirds(700, 120, 5, 0.65);
  // distant strata mesas flanking the hangar at sunset
  const mesaSil = (pts, fill) => { x.beginPath(); pts.forEach(([a, b], i) =>
    i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fillStyle = fill; x.fill(); };
  mesaSil([[0, 560], [0, 452], [64, 402], [150, 402], [196, 452], [196, 560]], 'rgba(90,58,44,.55)');
  mesaSil([[820, 560], [820, 470], [880, 424], [960, 424], [1000, 470], [1000, 560]], 'rgba(90,58,44,.45)');
  x.fillStyle = '#e8dcc4'; x.fillRect(0, 560, DL.W, 160); // apron
  x.strokeStyle = 'rgba(140,110,80,.4)'; x.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    x.beginPath(); x.moveTo(i * 190, 560); x.lineTo(i * 190 - 60, 720); x.stroke();
  }
  x.beginPath(); x.moveTo(0, 612); x.lineTo(1280, 612); x.stroke();
  DL.drawTopStrip();
  DL.txt('HANGAR - KESTREL FLAT', 18, 66, 30, '#ffffff', 'left', 900);
  DL.rr(18, 76, 560, 26, 6); x.fillStyle = 'rgba(10,22,38,.92)'; x.fill();
  DL.txt('DAY 3 - The dust band sits at 900 ft - OAT 31°C - 3/9 sorties graded - best A',
    28, 94, 13, '#ffffff', 'left', 700);
  DL.pill(18, 108, 330, 24, DL.C.amber,
    `NEXT: ${DL.sorties[S.sortie][0].toUpperCase()} - FILTER DUE`, '#10161c', 12);
  // hangar arch with a lit interior gradient
  const arch = () => {
    x.beginPath();
    x.moveTo(120, 560); x.lineTo(120, 300);
    x.bezierCurveTo(120, 170, 300, 128, 470, 128);
    x.bezierCurveTo(640, 128, 820, 170, 820, 300); x.lineTo(820, 560); x.closePath();
  };
  arch();
  const ig = x.createLinearGradient(0, 128, 0, 560);
  ig.addColorStop(0, '#3d5a78'); ig.addColorStop(0.55, '#33506e');
  ig.addColorStop(1, '#5c4632');
  x.fillStyle = ig; x.fill();
  x.strokeStyle = 'rgba(20,36,54,.8)'; x.lineWidth = 3; x.stroke();
  x.save(); arch(); x.clip();
  x.strokeStyle = 'rgba(255,255,255,.10)'; x.lineWidth = 2;
  for (let i = 1; i < 7; i++) {
    x.beginPath(); x.moveTo(120 + i * 100, 560);
    x.bezierCurveTo(120 + i * 100, 300, 300 + i * 28, 150, 470, 132); x.stroke();
  }
  // hanging work lamps from the crown
  [300, 640].forEach((lx) => {
    x.strokeStyle = 'rgba(20,26,34,.85)'; x.lineWidth = 2.4;
    x.beginPath(); x.moveTo(lx, 140); x.lineTo(lx, 196); x.stroke();
    x.beginPath(); x.moveTo(lx - 17, 212); x.lineTo(lx, 194); x.lineTo(lx + 17, 212);
    x.closePath(); x.fillStyle = '#37424e'; x.fill();
    DL.glowDot(lx, 214, 5, 'rgba(255,220,150,.95)', 4.2);
  });
  DL.drawStringLights(252, 246, 772, 242, 40, 13);
  DL.drawHangarAir();
  x.restore();
  DL.txt('KESTREL AIR SERVICE', 470, 196, 25, '#f7ecd4', 'center', 900);
  DL.drawHangarProps(); // bunting, poster, shelf, crates, cart, ladder
  DL.drawSidePlane(462, 368, 1.02);
  // fuel truck with hose snaking to the belly + beacon
  x.strokeStyle = '#37424e'; x.lineWidth = 5; x.lineCap = 'round';
  x.beginPath(); x.moveTo(716, 512);
  x.bezierCurveTo(660, 540, 610, 470, 566, 428); x.stroke();
  x.fillStyle = '#c2542a'; DL.rr(716, 492, 104, 52, 8); x.fill();
  x.fillStyle = 'rgba(255,255,255,.2)'; x.fillRect(716, 492, 104, 7);
  DL.rr(742, 470, 56, 30, 12); x.fillStyle = '#f7ecd4'; x.fill();
  x.fillStyle = '#9fd0e8'; x.fillRect(750, 476, 18, 14); x.fillRect(774, 476, 16, 14);
  DL.txt('FUEL', 770, 522, 15, '#f7ecd4', 'center', 900);
  DL.txt('WIND 250/14', 770, 464, 10, '#37424e', 'center', 800);
  if ((S.t % 1.4) < 0.8) DL.glowDot(770, 466, 3.6, 'rgba(255,170,60,.95)', 3.6);
  [[742, 550], [796, 550]].forEach(([wx, wy]) => {
    x.beginPath(); x.arc(wx, wy, 13, 0, 7); x.fillStyle = '#232a30'; x.fill();
    x.beginPath(); x.arc(wx, wy, 5.5, 0, 7); x.fillStyle = '#c9d4dc'; x.fill();
  });
  // windsock flag on the arch corner, streaming
  x.strokeStyle = '#37424e'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(820, 512); x.lineTo(820, 452); x.stroke();
  const flap = Math.sin(S.t * 7) * 4;
  x.fillStyle = '#ff7a3c'; x.beginPath();
  x.moveTo(820, 452); x.lineTo(856, 460 + flap); x.lineTo(820, 470); x.closePath(); x.fill();
  x.fillStyle = '#f7ecd4'; x.beginPath();
  x.moveTo(820, 458); x.lineTo(844, 462 + flap * 0.7); x.lineTo(820, 466);
  x.closePath(); x.fill();
  // crew at work: clipboard, ladder reach, wheel crouch, hose hand
  DL.drawMechanic(232, 556, 0.98, 'stand', '#274b63');
  DL.drawMechanic(592, 472, 1.0, 'reach', '#7a3a26');
  DL.drawMechanic(514, 514, 1.02, 'crouch', '#1f4d3a');
  DL.drawMechanic(684, 556, 0.98, 'hose', '#5c4a1e');
  DL.pill(252, 522, 436, 28, 'rgba(10,22,38,.94)',
    'de-dusted - fuelled +117 kg to 160 - filter changed - band at 900 ft', '#f7ecd4', 12.5);
  DL.drawCactusRich(52, 562, 0.95);
  DL.drawTree(96, 562, 0.8, false);
  // fleet cards bottom-left (v18: compact rows, atlas takes the right half)
  DL.panel(14, 574, 826, 118);
  DL.txt('FLEET - 3 AIRFRAMES', 28, 596, 12.5, '#ffffff', 'left', 900);
  DL.airframes.forEach((a, i) => {
    const by = 604 + i * 29;
    DL.rr(28, by, 386, 25, 6);
    x.fillStyle = i === 0 ? 'rgba(255,122,60,.22)' : 'rgba(255,255,255,.06)'; x.fill();
    x.strokeStyle = i === 0 ? DL.C.orange : 'rgba(148,180,205,.4)'; x.lineWidth = 1.4; x.stroke();
    DL.txt(a.name, 40, by + 17, 12.5, '#ffffff', 'left', 900);
    DL.txt(`stall ${a.stall} - cruise ${a.cruise} kt - filter ${a.filterRate}/s`,
      402, by + 17, 11, '#dfe9ee', 'right');
  });
  // v18 GLACIERMAIL atlas: multiplication visualised — 5 named stops,
  // canyon route, dust band over The Slot, you-are-here marker.
  DL.txt('ROUTE ATLAS - 5 STOPS x 9 SORTIES', 440, 596, 12.5, DL.C.amber, 'left', 900);
  const ax = 440, ay = 604, aw = 384, ah = 80;
  DL.rr(ax, ay, aw, ah, 8); x.fillStyle = '#12283e'; x.fill();
  x.strokeStyle = 'rgba(148,180,205,.45)'; x.lineWidth = 1.4; x.stroke();
  x.save(); DL.rr(ax, ay, aw, ah, 8); x.clip();
  // canyon walls top/bottom
  x.fillStyle = 'rgba(196,124,62,.55)';
  x.beginPath(); x.moveTo(ax, ay); x.lineTo(ax + aw, ay);
  x.lineTo(ax + aw, ay + 16); x.lineTo(ax + 250, ay + 26);
  x.lineTo(ax + 120, ay + 14); x.lineTo(ax, ay + 24); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(ax, ay + ah); x.lineTo(ax + aw, ay + ah);
  x.lineTo(ax + aw, ay + ah - 18); x.lineTo(ax + 240, ay + ah - 12);
  x.lineTo(ax + 110, ay + ah - 24); x.lineTo(ax, ay + ah - 14); x.closePath(); x.fill();
  // dust band blob over the middle stops
  const dg2 = x.createRadialGradient(ax + 205, ay + 40, 4, ax + 205, ay + 40, 86);
  dg2.addColorStop(0, 'rgba(232,150,70,.65)'); dg2.addColorStop(1, 'rgba(232,150,70,0)');
  x.fillStyle = dg2; x.fillRect(ax + 110, ay, 200, ah);
  DL.txt('DUST BAND', ax + 205, ay + 15, 9.5, '#ffd9a8', 'center', 900);
  // route line through the 5 stops
  const pts = DL.stops.map((s) => [ax + 26 + s.x * (aw - 52), ay + 12 + (1 - s.y) * (ah - 26)]);
  x.strokeStyle = '#ffc23d'; x.lineWidth = 2.6; x.setLineDash([7, 5]);
  x.beginPath(); pts.forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py));
  x.stroke(); x.setLineDash([]);
  pts.forEach(([px, py], i) => {
    const here = i === DL.stopIndex;
    x.beginPath(); x.arc(px, py, here ? 8 : 6, 0, 7);
    x.fillStyle = here ? '#ff7a3c' : '#f7ecd4'; x.fill();
    x.strokeStyle = '#10161c'; x.lineWidth = 1.6; x.stroke();
    DL.txt(String(i + 1), px, py + 3.5, 9, '#10161c', 'center', 900);
    DL.txt(DL.stops[i].name.toUpperCase(), px, py + (i % 2 ? -13 : 20),
      9.5, here ? '#ffc23d' : '#e6eef4', 'center', 900);
  });
  x.restore();
  // sortie board right
  DL.panel(856, 44, 410, 252);
  DL.txt('SORTIE BOARD - 9', 872, 70, 13.5, '#ffffff', 'left', 900);
  DL.sorties.forEach(([name, job, pay], i) => {
    const y = 94 + i * 22, done = i < S.sortie, now = i === S.sortie;
    if (now) { x.fillStyle = 'rgba(255,194,61,.20)'; x.fillRect(864, y - 15, 394, 20); }
    DL.txt(`${i + 1}. ${name}`, 872, y, 12.5,
      now ? DL.C.amber : done ? DL.C.green : '#e6eef4', 'left', now ? 900 : 700);
    DL.txt(done ? 'done' : `${job} ${DL.fmt(pay)}`, 1250, y, 11.5, DL.C.mute, 'right');
  });
  // turnaround + refit right
  DL.panel(856, 306, 410, 386);
  DL.txt('TURNAROUND - MINUTES ARE MONEY', 872, 332, 13, '#ffffff', 'left', 900);
  ['Refuel +117 kg to 160 - 9 min - 48 cr', 'Filter change - 14 min - 70 cr',
   'Dust wash airframe - 22 min - 55 cr', 'Prop dress + balance - 18 min - 95 cr',
   'Refit draft: pick 1 of 3 - 6 min - 50 cr', 'Mail cold-box swap - 4 min - 12 cr',
  ].forEach((s, i) => DL.txt(s, 872, 358 + i * 23, 12.5, '#e6eef4'));
  DL.txt('REFIT DRAFT - PICK 1 OF 3', 872, 516, 12.5, DL.C.amber, 'left', 900);
  DL.refits.forEach((r, i) => {
    DL.txt(`${i + 1} ${r.name} - ${r.cost} cr`, 872, 542 + i * 46, 13, '#ffffff', 'left', 800);
    DL.txt(`${r.effect} - bank after ${DL.fmt(S.bankCr - r.cost)}`, 890, 560 + i * 46, 11.5, '#9fd8cb');
  });
};
