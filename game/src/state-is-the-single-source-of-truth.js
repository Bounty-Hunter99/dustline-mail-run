// Every number on every screen is derived from this one state object.
DL.S = {
  t: 0, sortie: 3, sorties: 9, stops: 5, airframes: 3, winds: 4,
  speed: 93, alt: 1860, heading: 277, vs: -140, bank: -9, pitch: 0,
  filter: 58,            // % of the intake filter choked with dust
  fuel: 49, tank: 160, bingo: 18,   // kg
  mail: 2, sackKg: 18, dropped: 1,
  stallClean: 44,        // kt with no mail aboard
  score: 21150, chain: 8, ring: 3, rings: 8,
  dustEta: 38, homeIn: 257,          // seconds
  gear: false, flaps: 0, throttle: 72,
  damage: { lwing: 92, rwing: 88, engine: 84, rudder: 96, gear: 100 },
  decision: 0, message: '', messageT: 0, dropAnim: 0, shake: 0,
  medals: 14, medalsTotal: 21, bankCr: 2140,
};
DL.routes = () => DL.S.sorties * DL.S.stops * DL.S.airframes * DL.S.winds; // 540
