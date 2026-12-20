// Secondary physics, same ledger: each 18 kg sack aboard raises the stall
// 4 kt. Two sacks: stall 52 kt. Drop one and the stall falls to 48 kt.
DL.stall = () => DL.S.stallClean + DL.S.mail * 4 - DL.S.flaps * 3;
DL.stallMargin = () => DL.S.speed - DL.stall();
DL.dropMail = () => {
  if (DL.S.mail <= 0 || DL.scene !== 'cover') return;
  const before = DL.stall();
  DL.S.mail--; DL.S.dropped++; DL.S.dropAnim = 1;
  DL.say(`SACK AWAY -${DL.S.sackKg} KG -> STALL ${before} TO ${DL.stall()} KT`);
  DL.S.score += 650;
};
