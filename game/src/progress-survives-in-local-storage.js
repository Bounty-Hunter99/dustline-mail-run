// Season progress persists between visits; shot mode never writes.
DL.save = () => {
  if (DL.frozen) return;
  try {
    localStorage.setItem('dustline-v14', JSON.stringify(
      { sortie: DL.S.sortie, bankCr: DL.S.bankCr, medals: DL.S.medals }));
  } catch { /* private mode */ }
};
DL.load = () => {
  try {
    const raw = localStorage.getItem('dustline-v14');
    if (raw && !DL.frozen) Object.assign(DL.S, JSON.parse(raw));
  } catch { /* fresh season */ }
};
DL.load();
setInterval(DL.save, 5000);
