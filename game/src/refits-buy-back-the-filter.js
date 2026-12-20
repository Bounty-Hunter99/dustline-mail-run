// Hangar refits: each one buys back a named slice of the dust problem.
DL.refits = [
  { name: 'Twin dust filters', cost: 420, effect: 'filter rate halved, power loss halved' },
  { name: 'Light mail rack', cost: 650, effect: '-12 kg, stall -3 kt with mail aboard' },
  { name: 'Bigger tank', cost: 580, effect: '+40 kg fuel, bingo unchanged' },
];
DL.buyRefit = (i) => {
  const r = DL.refits[i];
  if (!r || DL.S.bankCr < r.cost) return false;
  DL.S.bankCr -= r.cost; DL.say(`REFIT FITTED: ${r.name.toUpperCase()}`);
  return true;
};
