// Flight recorder trace for the debrief graph: filter, power, CHT, speed.
// Timeline-locked to the debrief story: band in 02:10 (filter 34), card
// 04:35 (filter 58, power 68), punch 04:41, wall exit 05:19 (filter 81,
// power 57), touchdown 11:44 at 62 kt. Power never recovers.
DL.trace = (kind) => {
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const filter = u < 0.185 ? 12 + 22 * u / 0.185
      : u < 0.390 ? 34 + 24 * (u - 0.185) / 0.205
      : u < 0.453 ? 58 + 23 * (u - 0.390) / 0.063
      : 81;
    if (kind === 'filter') pts.push(filter);
    if (kind === 'power') pts.push(DL.power(filter));
    if (kind === 'cht') pts.push((DL.cht(filter) - 200) / 1.4);
    if (kind === 'speed') pts.push(u < 0.390 ? 98 - 8 * u
      : 95 - 33 * (u - 0.390) / 0.610);
  }
  return pts;
};
