// Four winds set how fast the wall closes and which way it leans.
DL.winds = [
  { name: '250 at 14', close: 1.0, gust: 6 }, { name: '270 at 22', close: 1.4, gust: 11 },
  { name: '230 at 9', close: 0.8, gust: 4 }, { name: '290 at 18', close: 1.2, gust: 9 },
];
DL.wind = DL.winds[0];
DL.wallSpeedKt = () => Math.round(14 * DL.wind.close);
