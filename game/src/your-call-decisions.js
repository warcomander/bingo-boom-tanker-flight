// YOUR CALL: the priced decision at the heart of every sortie. Feed full
// and breach your own bingo, split and both jets limp, or send the
// receiver to a divert runway and lose the contract.
import { feedOrBreachReserve, BINGO_KG } from './bingo-reserve-ledger.js';
import { sendToDivert } from './triage-liar-divert.js';
export function callOptions(state, receiver) {
  const fuel = state.ledger.fuelKg;
  return [
    { key: '1', label: 'FEED FULL ' + receiver.needKg.toLocaleString('en-US') + ' KG',
      cost: 'reserve ' + (fuel - receiver.needKg).toLocaleString('en-US') + ' kg' +
        (fuel - receiver.needKg < BINGO_KG ? ' - BREACH BINGO ' + (fuel - receiver.needKg - BINGO_KG) : ' - reserve held') },
    { key: '2', label: 'SPLIT ' + Math.round(receiver.needKg / 2).toLocaleString('en-US') + ' KG',
      cost: receiver.name + ' limps to divert - you keep ' + (fuel - Math.round(receiver.needKg / 2)).toLocaleString('en-US') + ' kg' },
    { key: '3', label: 'SEND TO DIVERT',
      cost: 'keep all ' + fuel.toLocaleString('en-US') + ' kg - contract lost, jet at risk' },
  ];
}
export function applyCall(state, receiver, choice) {
  if (choice === 1) {
    const r = feedOrBreachReserve(state.ledger, receiver.needKg);
    receiver.fedKg = r.givenKg; receiver.status = 'FED FULL - RTB SAFE';
    state.saved += 1; state.banner = r.verdict;
  } else if (choice === 2) {
    const half = Math.round(receiver.needKg / 2);
    const r = feedOrBreachReserve(state.ledger, half);
    receiver.fedKg = r.givenKg; receiver.status = 'SPLIT FEED - DIVERTING';
    state.saved += 1; state.banner = 'SPLIT FEED - ' + r.verdict;
  } else {
    sendToDivert(state, receiver);
  }
  state.callMade = choice;
  return receiver.status;
}
