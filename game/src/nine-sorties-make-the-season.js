// The season: 9 sorties, each a job with a pay line and a dust forecast.
DL.sorties = [
  ['The Slot Run', 'mail 2 sacks', 900], ['Serum to Red Mesa', 'cold box', 1240],
  ['The Dustline Run', 'mail 3 sacks', 1450], ['Probe the Front', 'weather probe', 1080],
  ['Cache at Cold Creek', 'fuel cache', 1220], ['Down-Canyon Census', 'survey', 960],
  ['Serum, Second Dose', 'cold box', 1540], ['Night Mail North', 'mail 2 sacks', 1380],
  ['Rings in the Murk', 'ring survey', 1680],
];
DL.sortieName = () => DL.sorties[DL.S.sortie - 1][0];
