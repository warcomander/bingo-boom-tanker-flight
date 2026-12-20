// Crisis dashboard, three sides like the winners: sortie checklist and
// receiver ledger left, priced YOUR CALL right, inversion banner top,
// radio line under the action. Every number repeats the title's promise.
import { panel, txt, rr, pill, INK, AMBER, CYAN, RED, GREEN } from './painter-common.js';
import { callOptions } from './your-call-decisions.js';
import { liarBingoRadio, divertForecast } from './triage-liar-divert.js';
import { gustForecast } from './tanker-flight-model.js';
import { BINGO_KG, reserveBand } from './bingo-reserve-ledger.js';

export function drawBanner(ctx, state) {
  panel(ctx, 330, 10, 620, 52, 'rgba(12,14,20,0.92)');
  txt(ctx, 'YOU ARE THE FUEL, NOT THE FIGHTER', 640, 28, 21, AMBER, 'center', 900);
  txt(ctx, 'EVERY KG YOU GIVE AWAY IS YOUR OWN LANDING RESERVE', 640, 49, 12.5, INK, 'center', 800);
}
export function drawLeftLedger(ctx, state) {
  const q = state.queue;
  panel(ctx, 12, 10, 252, 196);
  txt(ctx, 'SORTIE ' + state.sortie + '/9 - ' + state.sortieName, 24, 28, 14, AMBER, 'left', 900);
  const rows = [
    ['✓', 'Ring rendezvous ' + state.ringsClean + '/27 clean', GREEN],
    [state.boomContact ? '✓' : '○', 'Boom contact ' + (state.boomContact ? 'HELD' : 'OFF'), state.boomContact ? GREEN : RED],
    ['○', 'Feed or divert - your call', INK],
    ['○', 'Land KESTREL 09 on reserve', INK],
  ];
  rows.forEach((r, i) => txt(ctx, r[0] + ' ' + r[1], 24, 52 + i * 19, 12, r[2], 'left', 700));
  txt(ctx, 'RECEIVER QUEUE - BINGO CLOCKS', 24, 130, 11, CYAN, 'left', 900);
  q.forEach((r, i) => {
    const y = 148 + i * 18;
    const urgent = r.bingoSec < 60;
    txt(ctx, (i + 1) + '. ' + r.name, 24, y, 12, urgent ? RED : INK, 'left', 800);
    txt(ctx, '0:' + String(r.bingoSec).padStart(2, '0'), 150, y, 12, urgent ? RED : AMBER, 'left', 900);
    txt(ctx, r.needKg.toLocaleString('en-US') + ' KG', 196, y, 11, INK, 'left', 700);
  });
  txt(ctx, gustForecast(state.sortie), 24, 200, 9.5, '#e8a37c', 'left', 800);
}
export function drawRightCall(ctx, state) {
  const receiver = state.queue[0];
  panel(ctx, 986, 10, 282, 196);
  txt(ctx, 'RESERVE ' + state.ledger.fuelKg.toLocaleString('en-US') + ' KG', 1127, 30, 19,
    state.ledger.fuelKg < BINGO_KG ? RED : AMBER, 'center', 900);
  txt(ctx, reserveBand(state.ledger.fuelKg) + ' · BINGO 4,200', 1127, 50, 10.5, INK, 'center', 800);
  // reserve bar with bingo notch
  rr(ctx, 1002, 60, 250, 13, 6); ctx.fillStyle = '#232a34'; ctx.fill();
  const frac = Math.max(0, Math.min(1, state.ledger.fuelKg / 11400));
  rr(ctx, 1002, 60, 250 * frac, 13, 6);
  ctx.fillStyle = state.ledger.fuelKg < BINGO_KG ? RED : GREEN; ctx.fill();
  const notch = 1002 + 250 * (BINGO_KG / 11400);
  ctx.fillStyle = '#fff'; ctx.fillRect(notch - 1.5, 56, 3, 21);
  txt(ctx, 'BINGO', notch, 84, 9, RED, 'center', 900);
  txt(ctx, '⚠ YOUR CALL - ' + receiver.name + ' FLAMEOUT 0:' + String(Math.ceil(receiver.bingoSec)).padStart(2, '0'), 1002, 102, 11.5, RED, 'left', 900);
  callOptions(state, receiver).forEach((o, i) => {
    const y = 122 + i * 27;
    rr(ctx, 1002, y - 11, 250, 24, 6);
    ctx.fillStyle = i === 0 ? 'rgba(160,44,32,0.85)' : i === 1 ? 'rgba(146,102,28,0.85)' : 'rgba(44,74,96,0.9)';
    ctx.fill();
    txt(ctx, '[' + o.key + '] ' + o.label, 1010, y - 2, 12, '#fff', 'left', 900);
    txt(ctx, o.cost, 1010, y + 9.5, 9.5, '#ffe9c9', 'left', 700);
  });
}
export function drawRadioLine(ctx, state) {
  const receiver = state.queue[0];
  const line = state.banner || liarBingoRadio(receiver, state.upgrades.includes(4));
  panel(ctx, 300, 376, 680, 30, 'rgba(10,13,18,0.9)');
  txt(ctx, '“' + line + '”', 640, 391, 13.5, '#ffe9c9', 'center', 800);
}
export function drawForecastChips(ctx, state) {
  const receiver = state.queue[0];
  const fc = divertForecast(receiver);
  fc.forEach((d, i) => {
    pill(ctx, d.name + (d.open ? ' ' + d.distNm + 'NM' : ' CLOSED'), 356 + i * 150, 352,
      d.reachable ? 'rgba(70,120,80,0.95)' : 'rgba(120,52,44,0.95)', '#fff', 11);
  });
}
