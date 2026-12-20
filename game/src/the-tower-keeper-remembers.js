// Mara Voss remembers how you flew; her debrief line is picked by the numbers.
DL.maraLine = () => {
  if (DL.S.filter >= 80) return 'MARA: "You punched while the filter was cheap."';
  if (DL.S.fuel <= DL.S.bingo) return 'MARA: "Bingo means bingo, Kestrel."';
  return 'MARA: "Clean run. The canyon noticed."';
};
DL.maraRemembers = 17; // things, counted in the hangar
