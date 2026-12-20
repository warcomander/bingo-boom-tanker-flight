// Inside the tanker on final to KESTREL 09: windshield pillars frame the
// runway, overhead switch panel, glareshield, live PFD/ND, yoke and
// throttle quadrant that move with the pilot's hands, side consoles.
// The reserve gauge glows red - this landing is bought, not given.
import { txt, rr, panel, INK, AMBER, CYAN, RED, GREEN, mulberry } from './painter-common.js';
import { BINGO_KG } from './bingo-reserve-ledger.js';
import { drawGauge } from './gauge-strip-minimap.js';

function approachView(ctx, state) {
  // sky + coast through the windshield
  const g = ctx.createLinearGradient(0, 40, 0, 330);
  g.addColorStop(0, '#3a4a6b'); g.addColorStop(0.55, '#a8766a'); g.addColorStop(0.8, '#e89a5c'); g.addColorStop(1, '#5c5a4c');
  ctx.fillStyle = g; ctx.fillRect(120, 36, 1040, 300);
  ctx.beginPath(); ctx.arc(430, 238, 26, 0, 7); ctx.fillStyle = '#ffd98f'; ctx.fill();
  const cr = mulberry(907);
  for (let i = 0; i < 16; i++) {
    const x = 160 + cr() * 960, y = 58 + cr() * 120, r = 22 + cr() * 46;
    const cg = ctx.createRadialGradient(x, y - r * 0.3, 4, x, y, r);
    cg.addColorStop(0, 'rgba(240,190,150,0.75)'); cg.addColorStop(1, 'rgba(70,66,88,0)');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.ellipse(x, y, r * 1.7, r * 0.55, 0, 0, 7); ctx.fill();
  }
  // ridges + sea left, land right
  ctx.fillStyle = 'rgba(84,78,104,0.85)';
  ctx.beginPath(); ctx.moveTo(120, 262);
  [200, 300, 420, 560, 700, 860, 1000, 1160].forEach((x, i) => ctx.lineTo(x, 262 - [38, 66, 44, 74, 50, 68, 42, 30][i]));
  ctx.lineTo(1160, 336); ctx.lineTo(120, 336); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#33505f'; ctx.fillRect(120, 272, 430, 64);
  ctx.fillStyle = '#46523e'; ctx.fillRect(550, 272, 610, 64);
  const rnd = mulberry(503);
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(30,46,32,0.8)' : 'rgba(104,118,74,0.7)';
    ctx.beginPath(); ctx.arc(560 + rnd() * 590, 278 + rnd() * 54, 1.6 + rnd() * 3, 0, 7); ctx.fill();
  }
  // runway 09 in perspective, threshold near, vanishing at the PAPI
  const cx = 640 + state.bank * 60, horizonY = 236, nearY = 328, nearW = 232, farW = 30;
  ctx.beginPath();
  ctx.moveTo(cx - nearW, nearY); ctx.lineTo(cx - farW, horizonY);
  ctx.lineTo(cx + farW, horizonY); ctx.lineTo(cx + nearW, nearY); ctx.closePath();
  const rw = ctx.createLinearGradient(0, horizonY, 0, nearY);
  rw.addColorStop(0, '#6a6e72'); rw.addColorStop(1, '#2f3237');
  ctx.fillStyle = rw; ctx.fill();
  ctx.strokeStyle = '#f5f2e8'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx - nearW, nearY); ctx.lineTo(cx - farW, horizonY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + nearW, nearY); ctx.lineTo(cx + farW, horizonY); ctx.stroke();
  // centreline dashes shrinking to the horizon
  ctx.fillStyle = '#f5f2e8';
  for (let i = 0; i < 7; i++) {
    const t = i / 7, y = nearY - t * (nearY - horizonY), w = 7 * (1 - t) + 1.4, h = 12 * (1 - t) + 2;
    ctx.fillRect(cx - w / 2, y - h, w, h);
  }
  // threshold bars + 09
  for (let i = 0; i < 8; i++) ctx.fillRect(cx - 150 + i * 38, nearY - 16, 20, 13);
  txt(ctx, '09', cx, nearY - 52, 30, '#f5f2e8', 'center', 900);
  // touchdown zone marks + edge lights
  [-1, 1].forEach(side => {
    for (let i = 0; i < 6; i++) {
      const t = i / 6, y = nearY - t * 62, x = cx + side * (nearW - t * (nearW - farW));
      ctx.beginPath(); ctx.arc(x, y, 3.4 - t * 1.6, 0, 7); ctx.fillStyle = '#ffe9a8'; ctx.fill();
    }
  });
  // PAPI left of threshold: 2 white 2 red, on glidepath
  [['#ffffff', 0], ['#ffffff', 1], ['#ff4a3d', 2], ['#ff4a3d', 3]].forEach(p => {
    ctx.beginPath(); ctx.arc(cx - 272 + p[1] * 17, nearY - 30, 6, 0, 7);
    ctx.fillStyle = p[0]; ctx.fill(); ctx.strokeStyle = '#14161a'; ctx.lineWidth = 1.4; ctx.stroke();
  });
  txt(ctx, 'PAPI 2W 2R', cx - 246, nearY - 52, 11, '#ffe9c9', 'center', 900);
  // approach light sequencer
  for (let i = 1; i <= 5; i++) {
    ctx.beginPath(); ctx.arc(cx, horizonY - i * 3, 2.6, 0, 7); ctx.fillStyle = '#fff6d8'; ctx.fill();
  }
  // tower + hangars right of the strip
  ctx.fillStyle = '#6b6f74'; ctx.fillRect(928, 226, 12, 46);
  ctx.fillStyle = '#2c3e50'; ctx.fillRect(922, 214, 24, 13);
  ctx.fillStyle = '#9fd8e8'; ctx.fillRect(925, 217, 18, 6);
  [[796, 262], [972, 268]].forEach(h => {
    ctx.fillStyle = '#565a5e'; ctx.fillRect(h[0], h[1] - 18, 66, 20);
    ctx.beginPath(); ctx.arc(h[0] + 33, h[1] - 18, 33, Math.PI, 0); ctx.fillStyle = '#6d7176'; ctx.fill();
    ctx.fillStyle = 'rgba(255,214,140,0.9)'; ctx.fillRect(h[0] + 8, h[1] - 9, 50, 8);
  });
  txt(ctx, 'KESTREL 09 - FINAL ' + state.distNm.toFixed(1) + ' NM', cx, 96, 17, '#fff', 'center', 900);
}
export function drawCockpit(ctx, state) {
  ctx.fillStyle = '#171b21'; ctx.fillRect(0, 0, 1280, 480);
  ctx.save();
  // windshield aperture clip
  ctx.beginPath();
  ctx.moveTo(150, 330); ctx.lineTo(196, 64); ctx.quadraticCurveTo(640, 30, 1084, 64);
  ctx.lineTo(1130, 330); ctx.closePath(); ctx.clip();
  approachView(ctx, state);
  // glass reflection streak
  ctx.fillStyle = 'rgba(200,230,250,0.10)';
  ctx.beginPath(); ctx.moveTo(300, 336); ctx.lineTo(560, 40); ctx.lineTo(660, 40); ctx.lineTo(420, 336); ctx.closePath(); ctx.fill();
  ctx.restore();
  // pillars + centre post + glareshield
  ctx.fillStyle = '#232830';
  ctx.beginPath(); ctx.moveTo(96, 348); ctx.lineTo(168, 44); ctx.lineTo(214, 52); ctx.lineTo(168, 348); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1184, 348); ctx.lineTo(1112, 44); ctx.lineTo(1066, 52); ctx.lineTo(1112, 348); ctx.closePath(); ctx.fill();
  ctx.fillRect(634, 38, 12, 84);
  ctx.fillStyle = '#1c2027'; ctx.fillRect(0, 0, 1280, 40);
  // overhead panel: switch rows, guarded toggles, annunciators
  panel(ctx, 396, 4, 488, 34, 'rgba(24,28,36,0.98)');
  const rnd = mulberry(601);
  for (let i = 0; i < 22; i++) {
    const x = 412 + i * 21;
    ctx.fillStyle = rnd() > 0.72 ? AMBER : rnd() > 0.5 ? '#3f8f5f' : '#39414d';
    rr(ctx, x, 10, 13, 9, 2); ctx.fill();
    ctx.fillStyle = '#12161c'; ctx.fillRect(x + 5, 22, 3, 9);
    ctx.beginPath(); ctx.arc(x + 6.5, 24 + (i % 2) * 6, 2.6, 0, 7); ctx.fillStyle = '#c8ccd2'; ctx.fill();
  }
  txt(ctx, 'BOOM PUMPS · FUEL XFER · BINGO WARN', 640, 46, 10, '#cbb98f', 'center', 800);
  // glareshield + main panel
  ctx.fillStyle = '#20252e'; ctx.fillRect(0, 330, 1280, 150);
  ctx.fillStyle = '#2a303a'; ctx.fillRect(0, 330, 1280, 16);
  // PFD (attitude) left-centre
  panel(ctx, 300, 356, 150, 104, '#0a1018');
  ctx.save(); rr(ctx, 306, 362, 138, 92, 6); ctx.clip();
  ctx.translate(375, 408); ctx.rotate(-state.bank * 0.8);
  ctx.fillStyle = '#2e6da8'; ctx.fillRect(-90, -70, 180, 70);
  ctx.fillStyle = '#7a5a34'; ctx.fillRect(-90, 0, 180, 70);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
  [-30, -15, 15, 30].forEach(dy => { ctx.beginPath(); ctx.moveTo(-26, dy); ctx.lineTo(26, dy); ctx.stroke(); });
  ctx.restore();
  ctx.strokeStyle = AMBER; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(340, 408); ctx.lineTo(364, 408); ctx.lineTo(375, 418); ctx.lineTo(386, 408); ctx.lineTo(410, 408); ctx.stroke();
  txt(ctx, 'PFD ' + Math.round(state.spdKt) + 'KT', 375, 375, 11, CYAN, 'center', 900);
  // ND (route) right-centre
  panel(ctx, 830, 356, 150, 104, '#0a1018');
  ctx.strokeStyle = 'rgba(127,227,255,0.4)';
  [26, 46].forEach(r => { ctx.beginPath(); ctx.arc(905, 446, r, Math.PI, 0); ctx.stroke(); });
  ctx.strokeStyle = GREEN; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(905, 446); ctx.lineTo(905 + state.bank * 40, 386); ctx.stroke();
  ctx.beginPath(); ctx.arc(905 + state.bank * 40, 386, 4.5, 0, 7); ctx.fillStyle = AMBER; ctx.fill();
  txt(ctx, 'ND KESTREL 09', 905, 368, 11, CYAN, 'center', 900);
  txt(ctx, state.distNm.toFixed(1) + ' NM', 905, 438, 12, INK, 'center', 900);
  // centre stack: reserve red + engine gauges
  panel(ctx, 466, 356, 348, 104, '#0d1117');
  txt(ctx, 'LANDING RESERVE', 640, 370, 12, '#cbb98f', 'center', 900);
  txt(ctx, state.ledger.fuelKg.toLocaleString('en-US') + ' KG', 640, 396, 30,
    state.ledger.fuelKg < BINGO_KG ? RED : AMBER, 'center', 900);
  txt(ctx, (state.ledger.fuelKg < BINGO_KG ? 'BELOW BINGO 4,200 - GLIDE HOME' : 'ABOVE BINGO 4,200 - RESERVE HELD'), 640, 420, 11.5,
    state.ledger.fuelKg < BINGO_KG ? RED : GREEN, 'center', 900);
  drawGauge(ctx, 512, 438, 17, 'N1', Math.round(state.throttle * 100) + '', state.throttle, AMBER);
  drawGauge(ctx, 768, 438, 17, 'ALT', Math.round(state.altFt) + '', state.altFt / 9000, CYAN);
  // yoke (moves with bank/pitch) + throttle quadrant (moves with throttle)
  ctx.save(); ctx.translate(375, 458); ctx.rotate(state.bank * 0.55);
  ctx.strokeStyle = '#454f5c'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(0, -16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-52, -26); ctx.quadraticCurveTo(0, -6, 52, -26); ctx.stroke();
  ctx.fillStyle = '#2c333e'; rr(ctx, -17, -30, 34, 22, 6); ctx.fill();
  txt(ctx, '09', 0, -19, 12, AMBER, 'center', 900);
  ctx.restore();
  panel(ctx, 596, 432, 88, 44, '#141920');
  for (let i = 0; i < 4; i++) {
    const x = 612 + i * 19, top = 468 - state.throttle * 20;
    ctx.strokeStyle = '#39414d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, 474); ctx.lineTo(x, 446); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, top, 6, 0, 7); ctx.fillStyle = i < 2 ? '#e8e2d2' : AMBER; ctx.fill();
  }
  txt(ctx, 'THR', 640, 438, 9, '#cbb98f', 'center', 800);
  // side consoles with lit keys
  [36, 1020].forEach(cx0 => {
    panel(ctx, cx0, 356, 224, 104, '#11161e');
    const r2 = mulberry(cx0);
    for (let i = 0; i < 36; i++) {
      ctx.fillStyle = r2() > 0.8 ? AMBER : r2() > 0.62 ? '#2f6f4f' : '#2a323e';
      rr(ctx, cx0 + 12 + (i % 9) * 23, 368 + Math.floor(i / 9) * 22, 17, 15, 3); ctx.fill();
    }
  });
  txt(ctx, 'FUEL PANEL', 148, 362, 10, CYAN, 'center', 900);
  txt(ctx, 'BOOM OPERATOR', 1132, 362, 10, CYAN, 'center', 900);
  // HUD tape: ALT SPD HDG across the glareshield
  pillHud(ctx, state);
}
function pillHud(ctx, state) {
  panel(ctx, 452, 333, 376, 23, 'rgba(8,12,16,0.88)');
  txt(ctx, 'ALT ' + Math.round(state.altFt).toLocaleString('en-US') + ' FT', 516, 345, 13, CYAN, 'center', 900);
  txt(ctx, 'SPD ' + Math.round(state.spdKt) + ' KT', 640, 345, 13, INK, 'center', 900);
  txt(ctx, 'HDG ' + String(Math.round(state.hdg)).padStart(3, '0') + '°', 764, 345, 13, AMBER, 'center', 900);
}
