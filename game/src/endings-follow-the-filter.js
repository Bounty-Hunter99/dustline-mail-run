// Four endings, decided by filter, fuel and whether the mail arrived.
DL.ending = () => {
  if (DL.S.fuel <= 0) return 'Dead stick into Cold Creek. The mail walks home.';
  if (DL.S.filter >= 90) return 'Engine change at Red Mesa. Season over early.';
  if (DL.S.homeIn <= 240) return 'Gold season: every sack on time, filter be damned.';
  return 'The canyon keeps the schedule now. You keep flying.';
};
DL.endings = 4;
