// DECISION 1 — punch low through the dust wall. 38 seconds inside it:
// filter 58 -> 81%, power 68 -> 57%, but home at 3:39 and the mail is on time.
DL.decisionPunch = {
  key: '1', title: 'PUNCH LOW THROUGH THE WALL',
  lines: ['38 s dust: filter 58→81% - power 68→57%',
          'home 3:39 - mail on time - burn 6 kg'],
  apply() {
    DL.S.filter = 81; DL.burn(6); DL.S.homeIn = 219; DL.S.dustEta = 0;
    DL.S.damage.engine -= 5; DL.S.score += 900;
    DL.say('THROUGH THE WALL - POWER 57% - ENGINE ROUGH');
  },
};
