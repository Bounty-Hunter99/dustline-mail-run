// DECISION 2 — climb over the wall. The filter stays at 58% and power stays
// 68%, but the climb burns 11 kg and the mail lands late at 4:47.
DL.decisionClimb = {
  key: '2', title: 'CLIMB OVER THE WALL',
  lines: ['climb to 2,600 ft: filter 58% - power 68%',
          'home 4:47 - mail late -300 - burn 11 kg'],
  apply() {
    DL.S.alt = 2600; DL.burn(11); DL.S.homeIn = 287; DL.S.dustEta = 0;
    DL.S.score -= 300;
    DL.say('OVER THE TOP - FILTER HELD - MAIL WILL BE LATE');
  },
};
DL.choose = (n) => {
  if (DL.S.decision) return;
  DL.S.decision = n;
  (n === 1 ? DL.decisionPunch : DL.decisionClimb).apply();
};
