// Cargo manifest: every kilo aboard is listed because every kilo stalls.
DL.manifest = [
  ['Mail sack 1', 18], ['Mail sack 2', 18], ['Mail sack 3 (dropped)', 0],
  ['Cold box', 9], ['Tool kit', 6], ['Pilot + chute', 84],
];
DL.cargoKg = () => DL.manifest.reduce((a, [, kg]) => a + kg, 0);
