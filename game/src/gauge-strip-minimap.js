// Bottom instrument strip: eight lit round gauges (ALT SPD HDG VSI THR
// BOOM GIVEAWAY BINGO) plus the composition strip and the route minimap
// with home, the 3 divert runways and the ring queue.
import { txt, rr, INK, AMBER, CYAN, RED, GREEN } from './painter-common.js';
import { BINGO_KG } from './bingo-reserve-ledger.js';

export function drawGauge(ctx, x, y, r, label, value, frac, color) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
  ctx.fillStyle = '#10151d'; ctx.fill();
  ctx.strokeStyle = 'rgba(232,196,140,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.75 + i * Math.PI * 1.5 / 10;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (r - 5), y + Math.sin(a) * (r - 5));
    ctx.lineTo(x + Math.cos(a) * (r - 1.5), y + Math.sin(a) * (r - 1.5));
    ctx.strokeStyle = i > 7 ? RED : 'rgba(242,232,213,0.75)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  const a = Math.PI * 0.75 + Math.max(0, Math.min(1, frac)) * Math.PI * 1.5;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * (r - 7), y + Math.sin(a) * (r - 7));
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 3.4, 0, 7); ctx.fillStyle = '#e8c48c'; ctx.fill();
  txt(ctx, value, x, y + r * 0.52, 11.5, INK, 'center', 900);
  txt(ctx, label, x, y - r - 8, 9.5, '#cbb98f', 'center', 800);
}
export function drawGaugeStrip(ctx, state) {
  ctx.fillStyle = 'rgba(8,11,16,0.94)'; ctx.fillRect(0, 414, 1280, 66);
  ctx.strokeStyle = 'rgba(232,164,76,0.8)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, 414); ctx.lineTo(1280, 414); ctx.stroke();
  const fuel = state.ledger.fuelKg;
  const gauges = [
    ['ALT', Math.round(state.altFt).toLocaleString('en-US'), state.altFt / 9000, CYAN],
    ['SPD KT', String(Math.round(state.spdKt)), state.spdKt / 360, CYAN],
    ['HDG', String(Math.round(state.hdg)).padStart(3, '0') + '°', state.hdg / 360, INK],
    ['VSI', String(Math.round(state.vsiFpm)), 0.5 + state.vsiFpm / 5200, GREEN],
    ['THR', Math.round(state.throttle * 100) + '%', state.throttle, AMBER],
    ['BOOM', state.boomContact ? 'CONTACT' : 'OFF', 1 - state.boomStress, state.boomContact ? GREEN : RED],
    ['GIVEN KG', state.ledger.givenKg.toLocaleString('en-US'), state.ledger.givenKg / 18000, AMBER],
    ['BINGO KG', fuel.toLocaleString('en-US'), fuel / 11400, fuel < BINGO_KG ? RED : fuel < BINGO_KG + 900 ? AMBER : GREEN],
  ];
  gauges.forEach((g, i) => drawGauge(ctx, 544 + i * 82, 452, 23, g[0], g[1], g[2], g[3]));
  txt(ctx, 'WASD/ARROWS FLY · SHIFT/CTRL THR · MOUSE TRIM · 1/2/3 CALL · SPACE FEED', 16, 432, 11, '#cbb98f', 'left', 800);
  txt(ctx, '9 SORTIES × 3 RECEIVERS = 27 · 3 DIVERTS · 6 UPGRADES · 18,000 KG · BINGO 4,200', 16, 456, 12, AMBER, 'left', 900);
  txt(ctx, 'SCORE ' + state.score.toLocaleString('en-US'), 1264, 432, 15, INK, 'right', 900);
  txt(ctx, 'SORTIE ' + state.sortie + '/9', 1264, 456, 13, CYAN, 'right', 900);
}
export function drawMinimap(ctx, x, y, r, state) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
  ctx.fillStyle = '#1d2c33'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.fillStyle = '#3c4a38';
  ctx.beginPath(); ctx.moveTo(x - r, y + r * 0.5);
  ctx.bezierCurveTo(x - r * 0.2, y + r * 0.1, x + r * 0.4, y + r * 0.3, x + r, y + r * 0.1);
  ctx.lineTo(x + r, y + r); ctx.lineTo(x - r, y + r); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(127,227,255,0.35)'; ctx.lineWidth = 1;
  [0.4, 0.7].forEach(f => { ctx.beginPath(); ctx.arc(x, y, r * f, 0, 7); ctx.stroke(); });
  // ring route
  ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(x - r * 0.7, y + r * 0.45);
  ctx.quadraticCurveTo(x, y - r * 0.5, x + r * 0.72, y - r * 0.34); ctx.stroke();
  ctx.setLineDash([]);
  const dot = (dx, dy, c, label) => {
    ctx.beginPath(); ctx.arc(x + dx, y + dy, 4, 0, 7); ctx.fillStyle = c; ctx.fill();
    if (dx > 0) txt(ctx, label, x + dx - 7, y + dy, 9, INK, 'right', 800);
    else txt(ctx, label, x + dx + 7, y + dy, 9, INK, 'left', 800);
  };
  dot(-r * 0.58, r * 0.52, GREEN, 'KESTREL');
  dot(r * 0.64, r * 0.52, CYAN, 'MARLIN');
  dot(r * 0.7, -r * 0.28, CYAN, 'TERN');
  dot(-r * 0.78, -r * 0.3, RED, 'OSPREY✕');
  // tanker arrow on route
  ctx.save(); ctx.translate(x + 2, y - 4); ctx.rotate(0.7);
  ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(6, 7); ctx.lineTo(0, 3); ctx.lineTo(-6, 7); ctx.closePath();
  ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
  ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
  ctx.strokeStyle = 'rgba(232,196,140,0.9)'; ctx.lineWidth = 2.2; ctx.stroke();
  txt(ctx, 'N', x, y - r + 10, 10, INK, 'center', 900);
}
