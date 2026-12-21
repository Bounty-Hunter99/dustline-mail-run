// SCREEN 3/4 DEBRIEF — plek RIMELINE: recorder graph left, what-happened
// right, crash investigator brown panel, quote bar with score pill.
// v16: route-profile mini-map in the crash panel, GOLD stamp + medals
// on feats, event markers on the graph, photo strip in the quote bar.
// Score lines still sum to exactly 26,120.
DL.scoreLines = [
  ['Rings 8 threaded', 8000], ['Mail delivered 3 sacks', 1950],
  ['Chain x8 held', 6400], ['Dead centre x2', 700],
  ['Wall punched on time', 900], ['Landing on the marks', 1500],
  ['Gold time bonus', 6670],
];
DL.presetDebrief = () => Object.assign(DL.S, {
  filter: 81, fuel: 43, homeIn: 219, speed: 62, mail: 1, chain: 8, bank: 0,
});
DL.drawDebrief = () => {
  const x = DL.x, S = DL.S;
  const g = x.createLinearGradient(0, 0, 0, DL.H);
  g.addColorStop(0, '#101d30'); g.addColorStop(0.7, '#1c2436'); g.addColorStop(1, '#4a3423');
  x.fillStyle = g; x.fillRect(0, 0, DL.W, DL.H);
  // faint canyon strata silhouette behind the panels, dusk band low
  x.fillStyle = 'rgba(122,84,58,.20)';
  x.beginPath(); x.moveTo(0, 720); x.lineTo(0, 668); x.lineTo(220, 640);
  x.lineTo(430, 668); x.lineTo(700, 636); x.lineTo(980, 666);
  x.lineTo(1280, 642); x.lineTo(1280, 720); x.closePath(); x.fill();
  DL.drawTopStrip();
  DL.txt(`DEBRIEF - SORTIE ${S.sortie}/9 - ${DL.sortieName().toUpperCase()}`,
    18, 66, 30, '#ffffff', 'left', 900);
  DL.txt('The Dustline Run - Kestrel Flat to Red Mesa - mail delivered', 18, 90, 14, '#dfe9ee');
  DL.panel(1002, 38, 264, 82);
  DL.txt('LANDING GRADE', 1134, 60, 11.5, DL.C.mute, 'center', 800);
  DL.txt('A', 1036, 106, 46, DL.C.green, 'left', 900);
  DL.txt('812 / 1000', 1096, 92, 19, '#ffffff', 'left', 800);
  DL.txt('MEDAL - GOLD', 1096, 112, 11.5, DL.C.amber, 'left', 800);
  // recorder graph
  DL.panel(14, 104, 826, 356);
  DL.txt('FLIGHT RECORDER - FILTER / POWER / CHT / SPEED', 30, 130, 13, '#ffffff', 'left', 900);
  x.fillStyle = 'rgba(255,150,60,.13)'; x.fillRect(185, 146, 207, 238); // dust band 02:10-05:19
  // hatch the dust band so it reads as a hazard zone, not a flat wash
  x.save(); x.beginPath(); x.rect(185, 146, 207, 238); x.clip();
  x.strokeStyle = 'rgba(255,150,60,.09)'; x.lineWidth = 5;
  for (let hx = -220; hx < 320; hx += 34) {
    x.beginPath(); x.moveTo(185 + hx, 384); x.lineTo(185 + hx + 130, 146); x.stroke();
  }
  x.restore();
  DL.txt('DUST BAND', 197, 166, 11, DL.C.amber, 'left', 800);
  DL.txt('CLEAN AIR', 56, 372, 11, DL.C.green, 'left', 800);
  x.strokeStyle = 'rgba(255,255,255,.10)'; x.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    x.beginPath(); x.moveTo(44, 146 + i * 60); x.lineTo(812, 146 + i * 60); x.stroke();
  }
  for (let i = 0; i <= 6; i++) { // time axis
    const px = 44 + i / 6 * 768;
    x.strokeStyle = 'rgba(255,255,255,.14)';
    x.beginPath(); x.moveTo(px, 146); x.lineTo(px, 384); x.stroke();
    DL.txt(['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '11:44'][i],
      px, 398, 9.5, DL.C.mute, 'center', 700);
  }
  const series = [['filter', '#f2f2f2', 'FILTER %'], ['power', '#7fd4ff', 'POWER %'],
    ['cht', '#ff6b6b', 'CHT'], ['speed', DL.C.green, 'SPEED KT']];
  series.forEach(([kind, color, label], si) => {
    const pts = DL.trace(kind);
    x.beginPath();
    pts.forEach((v, i) => {
      const px = 44 + i / 40 * 768, py = 384 - Math.min(110, v) / 110 * 228;
      i ? x.lineTo(px, py) : x.moveTo(px, py);
    });
    x.strokeStyle = color; x.lineWidth = 2.6; x.stroke();
    DL.txt(label, 52 + si * 128, 418, 11.5, color, 'left', 900);
  });
  const kinkX = 44 + 0.399 * 768; // 04:41 punch, timeline-locked
  x.setLineDash([5, 5]); x.beginPath(); x.moveTo(kinkX, 146); x.lineTo(kinkX, 384);
  x.strokeStyle = DL.C.amber; x.lineWidth = 1.6; x.stroke(); x.setLineDash([]);
  DL.pill(kinkX - 58, 138, 116, 20, DL.C.amber, 'PUNCH 04:41', '#10161c', 10.5);
  // event markers where the story turned
  [[0.184, 'BAND IN 02:10', DL.C.green], [0.399, 'PUNCH', DL.C.amber],
   [0.634, 'SACK 07:26', DL.C.teal], [0.985, 'TD 11:44', DL.C.green]].forEach(([u, s, c]) => {
    const px = 44 + u * 768;
    x.beginPath(); x.arc(px, 384, 5, 0, 7); x.fillStyle = c; x.fill();
    x.strokeStyle = '#101d30'; x.lineWidth = 1.6; x.stroke();
    if (s !== 'PUNCH') DL.txt(s, px, 372, 9, c, 'center', 900);
  });
  DL.txt('power 68 → 57% at 04:41 - punch bought the clock', 560, 418, 11.5, DL.C.amber, 'left', 700);
  DL.txt('SINK', 30, 434, 10.5, DL.C.mute, 'left', 800);
  DL.txt('212 fpm', 30, 456, 21, '#ffffff', 'left', 900);
  DL.txt('CENTRELINE', 300, 434, 10.5, DL.C.mute, 'left', 800);
  DL.txt('2.4 m', 300, 456, 21, '#ffffff', 'left', 900);
  DL.txt('FLOAT', 560, 434, 10.5, DL.C.mute, 'left', 800);
  DL.txt('148 m', 560, 456, 21, '#ffffff', 'left', 900);
  // right column, timeline spine down the dots
  DL.panel(856, 134, 410, 326);
  DL.txt('WHAT HAPPENED, IN ORDER', 872, 160, 13, '#ffffff', 'left', 900);
  x.strokeStyle = 'rgba(148,180,205,.4)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(880, 186); x.lineTo(880, 186 + 6 * 27); x.stroke();
  [['02:10 entered the dust band - filter 34% - power 80%', DL.C.green],
   ['04:35 filter 58% - power 68% - card shown', DL.C.amber],
   ['04:41 PUNCHED LOW - 38 s in the wall', DL.C.amber],
   ['05:19 filter 81% - power 57% - ridge ahead', DL.C.green],
   ['07:26 sack away - stall 52 to 48 kt', DL.C.green],
   ['09:05 final RWY 27 - crab 5° - dust braking', DL.C.green],
   ['11:44 touchdown - sink 212 - centre 2.4 m', DL.C.green],
  ].forEach(([s, c], i) => {
    x.beginPath(); x.arc(880, 186 + i * 27, 5, 0, 7); x.fillStyle = c; x.fill();
    x.strokeStyle = '#101d30'; x.lineWidth = 1.4; x.stroke();
    DL.txt(s, 894, 191 + i * 27, 12, '#e6eef4');
  });
  DL.rr(868, 386, 386, 58, 8); x.fillStyle = 'rgba(77,184,232,.16)'; x.fill();
  x.strokeStyle = 'rgba(77,184,232,.5)'; x.stroke();
  DL.txt('NEXT SORTIE - PROBE THE FRONT', 882, 410, 12.5, '#ffffff', 'left', 900);
  DL.txt('filter due - par 13 min - pay 1,080 - wall at 900 ft', 882, 430, 11.5, DL.C.mute);
  // crash investigator + route profile + feats with stamp
  DL.panel(14, 472, 826, 118, 'rgba(62,38,24,.96)');
  DL.txt('CRASH INVESTIGATOR - THE ONE YOU AVOIDED', 30, 498, 12.5, DL.C.amber, 'left', 900);
  DL.txt('At filter 81% the climb left was +120 fpm.', 30, 522, 13, '#f7ecd4');
  DL.txt('A go-around into rising ground at 57% power does not close.', 30, 542, 13, '#f7ecd4');
  DL.txt('LESSON: punch while altitude is cheap, or climb early.', 30, 566, 13, '#ffffff', 'left', 800);
  DL.drawRouteProfile(576, 482, 250, 98);
  DL.panel(856, 472, 410, 118);
  DL.txt('FEATS EARNED', 872, 498, 12.5, '#ffffff', 'left', 900);
  DL.earnedFeats().slice(0, 3).forEach((s, i) =>
    DL.txt('✓ ' + s, 872, 524 + i * 22, 13, DL.C.green, 'left', 700));
  DL.drawGoldStamp(1136, 516);
  // quote bar with the sortie photo strip
  DL.panel(14, 602, 1252, 62);
  DL.txt('MARA VOSS: "You punched while the filter was cheap.', 30, 628, 14, '#ffffff', 'left', 800);
  DL.txt('That is the whole job."', 30, 648, 14, '#ffffff', 'left', 800);
  DL.txt('ENTER hangar - R fly it again - H turnaround', 330, 648, 12, DL.C.mute);
  DL.drawPhotoStrip(716, 606);
  const total = DL.scoreLines.reduce((a, [, v]) => a + v, 0);
  DL.pill(1120, 620, 128, 28, DL.C.amber, 'SCORE ' + DL.fmt(total), '#10161c', 13);
};
