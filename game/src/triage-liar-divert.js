// Receiver triage, the liar-bingo radio, and divert forecasts: who is
// really dying, who is bluffing for a free top-up, and which of the
// 3 divert runways can still take a jet that you refuse to feed.
import { DIVERTS } from './receivers-27-ledger.js';
export function triageQueue(receivers) {
  return [...receivers].sort((a, b) => a.bingoSec - b.bingoSec);
}
export function liarBingoRadio(receiver, hasFilter) {
  if (!receiver.liar) return receiver.name + ': "Bingo in ' + receiver.bingoSec + ', request feed."';
  return hasFilter
    ? 'RADIO FILTER: ' + receiver.name + ' gauges read 1,900 KG - FALSE BINGO FLAGGED'
    : receiver.name + ': "Bingo! Bingo! Feed me first!" (voice suspiciously calm)';
}
export function divertForecast(receiver) {
  return DIVERTS.map(d => ({
    ...d,
    reachable: d.open && receiver.bingoSec > d.distNm * 2.1,
    verdict: !d.open ? d.name + ' CLOSED - squall cell overhead'
      : receiver.bingoSec > d.distNm * 2.1 ? d.name + ' reachable, wind ' + d.windKt + ' kt'
      : d.name + ' too far - flameout before the fence',
  }));
}
export function sendToDivert(state, receiver) {
  const best = divertForecast(receiver).find(d => d.reachable);
  receiver.status = best ? 'DIVERTED ' + best.name : 'FLAMEOUT - NO DIVERT REACHED';
  if (best) state.diverted += 1; else state.lost += 1;
  state.banner = receiver.name + ' ' + receiver.status;
  return receiver.status;
}
