// SCREEN 1/4 COVER — plek RIMELINE: title top-left, sortie/decision/fuel
// left column, airframe/intake/map right column, ring + huge front hero
// centre, speed/altitude boxes flanking the ring, gauge strip below.
// v16: living canyon behind it all — strata, river, lit villages, the
// Red Mesa freight on its rails, birds, clouds, streaming dust.
DL.drawCover = () => {
  const S = DL.S;
  DL.drawDesert(478);
  DL.drawVillage(1010, 512, 0.85);
  DL.drawVillage(336, 502, 0.5);
  DL.drawTrain(508);
  DL.drawDustParticles();
  DL.drawRing(640, 240, 88);
  DL.drawHero(640 + S.bank * 1.2, 406, 0.99, S.bank * 0.55);
  DL.drawTopStrip();
  DL.drawTitleBlock();
  DL.drawHeadingTape(640, 34);
  // left column
  DL.panel(14, 150, 304, 104);
  DL.txt(`SORTIE ${S.sortie}/9 - ${DL.sortieName().toUpperCase()}`, 28, 174, 14, '#ffffff', 'left', 900);
  DL.txt('par 6:40 - pay 1,450 - 34 km - score ' + DL.fmt(S.score), 28, 192, 11.5, DL.C.mute);
  DL.txt('✓ Depart Kestrel Flat - cargo 54 kg', 28, 212, 12, '#e6eef4');
  DL.txt('✓ In the dust band - power 96 → 68% now', 28, 230, 12, '#e6eef4');
  DL.txt(`○ Rings ${S.ring}/${S.rings} through the canyon - chain x${S.chain}`, 28, 248, 12, '#e6eef4');
  DL.drawDecisions(14, 262, 304);
  DL.panel(14, 418, 304, 80);
  DL.txt(`FUEL ${S.fuel}/${S.tank} kg - 31 MIN - ${DL.rangeKm()} KM RANGE`, 28, 442, 13, '#ffffff', 'left', 900);
  DL.txt(`BINGO ${S.bingo} kg - RWY 27 inside gold arc`, 28, 462, 12, DL.C.green, 'left', 800);
  DL.txt('wind 250/14G20 - shear 16 kt', 28, 480, 11.5, DL.C.mute);
  // speed / altitude boxes flanking ring
  DL.panel(336, 176, 96, 126); DL.x.fillStyle = DL.C.orange; DL.x.fillRect(336, 176, 96, 3);
  DL.txt('SPEED', 384, 198, 11, DL.C.mute, 'center', 800);
  DL.txt(String(Math.round(S.speed)), 384, 240, 42, '#ffffff', 'center', 900);
  DL.txt('KT - REF 84', 384, 258, 11, DL.C.mute, 'center');
  DL.rr(344, 266, 80, 28, 5); DL.x.fillStyle = '#7a2e1e'; DL.x.fill();
  DL.txt(`STALL ${DL.stall()}`, 384, 280, 13, '#ffffff', 'center', 900);
  DL.txt(`clean 44 - mail +${S.mail * 4}`, 384, 292, 9.5, '#ffd9a8', 'center');
  DL.panel(848, 176, 96, 126); DL.x.fillStyle = DL.C.teal; DL.x.fillRect(848, 176, 96, 3);
  DL.txt('ALTITUDE', 896, 198, 11, DL.C.mute, 'center', 800);
  DL.txt(DL.fmt(S.alt), 896, 240, 34, '#ffffff', 'center', 900);
  DL.txt('FT - AGL 980', 896, 258, 11, DL.C.mute, 'center');
  DL.txt(`V/S ${S.vs} fpm`, 896, 278, 12.5, DL.C.green, 'center', 900);
  DL.txt('BAND 900-1,600 FT', 896, 294, 9.5, '#ffd9a8', 'center');
  // right column
  DL.drawAirframe(962, 34, 304);
  DL.drawMap(962, 292, 304, 196);
  // pills + radio, RIMELINE positions
  DL.pill(366, 512, 104, 26, DL.C.green, `ON RAILS x${S.chain}`, '#10161c', 12.5);
  DL.pill(742, 512, 178, 26, DL.C.amber, `STALL MARGIN ${DL.stallMargin()} KT`, '#10161c', 12.5);
  DL.panel(352, 548, 576, 36, 'rgba(10,22,38,.94)');
  DL.txt(S.messageT > 0 ? S.message : 'RADIO - MARA VOSS: Dust band 900 to 1,600 ft. Power is 68 now, not 96.',
    640, 571, 12.5, '#f7ecd4', 'center', 700);
  DL.drawBottomStrip();
  DL.drawFooter();
};
