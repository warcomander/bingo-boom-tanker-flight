// The inversion, as a ledger: the tanker's own landing reserve (bingo
// 4,200 kg) is the same fuel the receivers are begging for. feedOrBreachReserve
// is the one function every giveaway must pass through.
export const BINGO_KG = 4200;
export const GIVEAWAY_TOTAL_KG = 18000;
export function createLedger(fuelKg = 11400, givenKg = 0) {
  return { fuelKg, givenKg, breached: fuelKg < BINGO_KG, feeds: 0 };
}
export function feedOrBreachReserve(ledger, kg) {
  const give = Math.max(0, Math.min(kg, ledger.fuelKg));
  ledger.fuelKg -= give;
  ledger.givenKg += give;
  ledger.feeds += 1;
  ledger.breached = ledger.fuelKg < BINGO_KG;
  return {
    givenKg: give,
    reserveAfterKg: ledger.fuelKg,
    marginKg: ledger.fuelKg - BINGO_KG,
    breached: ledger.breached,
    verdict: ledger.breached
      ? 'BINGO BREACH ' + (ledger.fuelKg - BINGO_KG) + ' KG - YOUR LANDING IS NOW A GLIDE'
      : 'RESERVE HELD +' + (ledger.fuelKg - BINGO_KG) + ' KG ABOVE BINGO',
  };
}
export function reserveBand(fuelKg) {
  if (fuelKg < BINGO_KG) return 'RED - BELOW BINGO';
  if (fuelKg < BINGO_KG + 900) return 'AMBER - ONE FEED FROM BINGO';
  return 'GREEN - RESERVE HEALTHY';
}
