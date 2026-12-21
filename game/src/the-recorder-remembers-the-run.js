// Flight recorder trace for the debrief graph: filter, power, CHT, speed.
// Timeline-locked to the debrief story (total 11:44 = 704 s):
// 02:10 band in filter 34% - 04:35 filter 58% / power 68% -
// 04:41 punch low - 05:19 filter 81% / power 57% - 11:44 touchdown.
DL.trace = (kind) => {
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    let filter;
    if (u < 0.184) filter = 12 + 120 * u;              // -> 34% at 02:10
    else if (u < 0.391) filter = 34 + 116 * (u - 0.184); // -> 58% at 04:35
    else if (u < 0.453) filter = 58 + 371 * (u - 0.391); // -> 81% at 05:19
    else filter = 81;
    filter = Math.min(81, filter);
    if (kind === 'filter') pts.push(filter);
    if (kind === 'power') pts.push(DL.power(filter));
    if (kind === 'cht') pts.push((DL.cht(filter) - 200) / 1.4);
    if (kind === 'speed') pts.push(104 - 36 * u + 6 * Math.sin(u * 9));
  }
  return pts;
};
