// Three airframes: more power means a bigger intake that chokes faster.
DL.airframes = [
  { name: 'KESTREL DS-16', stall: 44, cruise: 96, filterRate: 0.61, note: 'the mail plane' },
  { name: 'SABLE S-1', stall: 46, cruise: 88, filterRate: 0.44, note: 'slow to choke' },
  { name: 'TARN T-4', stall: 51, cruise: 104, filterRate: 0.78, note: 'fast, chokes first' },
];
DL.airframe = DL.airframes[0];
