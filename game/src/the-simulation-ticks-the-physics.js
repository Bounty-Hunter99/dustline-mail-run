// Live simulation (not in shot mode): the wall closes, the filter chokes,
// power and speed decay together until the pilot decides or drops mail.
// Shot mode pins the animation clock: birds, train, prop blur, beacon
// and dust all hold one composed frame for the four screenshots.
DL.update = (dt) => {
  const S = DL.S;
  if (DL.frozen) S.t = 7.3; else S.t += dt;
  if (S.messageT > 0) S.messageT -= dt;
  if (DL.frozen || DL.scene !== 'cover') return;
  if (S.dustEta > 0) S.dustEta = Math.max(0, S.dustEta - dt);
  else DL.ingest(dt, DL.airframe.filterRate / 0.61);
  const target = 40 + DL.power() * 0.62 - S.pitch * 0.5;
  S.speed += (target - S.speed) * dt * 0.25;
  S.alt = Math.max(60, S.alt + (S.pitch * 14 + (DL.power() - 62) * 1.6) * dt);
  S.vs = Math.round((S.pitch * 14 + (DL.power() - 62) * 1.6) * 60);
  S.heading = (S.heading + S.bank * dt * 0.6 + 360) % 360;
  DL.burn(dt * 0.045 * S.throttle / 72);
  if (S.homeIn > 0) S.homeIn -= dt;
  if (S.speed < DL.stall()) DL.say('STALL - NOSE DOWN - DROP MAIL');
};
