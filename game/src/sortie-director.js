// Sortie director: 9 sorties, each ring rendezvous -> boom contact ->
// YOUR CALL -> cockpit final -> touchdown debrief -> hangar ledger.
// Scene presets are real mid-game states, frozen for the screenshots.
import { RECEIVERS, SORTIES } from './receivers-27-ledger.js';
import { createLedger, feedOrBreachReserve } from './bingo-reserve-ledger.js';
import { stepFlight, gustAt } from './tanker-flight-model.js';
import { holdBoomEnvelope } from './boom-contact-envelope.js';
import { holdRingEnvelope } from './rendezvous-ring-envelope.js';
import { applyCall } from './your-call-decisions.js';
import { scoreSortie } from './debrief-landing-grade.js';

export function queueFor(sortie) {
  return RECEIVERS.filter(r => r.sortie === sortie).map(r => ({ ...r }));
}
export function createGame(scene = 0) {
  const state = {
    scene, t: 12.5, phase: 'ring', sortie: 1, sortieName: SORTIES[0].name,
    receiverIdx: 0, queue: queueFor(1), ledger: createLedger(),
    altFt: 5200, spdKt: 248, hdg: 87, bank: -0.14, pitch: 0.05, throttle: 0.62,
    vsiFpm: -120, x: 0, y: 0, trim: 0, boomOffset: 0.3, boomContact: true,
    boomStress: 0.3, boomBreaks: 0, feeding: false, ringDistNm: 0.8,
    ringCentred: true, ringDrift: 0, ringsClean: 0, ringsMissed: 0,
    saved: 0, diverted: 0, lost: 0, distNm: 6.5, score: 0, banner: '',
    upgrades: [0, 1, 2, 3, 4, 5], callMade: 0, frozen: scene > 0,
  };
  if (scene === 1) { // cover crisis: sortie 5, VIPER-2 on the boom
    Object.assign(state, { sortie: 5, sortieName: SORTIES[4].name, phase: 'boom',
      queue: queueFor(5), ledger: createLedger(7850, 9650), altFt: 5200, spdKt: 248,
      hdg: 87, ringsClean: 13, saved: 11, diverted: 1, score: 18450, boomOffset: 0.42 });
  } else if (scene === 2) { // cockpit final, reserve already breached
    Object.assign(state, { sortie: 5, sortieName: SORTIES[4].name, phase: 'final',
      queue: queueFor(5), ledger: createLedger(3950, 13550), altFt: 640, spdKt: 138,
      hdg: 90, bank: 0.06, pitch: -0.08, throttle: 0.34, vsiFpm: -212, distNm: 2.4,
      ringsClean: 14, saved: 13, diverted: 1, score: 21900 });
  } else if (scene === 3) { // hangar ledger between sorties
    Object.assign(state, { sortie: 6, sortieName: SORTIES[5].name, phase: 'hangar',
      queue: queueFor(6), ledger: createLedger(10200, 13550), ringsClean: 14,
      saved: 13, diverted: 1, score: 21900 });
  } else if (scene === 4) { // touchdown debrief
    const q = queueFor(5);
    q[0].status = 'FED FULL - RTB SAFE'; q[1].status = 'SPLIT FEED - DIVERTING'; q[2].status = 'DIVERTED MARLIN 18';
    Object.assign(state, { sortie: 5, sortieName: SORTIES[4].name, phase: 'debrief',
      queue: q, ledger: createLedger(3950, 13550), altFt: 0, spdKt: 96, hdg: 90,
      bank: 0.04, vsiFpm: -212, ringsClean: 14, saved: 2, diverted: 1, score: 24300 });
  }
  state.score = state.score || scoreSortie(state);
  return state;
}
export function stepGame(state, input, dt) {
  if (state.frozen) return state;
  state.t += dt;
  const gust = gustAt(state.t, state.sortie);
  stepFlight(state, input, dt);
  holdRingEnvelope(state, dt, gust);
  holdBoomEnvelope(state, dt, gust);
  const receiver = state.queue[0];
  if (receiver && state.phase !== 'final' && state.phase !== 'debrief' && state.phase !== 'hangar') {
    receiver.bingoSec = Math.max(0, receiver.bingoSec - dt);
  }
  if (input.feed && state.phase === 'boom' && state.boomContact && receiver) {
    state.feeding = true;
    const kg = Math.min(420 * dt, receiver.needKg - receiver.fedKg);
    if (kg > 0) {
      const r = feedOrBreachReserve(state.ledger, kg);
      receiver.fedKg += r.givenKg;
      state.banner = 'FEEDING ' + receiver.name + ' - RESERVE ' + state.ledger.fuelKg.toLocaleString('en-US') + ' KG';
      if (receiver.fedKg >= receiver.needKg - 1) advanceReceiver(state, 'FED FULL - RTB SAFE');
    }
  } else state.feeding = false;
  if (input.call && receiver && (state.phase === 'boom' || state.phase === 'ring')) {
    applyCall(state, receiver, input.call);
    advanceReceiver(state, receiver.status);
    input.call = 0;
  }
  if (state.phase === 'touchdown') state.phase = 'debrief';
  state.score = Math.max(state.score, scoreSortie(state));
  return state;
}
function advanceReceiver(state, status) {
  const done = state.queue.shift();
  if (done) { done.status = status; state.doneQueue = [...(state.doneQueue || []), done]; }
  state.receiverIdx += 1;
  if (state.queue.length === 0) {
    state.phase = 'final'; state.distNm = 6.5; state.altFt = 1800; state.spdKt = 168;
    state.banner = 'QUEUE CLEAR - YOUR LANDING NOW. RESERVE ' + state.ledger.fuelKg.toLocaleString('en-US') + ' KG';
  } else {
    state.phase = 'ring'; state.ringDistNm = 1.4;
    state.banner = 'NEXT RECEIVER ' + state.queue[0].name + ' - THROUGH THE RING';
  }
}
export function nextSortie(state) {
  if (state.phase === 'debrief') { state.phase = 'hangar'; return; }
  if (state.phase === 'hangar') {
    state.sortie = Math.min(9, state.sortie + 1);
    state.sortieName = SORTIES[state.sortie - 1].name;
    state.queue = queueFor(state.sortie);
    state.receiverIdx = 0; state.phase = 'ring'; state.ringDistNm = 1.4;
    state.altFt = 5200; state.spdKt = 248;
    state.ledger.fuelKg = Math.min(11400, state.ledger.fuelKg + 4200);
    state.banner = 'SORTIE ' + state.sortie + ' - ' + state.sortieName;
  }
}
