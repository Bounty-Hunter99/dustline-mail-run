// Mara Voss on the tower frequency; lines rotate with the state of the run.
DL.radio = [
  'MARA: Dust wall closing. Commit or climb.',
  'MARA: Filter first, heroics second.',
  'MARA: Red Mesa sees your dust plume from here.',
  'MARA: Bingo is not a suggestion, Kestrel.',
];
DL.radioLine = () => DL.radio[Math.floor(DL.S.t / 9) % DL.radio.length];
DL.say = (msg) => { DL.S.message = msg; DL.S.messageT = 4; };
