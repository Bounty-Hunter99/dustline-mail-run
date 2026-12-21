// Decision panel, RIMELINE layout: orange header line, numbered green/blue
// circles, each card priced in filter / power / fuel / clock.
DL.drawDecisions = (a, b, w) => {
  const S = DL.S;
  DL.panel(a, b, w, 148);
  DL.txt('DECISION',
    a + 14, b + 24, 13, DL.C.amber, 'left', 900);
  // v18 GLACIERMAIL chip: red urgency timer on the decision card
  DL.pill(a + w - 166, b + 6, 158, 24, '#c62f22',
    `WALL ${DL.clock(S.dustEta)} - DECIDE 11s`, '#ffffff', 11);
  DL.x.fillStyle = DL.C.orange; DL.x.fillRect(a, b, w, 3);
  [DL.decisionPunch, DL.decisionClimb].forEach((d, i) => {
    const y = b + 34 + i * 56, chosen = S.decision === i + 1;
    DL.rr(a + 8, y, w - 16, 50, 8);
    DL.x.fillStyle = chosen ? 'rgba(255,159,46,.20)' : 'rgba(255,255,255,.05)'; DL.x.fill();
    DL.x.strokeStyle = i === 0 ? DL.C.green : '#4db8e8'; DL.x.lineWidth = 1.4; DL.x.stroke();
    DL.x.beginPath(); DL.x.arc(a + 30, y + 25, 14, 0, 7);
    DL.x.fillStyle = i === 0 ? DL.C.green : '#4db8e8'; DL.x.fill();
    DL.txt(d.key, a + 30, y + 31, 15, '#10161c', 'center', 900);
    DL.txt(d.title, a + 54, y + 20, 13.5, '#ffffff', 'left', 900);
    DL.txt(d.lines[0], a + 54, y + 36, 11.5, '#ffd9a8');
    DL.txt(d.lines[1], a + 54, y + 48, 11.5, '#9fd8cb');
  });
};
