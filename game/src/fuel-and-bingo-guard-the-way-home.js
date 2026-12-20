// Fuel is kilograms, bingo is the reserve you may not spend. Range is
// derived from fuel above bingo at cruise burn, never typed by hand.
DL.burnPerKm = 0.62; // kg per km at cruise power
DL.rangeKm = () => Math.max(0, Math.round((DL.S.fuel - DL.S.bingo) / DL.burnPerKm));
DL.fuelPct = () => Math.round(100 * DL.S.fuel / DL.S.tank);
DL.bingoState = () => (DL.S.fuel <= DL.S.bingo + 6 ? 'BINGO NEAR' : 'ABOVE BINGO');
DL.burn = (kg) => { DL.S.fuel = Math.max(0, DL.S.fuel - kg); };
