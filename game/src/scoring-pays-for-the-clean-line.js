// Scoring: rings pay for the clean line, chain multiplies, dust pays once.
DL.ringScore = (driftM) => driftM <= 8 ? 400 : driftM <= 20 ? 250 : 100;
DL.chainBonus = () => DL.S.chain * 100;
DL.threadRing = (driftM) => {
  DL.S.ring = Math.min(DL.S.rings, DL.S.ring + 1);
  DL.S.chain++;
  DL.S.score += DL.ringScore(driftM) + DL.chainBonus();
};
