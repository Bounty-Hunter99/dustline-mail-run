// H toggles help: the verb, the prices, and the keys, in plain English.
DL.helpOn = false;
addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'h') DL.helpOn = !DL.helpOn; });
DL.drawHelp = () => {
  if (!DL.helpOn) return;
  DL.panel(340, 150, 600, 300, 'rgba(5,9,13,.96)');
  DL.txt('DUST CUTS YOUR POWER', 640, 196, 22, '#ffb347', 'center', 900);
  ['The intake filter chokes in dust. Power falls 96% to 57% and below.',
   'Punch low: fast home, filter 81%, power 57%.',
   'Climb over: filter held, 11 kg burned, mail late.',
   'Drop mail to lower the stall. Land above bingo 18 kg.',
   'WASD fly - SPACE drop - 1/2 decide - ENTER next phase'].forEach((s, i) =>
    DL.txt(s, 640, 236 + i * 34, 14, '#dfe9ee', 'center'));
};
