// Eight named gates thread the canyon; ring 3 is The Slot itself.
DL.gates = ['First Teeth', 'Red Mesa Gap', 'The Slot', 'Train Bend',
  'Dust Chimney', 'Cold Creek Mouth', 'Tower Shadow', 'Home Gate'];
DL.gateName = () => DL.gates[Math.min(DL.S.ring - 1, DL.gates.length - 1)];
