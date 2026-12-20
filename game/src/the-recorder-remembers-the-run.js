// Flight recorder trace for the debrief graph: filter, power, CHT, speed.
// The kink at x=0.55 is the punch through the wall; power never recovers.
DL.trace = (kind) => {
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const filter = u < 0.55 ? 12 + 84 * u : 58 + 42 * (u - 0.55) / 0.45 * 0.55;
    if (kind === 'filter') pts.push(Math.min(81, filter));
    if (kind === 'power') pts.push(DL.power(Math.min(81, filter)));
    if (kind === 'cht') pts.push((DL.cht(Math.min(81, filter)) - 200) / 1.4);
    if (kind === 'speed') pts.push(104 - 36 * u + 6 * Math.sin(u * 9));
  }
  return pts;
};
