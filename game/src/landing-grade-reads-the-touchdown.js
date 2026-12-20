// Landing grade from sink, centreline and float — the debrief A is earned.
DL.landingGrade = (sinkFpm = 212, centreM = 2.4, floatM = 148) => {
  const pts = 1000 - Math.max(0, sinkFpm - 150) * 0.8
    - centreM * 18 - Math.max(0, floatM - 100) * 0.6;
  const score = Math.round(Math.max(0, pts));
  return { score, letter: score >= 800 ? 'A' : score >= 650 ? 'B' : score >= 500 ? 'C' : 'D' };
};
