// THE VERB: dust chokes the intake filter, the filter strangles power.
// Clean power is 96%. Every point of filter load costs 0.48 points of power,
// so a fully choked filter leaves 48% — the aeroplane can barely climb.
DL.power = (filter = DL.S.filter) => Math.round(96 - 0.48 * filter);
DL.powerClean = 96;
DL.powerChoked = DL.power(100); // 48
// At the cover moment: filter 58% -> power 68%. Punching the wall: 81% -> 57%.
DL.ingest = (seconds, density = 1) => {
  DL.S.filter = Math.min(100, DL.S.filter + seconds * 0.61 * density);
};
