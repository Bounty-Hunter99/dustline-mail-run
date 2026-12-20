// RIMELINE-class zoning: navy rounded panels hug the edges, cream text,
// orange/green accents, hero centre never covered.
DL.rr = (a, b, w, h, r = 10) => { DL.x.beginPath(); DL.x.roundRect(a, b, w, h, r); };
DL.panel = (a, b, w, h, fill = 'rgba(10,22,38,.94)') => {
  DL.rr(a, b, w, h, 10); DL.x.fillStyle = fill; DL.x.fill();
  DL.x.strokeStyle = 'rgba(148,180,205,.38)'; DL.x.lineWidth = 1.2; DL.x.stroke();
};
DL.pill = (a, b, w, h, fill, label, color = '#10161c', size = 12) => {
  DL.rr(a, b, w, h, h / 2); DL.x.fillStyle = fill; DL.x.fill();
  DL.txt(label, a + w / 2, b + h / 2 + size * 0.36, size, color, 'center', 900);
};
DL.txt = (s, a, b, size = 13, color = '#f4ead8', align = 'left', weight = 700) => {
  DL.x.font = `${weight} ${size}px system-ui, sans-serif`;
  DL.x.textAlign = align; DL.x.textBaseline = 'alphabetic';
  DL.x.fillStyle = color; DL.x.fillText(s, a, b);
};
DL.bar = (a, b, w, h, v, color) => {
  DL.rr(a, b, w, h, 3); DL.x.fillStyle = 'rgba(255,255,255,.16)'; DL.x.fill();
  DL.rr(a, b, Math.max(4, w * Math.min(1, Math.max(0, v))), h, 3);
  DL.x.fillStyle = color; DL.x.fill();
};
DL.fmt = (n) => Math.round(n).toLocaleString('en-US');
DL.clock = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
DL.C = { navy: '#0a1626', cream: '#f7ecd4', orange: '#ff9f2e', amber: '#ffc23d',
  green: '#2ee66b', teal: '#39c2a5', red: '#ff6b4a', mute: '#a9bfd2' };
