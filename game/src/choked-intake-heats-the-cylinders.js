// A choked intake also starves cooling air: cylinder head temperature
// climbs with filter load. 238C clean, 292C at the cover moment, redline 320C.
DL.cht = (filter = DL.S.filter) => Math.round(238 + 0.93 * filter);
DL.chtRedline = 320;
DL.chtState = () => (DL.cht() >= 300 ? 'REDLINE' : DL.cht() >= 280 ? 'HOT' : 'OK');
