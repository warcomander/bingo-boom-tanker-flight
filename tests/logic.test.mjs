// Logic tests for BINGO BOOM's priced-reserve systems.
import { RECEIVERS, SORTIES, UPGRADES, DIVERTS } from '../game/src/receivers-27-ledger.js';
import { createLedger, feedOrBreachReserve, BINGO_KG } from '../game/src/bingo-reserve-ledger.js';
import { callOptions, applyCall } from '../game/src/your-call-decisions.js';
import { gradeLanding } from '../game/src/debrief-landing-grade.js';
import { createGame, stepGame } from '../game/src/sortie-director.js';
let fails = 0;
const ok = (name, cond) => { console.log(cond ? 'PASS' : 'FAIL', name); if (!cond) fails++; };
ok('27 receivers = 9 sorties x 3', RECEIVERS.length === 27 && SORTIES.length === 9 &&
  SORTIES.every(s => RECEIVERS.filter(r => r.sortie === s.n).length === 3));
ok('6 upgrades, 3 divert runways', UPGRADES.length === 6 && DIVERTS.length === 3);
const ledger = createLedger(7850, 9650);
const r = feedOrBreachReserve(ledger, 3900);
ok('feed full VIPER breaches bingo by 250', r.reserveAfterKg === 3950 && r.breached && r.marginKg === -250);
ok('bingo floor is 4200', BINGO_KG === 4200);
const state = createGame(1);
const opts = callOptions(state, state.queue[0]);
ok('YOUR CALL options priced', opts[0].cost.includes('BREACH BINGO -250') && opts[1].label.includes('SPLIT'));
applyCall(state, state.queue[0], 2);
ok('split feed keeps reserve above bingo', state.ledger.fuelKg === 5900 && state.ledger.fuelKg > BINGO_KG);
const g = gradeLanding(createGame(4));
ok('debrief grade reads breach', g.marginKg === -250 && g.grade === 'B');
const play = createGame(0);
const input = { left: false, right: true, up: false, down: false, throttleUp: true, throttleDown: false, feed: false, call: 0 };
for (let i = 0; i < 240; i++) stepGame(play, input, 1 / 60);
ok('flight model banks, climbs throttle, reaches boom', play.bank > 0.2 && play.throttle > 0.8);
console.log(fails === 0 ? 'LOGIC ALL PASS' : 'LOGIC FAILED ' + fails);
process.exit(fails ? 1 : 0);
