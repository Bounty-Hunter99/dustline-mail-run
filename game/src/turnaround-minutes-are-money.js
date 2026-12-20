// Ground jobs priced in minutes and credits; the hangar board reads this.
DL.groundJobs = [
  ['Refuel 120 kg', 9, 48], ['Filter change', 14, 70],
  ['Dust wash airframe', 22, 55], ['Prop dress + balance', 18, 95],
];
DL.turnaroundTotal = () => DL.groundJobs.reduce((a, [, m, c]) => [a[0] + m, a[1] + c], [0, 0]);
