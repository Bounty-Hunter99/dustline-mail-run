// Rival Post flies the same band on the other side of the canyon;
// their plume tells you the wall is real before your filter does.
DL.rival = { name: 'Rival Post', distNm: 1.2, filter: 64 };
DL.rivalPower = () => DL.power(DL.rival.filter);
DL.rivalLine = () => `${DL.rival.name} ${DL.rival.distNm} NM - their power ${DL.rivalPower()}%`;
