// Warning logic shared by HUD and radio: filter, CHT, bingo, stall margin.
DL.warnings = () => {
  const out = [];
  if (DL.S.filter >= 75) out.push('FILTER CRITICAL - POWER ' + DL.power() + '%');
  if (DL.cht() >= 300) out.push('CHT REDLINE ' + DL.cht() + 'C');
  if (DL.S.fuel <= DL.S.bingo + 6) out.push('BINGO NEAR - LAND SOON');
  if (DL.stallMargin() < 12) out.push('STALL MARGIN ' + DL.stallMargin() + ' KT');
  return out;
};
