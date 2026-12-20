// Hangar board and touchdown debrief: the ledger as a place, not a
// spreadsheet - arched hangar, parked tanker, 27 receiver names chalked
// by sortie, 6 upgrade crates; then the landing grade on the strip.
import { txt, rr, panel, INK, AMBER, CYAN, RED, GREEN, mulberry } from './painter-common.js';
import { RECEIVERS, SORTIES, UPGRADES } from './receivers-27-ledger.js';
import { drawTanker } from './tanker-airframe-painter.js';
import { gradeLanding } from './debrief-landing-grade.js';
import { drawEnvironment } from './terrain-coast-runways.js';

export function drawHangar(ctx, state) {
  // hangar interior: arched roof, trusses, hanging lamps, concrete floor
  const g = ctx.createLinearGradient(0, 0, 0, 480);
  g.addColorStop(0, '#1c2129'); g.addColorStop(0.62, '#2c3138'); g.addColorStop(1, '#3a3d40');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 480);
  ctx.strokeStyle = 'rgba(150,158,168,0.5)'; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.arc(640, 470, 640 - i * 86, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(120,128,140,0.45)'; ctx.lineWidth = 3;
  for (let x = 120; x <= 1160; x += 130) { ctx.beginPath(); ctx.moveTo(x, 26); ctx.lineTo(640 + (x - 640) * 1.28, 356); ctx.stroke(); }
  // open door glow behind the tanker
  const door = ctx.createRadialGradient(640, 300, 40, 640, 300, 430);
  door.addColorStop(0, 'rgba(255,190,110,0.55)'); door.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = door; ctx.fillRect(180, 40, 920, 380);
  [250, 500, 780, 1030].forEach(x => {
    ctx.strokeStyle = '#12161c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(x, 74); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, 82, 11, 0, 7); ctx.fillStyle = '#ffd98f'; ctx.fill();
    const lg = ctx.createRadialGradient(x, 82, 4, x, 82, 90);
    lg.addColorStop(0, 'rgba(255,214,140,0.5)'); lg.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = lg; ctx.fillRect(x - 90, 0, 180, 200);
  });
  // floor with painted lines + oil sheen
  ctx.fillStyle = '#33363b'; ctx.fillRect(0, 356, 1280, 124);
  ctx.strokeStyle = 'rgba(255,184,77,0.75)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(60, 430); ctx.lineTo(1220, 430); ctx.stroke();
  ctx.strokeStyle = 'rgba(240,240,240,0.25)'; ctx.lineWidth = 2;
  for (let x = 80; x < 1280; x += 160) { ctx.beginPath(); ctx.moveTo(x, 356); ctx.lineTo(x - 40, 480); ctx.stroke(); }
  // parked tanker, gear down, boom stowed up
  drawTanker(ctx, 640, 268, 0.86, 0, { gear: true, boomTipX: -330, boomTipY: 58 });
  // title banner
  panel(ctx, 356, 8, 568, 46, 'rgba(10,13,18,0.92)');
  txt(ctx, 'HANGAR LEDGER - 27 RECEIVERS, 9 SORTIES', 640, 24, 17, AMBER, 'center', 900);
  txt(ctx, 'EVERY NAME IS A JET THAT DRINKS YOUR LANDING RESERVE', 640, 42, 11, INK, 'center', 800);
  // ledger board left: 9 sorties x 3 names, chalk on slate
  panel(ctx, 14, 62, 300, 342, 'rgba(16,22,26,0.96)');
  txt(ctx, 'RECEIVER LEDGER 9 × 3 = 27', 164, 80, 13.5, CYAN, 'center', 900);
  SORTIES.forEach((s, si) => {
    const y = 100 + si * 33;
    txt(ctx, 'S' + s.n + ' ' + s.name, 26, y, 10.5, AMBER, 'left', 900);
    RECEIVERS.filter(r => r.sortie === s.n).forEach((r, ri) => {
      const done = r.sortie < state.sortie || (r.sortie === state.sortie && ri < state.receiverIdx);
      txt(ctx, (done ? '✓ ' : '○ ') + r.name, 34 + ri * 94, y + 15, 10.5, done ? GREEN : INK, 'left', 800);
    });
  });
  // sortie board right + upgrades
  panel(ctx, 966, 62, 300, 196, 'rgba(16,22,26,0.96)');
  txt(ctx, 'SORTIE BOARD', 1116, 80, 13.5, CYAN, 'center', 900);
  SORTIES.forEach((s, i) => {
    const y = 100 + i * 17.5;
    const cur = s.n === state.sortie;
    if (cur) { rr(ctx, 978, y - 8, 276, 16, 4); ctx.fillStyle = 'rgba(200,120,40,0.5)'; ctx.fill(); }
    txt(ctx, (s.n < state.sortie ? '✓' : cur ? '▶' : '○') + ' ' + s.n + '. ' + s.name, 986, y, 11.5, cur ? '#fff' : INK, 'left', 800);
    txt(ctx, s.mood.toUpperCase(), 1246, y, 10, '#cbb98f', 'right', 800);
  });
  panel(ctx, 966, 266, 300, 138, 'rgba(16,22,26,0.96)');
  txt(ctx, '6 UPGRADES FITTED', 1116, 282, 13, AMBER, 'center', 900);
  UPGRADES.forEach((u, i) => {
    const y = 302 + i * 17;
    txt(ctx, '⬢ ' + u[0], 980, y, 10.5, INK, 'left', 800);
    txt(ctx, u[1], 1252, y, 9.5, GREEN, 'right', 700);
  });
  // crates + fuel drums foreground
  const rnd = mulberry(701);
  [[352, 404], [392, 404], [372, 372], [852, 404], [892, 404]].forEach(c => {
    ctx.fillStyle = '#5c4a30'; ctx.fillRect(c[0], c[1], 38, 30);
    ctx.strokeStyle = '#3a2e1c'; ctx.lineWidth = 2; ctx.strokeRect(c[0], c[1], 38, 30);
    ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + 38, c[1] + 30); ctx.stroke();
  });
  [[446, 398], [476, 398], [806, 398]].forEach(d => {
    ctx.fillStyle = '#7a3b2e'; rr(ctx, d[0], d[1], 24, 36, 4); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(d[0] + 3, d[1] + 6, 18, 4); ctx.fillRect(d[0] + 3, d[1] + 24, 18, 4);
    txt(ctx, 'KG', d[0] + 12, d[1] + 18, 9, '#ffe9c9', 'center', 900);
  });
  void rnd;
}
export function drawDebrief(ctx, state) {
  drawEnvironment(ctx, { mood: 'dawn', ax: 560, ay: 356, as: 1.35, horizon: 288 });
  // touchdown smoke + tanker rolling on KESTREL 09
  drawTanker(ctx, 500, 300, 0.84, -0.03, { gear: true, boomTipX: -338, boomTipY: 62 });
  const rnd = mulberry(809);
  for (let i = 0; i < 26; i++) {
    const x = 350 + rnd() * 240, y = 378 + rnd() * 18, r = 5 + rnd() * 13;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = 'rgba(235,232,226,' + (0.10 + rnd() * 0.2) + ')'; ctx.fill();
  }
  ctx.fillStyle = 'rgba(20,20,22,0.55)';
  ctx.fillRect(300, 392, 330, 7); ctx.fillRect(300, 404, 300, 6);
  const d = gradeLanding(state);
  panel(ctx, 330, 12, 620, 54, 'rgba(10,13,18,0.92)');
  txt(ctx, 'TOUCHDOWN KESTREL 09 - THE TANKER COMES HOME', 640, 30, 18, AMBER, 'center', 900);
  txt(ctx, d.verdict, 640, 50, 12, d.marginKg < 0 ? RED : GREEN, 'center', 800);
  // grade board right
  panel(ctx, 934, 84, 332, 300, 'rgba(10,14,20,0.94)');
  txt(ctx, 'LANDING GRADE', 1100, 106, 14, CYAN, 'center', 900);
  ctx.beginPath(); ctx.arc(1100, 176, 52, 0, 7);
  ctx.fillStyle = d.grade === 'S' ? '#c8922e' : '#3c4a58'; ctx.fill();
  ctx.strokeStyle = '#ffe9c9'; ctx.lineWidth = 3; ctx.stroke();
  txt(ctx, d.grade, 1100, 178, 58, '#fff', 'center', 900);
  const rows = [
    ['Sink rate', d.sinkFpm + ' FPM'], ['Centreline', d.centrelineM + ' M'],
    ['Reserve at touchdown', state.ledger.fuelKg.toLocaleString('en-US') + ' KG'],
    ['Bingo margin', (d.marginKg >= 0 ? '+' : '') + d.marginKg.toLocaleString('en-US') + ' KG'],
    ['Given away', state.ledger.givenKg.toLocaleString('en-US') + ' / 18,000 KG'],
    ['Rings clean', state.ringsClean + ' / 27'],
  ];
  rows.forEach((r, i) => {
    txt(ctx, r[0], 954, 248 + i * 21, 12, '#cbb98f', 'left', 700);
    txt(ctx, r[1], 1246, 248 + i * 21, 12.5, INK, 'right', 900);
  });
  // left ledger summary
  panel(ctx, 14, 84, 288, 218, 'rgba(10,14,20,0.92)');
  txt(ctx, 'SORTIE ' + state.sortie + '/9 DEBRIEF', 158, 104, 14, AMBER, 'center', 900);
  txt(ctx, d.savedLine, 158, 128, 12.5, INK, 'center', 800);
  state.queue.forEach((r, i) => {
    const y = 156 + i * 26;
    txt(ctx, r.name, 30, y, 13, INK, 'left', 900);
    txt(ctx, r.status, 30, y + 13, 10.5, r.status.includes('FLAMEOUT') ? RED : GREEN, 'left', 800);
  });
  txt(ctx, 'ENTER - NEXT SORTIE · H - HANGAR', 158, 282, 11, CYAN, 'center', 800);
}
