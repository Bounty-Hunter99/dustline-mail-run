// Right column top: top-view airframe diagram with green condition bars,
// then the intake cross-section that carries the verb (filter -> power).
DL.drawAirframe = (a, b, w) => {
  const S = DL.S, x = DL.x;
  DL.panel(a, b, w, 168);
  DL.txt('AIRFRAME - MODERATE DUST', a + 14, b + 24, 13.5, '#ffffff', 'left', 900);
  // top-view plane glyph, green like reference
  x.save(); x.translate(a + 52, b + 82);
  x.fillStyle = '#2ee66b';
  x.fillRect(-46, -7, 92, 14);            // wing
  x.fillRect(-24, 44, 48, 10);            // tailplane
  x.beginPath(); x.ellipse(0, 2, 14, 52, 0, 0, 7); x.fillStyle = '#d8f5e2'; x.fill();
  x.fillStyle = '#ff7a3c'; x.fillRect(-46, -7, 12, 14); x.fillRect(34, -7, 12, 14);
  x.restore();
  const rows = [['L WING', S.damage.lwing], ['R WING', S.damage.rwing],
    ['TAIL', 97], ['ENGINE', S.damage.engine], ['PROP', 90], ['GEAR', S.damage.gear]];
  rows.forEach(([name, v], i) => {
    const y = b + 46 + i * 17;
    DL.txt(name, a + 112, y, 11, '#dfe9ee');
    DL.bar(a + 168, y - 9, w - 216, 8, v / 100, v > 90 ? DL.C.green : DL.C.amber);
    DL.txt(v + '%', a + w - 12, y, 11, '#ffffff', 'right', 800);
  });
  DL.txt(`L WING 92% - lift -3%, pulls LEFT`, a + 14, b + 158, 11.5, '#dfe9ee');
  // intake diagram strip
  DL.panel(a, b + 176, w, 74);
  DL.txt(`INTAKE FILTER - DUST ${Math.round(S.filter)}%`, a + 14, b + 198, 12.5, '#ffffff', 'left', 900);
  x.beginPath(); // wing cross-section with dust layer
  x.moveTo(a + 20, b + 230); x.bezierCurveTo(a + 90, b + 204, a + 190, b + 208, a + w - 20, b + 222);
  x.bezierCurveTo(a + 190, b + 240, a + 90, b + 242, a + 20, b + 230);
  x.fillStyle = '#274b63'; x.fill();
  x.strokeStyle = '#d6854a'; x.lineWidth = 5;
  x.beginPath(); x.moveTo(a + 24, b + 226);
  x.bezierCurveTo(a + 95, b + 207, a + 190, b + 211, a + w - 24, b + 222); x.stroke();
  DL.txt(`power 96% → ${DL.power()}%`, a + w - 14, b + 244, 12, DL.C.amber, 'right', 900);
};
