// DUSTLINE COURIER — dust cuts your power 96% to 57%.
// One namespace holds every system so file names read as the design.
window.DL = {
  W: 1280, H: 720,
  shot: new URLSearchParams(location.search).get('shot'),
  systems: [],
  register(name, fn) { this.systems.push({ name, fn }); },
};
DL.scene = DL.shot || 'cover';
DL.frozen = Boolean(DL.shot); // screenshots must show locked causal numbers
