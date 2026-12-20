// Feats check the flown numbers; the debrief only lists what was earned.
DL.feats = [
  ['Clean turn', (s) => s.chain >= 8], ['Bingo respected', (s) => s.fuel > s.bingo],
  ['Mail on time', (s) => s.homeIn <= 240], ['Short-field stop', (s) => s.speed <= 70],
  ['Filter saved', (s) => s.filter < 70],
];
DL.earnedFeats = () => DL.feats.filter(([, ok]) => ok(DL.S)).map(([n]) => n);
