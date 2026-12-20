// 21 medals across 9 sorties; the hangar and debrief read the same count.
DL.medalGrid = () => Array.from({ length: DL.S.medalsTotal },
  (_, i) => i < DL.S.medals);
DL.awardMedal = () => { DL.S.medals = Math.min(DL.S.medalsTotal, DL.S.medals + 1); };
