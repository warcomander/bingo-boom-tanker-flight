// BINGO BOOM - you are the fuel, not the fighter.
// Chase view: tanker and receiver through the rendezvous ring, boom
// contact over the Kestrel coast, priced YOUR CALL, then the cockpit
// final and the landing your reserve can still afford.
import { createGame, stepGame, nextSortie } from './sortie-director.js';
import { attachInput } from './input-controls.js';
import { drawEnvironment } from './terrain-coast-runways.js';
import { drawTanker } from './tanker-airframe-painter.js';
import { drawFighter, drawRing } from './receiver-fighter-painter.js';
import { drawBanner, drawLeftLedger, drawRightCall, drawRadioLine, drawForecastChips } from './hud-crisis-dashboard.js';
import { drawGaugeStrip, drawMinimap } from './gauge-strip-minimap.js';
import { drawCockpit } from './cockpit-interior.js';
import { drawHangar, drawDebrief } from './hangar-debrief-painter.js';
import { txt, pill, panel, AMBER, CYAN, INK, RED } from './painter-common.js';
import { RECEIVERS, SORTIES, UPGRADES, DIVERTS } from './receivers-27-ledger.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const scene = Number(params.get('scene') || 0);
const state = createGame(scene);
let viewOverride = '';
const input = attachInput(canvas, state, {
  toggleCockpit: () => { viewOverride = viewOverride === 'cockpit' ? '' : 'cockpit'; state.frozen = false; },
  toggleHangar: () => { viewOverride = viewOverride === 'hangar' ? '' : 'hangar'; state.frozen = false; },
  advance: () => { state.frozen = false; nextSortie(state); },
});

function drawChase() {
  const mood = SORTIES[state.sortie - 1].mood;
  drawEnvironment(ctx, { mood, ax: 660, ay: 338, as: 0.98, horizon: 300 });
  const receiver = state.queue[0] || { name: 'CLEAR', bingoSec: 0 };
  // next rings shrinking along the route, labelled with their receivers
  drawRing(ctx, 946, 100, 24, '', '', false);
  txt(ctx, state.queue[2]?.name || 'MOTH-1', 946, 100, 9, '#cfeeff', 'center', 900);
  drawRing(ctx, 884, 150, 42, '', '', false);
  pill(ctx, (state.queue[1]?.name || 'HAWK-5') + ' RING 0:' + String(state.queue[1]?.bingoSec ?? 96).padStart(2, '0'), 884, 96, 'rgba(30,60,84,0.95)', '#cfeeff', 10.5);
  // queue echelon waiting offset, smaller with distance
  drawFighter(ctx, 902, 196, 0.4, -0.12, { label: '5' });
  drawFighter(ctx, 972, 158, 0.3, -0.12, { label: '1' });
  // the active ring: tanker and receiver pass through its centre
  const bob = state.frozen ? 0 : Math.sin(state.t * 1.3) * 4;
  drawRing(ctx, 570, 192 + bob, 166, '', '', true);
  // receiver below-behind, boom on its spine
  drawFighter(ctx, 238, 330 + bob, 0.64, -0.13,
    { contact: state.boomContact, burner: true, name: receiver.name, label: '2' });
  drawTanker(ctx, 590, 166 + bob, 0.98, state.bank, { boomContact: state.boomContact });
  // forecast + radio + dashboard
  drawForecastChips(ctx, state);
  drawBanner(ctx, state);
  pill(ctx, receiver.name + ' RING · BINGO 0:' + String(Math.ceil(receiver.bingoSec)).padStart(2, '0'),
    570, 78, '#ffb84d', '#241708', 13);
  drawLeftLedger(ctx, state);
  drawRightCall(ctx, state);
  drawMinimap(ctx, 80, 298, 56, state);
  panel(ctx, 14, 364, 150, 42, 'rgba(8,11,16,0.9)');
  txt(ctx, Math.round(state.spdKt) + ' KT', 89, 378, 21, INK, 'center', 900);
  txt(ctx, 'ALT ' + Math.round(state.altFt).toLocaleString('en-US') + ' FT · HDG ' + String(Math.round(state.hdg)).padStart(3, '0') + '°', 89, 398, 10.5, CYAN, 'center', 800);
  panel(ctx, 1116, 364, 150, 42, 'rgba(8,11,16,0.9)');
  txt(ctx, state.ledger.fuelKg.toLocaleString('en-US') + ' KG', 1191, 378, 19, state.ledger.fuelKg < 4200 ? RED : AMBER, 'center', 900);
  txt(ctx, 'YOUR LANDING RESERVE', 1191, 398, 10, INK, 'center', 800);
  drawRadioLine(ctx, state);
  drawGaugeStrip(ctx, state);
}
function render() {
  ctx.clearRect(0, 0, 1280, 480);
  const view = viewOverride || (state.phase === 'final' ? 'cockpit'
    : state.phase === 'hangar' ? 'hangar' : state.phase === 'debrief' ? 'debrief' : 'chase');
  if (view === 'cockpit') { drawCockpit(ctx, state); }
  else if (view === 'hangar') { drawHangar(ctx, state); drawGaugeStrip(ctx, state); }
  else if (view === 'debrief') { drawDebrief(ctx, state); drawGaugeStrip(ctx, state); }
  else drawChase();
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  stepGame(state, input, dt);
  render();
  requestAnimationFrame(frame);
}
render();
requestAnimationFrame(frame);
window.__bingoboom = { state, input, totalReceivers: RECEIVERS.length,
  totalSorties: SORTIES.length, totalUpgrades: UPGRADES.length, totalDiverts: DIVERTS.length,
  giveawayKg: 18000, bingoKg: 4200 };
