// Fault table: each fault names the system it taxes, so damage is legible.
DL.faults = [
  ['Intake filter choked', 'power -0.48 per filter point'],
  ['Prop leading edge eroded', 'cruise -4 kt until dressed'],
  ['CHT probe drifting', 'reads 8C high in dust'],
  ['Rudder hinge gritty', 'yaw trim +3 deg'],
  ['Gear leg dust-sealed', 'extension +2 s'],
];
DL.activeFault = () => DL.faults[DL.S.filter >= 75 ? 0 : 3];
