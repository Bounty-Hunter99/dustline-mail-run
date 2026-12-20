// Daily weather: band height decides whether climbing over is even priced.
DL.weather = { bandFt: 900, visKm: 6, oatC: 34, ceilingFt: 4200 };
DL.climbPossible = () => DL.weather.bandFt < DL.weather.ceilingFt - 600;
DL.weatherLine = () =>
  `band ${DL.fmt(DL.weather.bandFt)} ft - vis ${DL.weather.visKm} km - OAT ${DL.weather.oatC}C`;
