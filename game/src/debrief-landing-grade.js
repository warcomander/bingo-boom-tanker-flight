// Touchdown debrief: the landing you bought with whatever reserve you
// refused to give away. Grade reads sink, centreline, and bingo margin.
import { BINGO_KG } from './bingo-reserve-ledger.js';
export function gradeLanding(state) {
  const sink = Math.abs(Math.round(state.vsiFpm || -212));
  const centre = Math.abs(state.bank * 14).toFixed(1);
  const margin = state.ledger.fuelKg - BINGO_KG;
  let grade = 'S';
  if (sink > 420 || margin < -600) grade = 'C';
  else if (sink > 300 || margin < 0) grade = 'B';
  else if (sink > 240 || margin < 500) grade = 'A';
  return {
    grade, sinkFpm: sink, centrelineM: centre, marginKg: margin,
    verdict: margin < 0
      ? 'YOU LANDED ON FUMES YOU GAVE AWAY - BINGO BREACHED ' + margin + ' KG'
      : 'RESERVE HELD +' + margin + ' KG - THE TANKER COMES HOME TOO',
    savedLine: state.saved + ' RECEIVERS FED - ' + state.diverted + ' DIVERTED - ' + state.lost + ' LOST',
  };
}
export function scoreSortie(state) {
  return state.saved * 2400 + state.ringsClean * 650 - state.boomBreaks * 400
    - state.ringsMissed * 250 + Math.max(0, state.ledger.fuelKg - BINGO_KG);
}
