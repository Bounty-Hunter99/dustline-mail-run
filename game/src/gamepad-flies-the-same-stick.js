// Gamepad axes feed the same bank/pitch the stick and keys write.
DL.pollGamepad = () => {
  const pad = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean);
  if (!pad) return;
  DL.S.bank = (pad.axes[0] || 0) * 30;
  DL.S.pitch = -(pad.axes[1] || 0) * 12;
  if (pad.buttons[0] && pad.buttons[0].pressed) DL.dropMail();
};
setInterval(DL.pollGamepad, 100);
