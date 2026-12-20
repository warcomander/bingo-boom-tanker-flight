// The Kestrel coast at squall-light: layered storm cloud, hazed ridges,
// a foam-edged shoreline that refuses to be straight, forest relief,
// town lights, and KESTREL 09 with its marking, PAPI, tower and hangars.
// Seven depth layers, three planes: sky, ridge/sea, airfield foreground.
import { mulberry, txt } from './painter-common.js';

export function drawSky(ctx, mood = 'squall') {
  const g = ctx.createLinearGradient(0, 0, 0, 480);
  if (mood === 'dawn') { g.addColorStop(0, '#33456b'); g.addColorStop(0.45, '#8a6a7d'); g.addColorStop(0.72, '#f0a05c'); g.addColorStop(1, '#5c4a52'); }
  else if (mood === 'golden') { g.addColorStop(0, '#2e4a73'); g.addColorStop(0.5, '#b97a5e'); g.addColorStop(0.75, '#f7b95e'); g.addColorStop(1, '#6b4a44'); }
  else { g.addColorStop(0, '#232f47'); g.addColorStop(0.42, '#5d5468'); g.addColorStop(0.68, '#c97a52'); g.addColorStop(1, '#4a3f4a'); }
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 480);
  // sun breaking under the squall deck, left of frame
  const sun = ctx.createRadialGradient(300, 268, 8, 300, 268, 260);
  sun.addColorStop(0, 'rgba(255,214,140,0.95)'); sun.addColorStop(0.25, 'rgba(255,170,90,0.45)'); sun.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = sun; ctx.fillRect(0, 0, 760, 480);
  ctx.beginPath(); ctx.arc(300, 268, 30, 0, 7); ctx.fillStyle = '#ffd98f'; ctx.fill();
}
function cloudBank(ctx, seed, yBase, dark, rim, n, spread) {
  const rnd = mulberry(seed);
  for (let i = 0; i < n; i++) {
    const x = rnd() * 1360 - 40, y = yBase + rnd() * spread, r = 26 + rnd() * 56;
    const g = ctx.createRadialGradient(x, y - r * 0.35, r * 0.15, x, y, r);
    g.addColorStop(0, rim); g.addColorStop(0.55, dark); g.addColorStop(1, 'rgba(30,34,48,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x, y, r * 1.55, r * 0.62, 0, 0, 7); ctx.fill();
  }
}
export function drawClouds(ctx) {
  cloudBank(ctx, 71, 26, 'rgba(38,44,62,0.92)', 'rgba(120,116,140,0.85)', 26, 54);   // storm deck
  cloudBank(ctx, 97, 92, 'rgba(52,54,74,0.75)', 'rgba(214,150,110,0.7)', 16, 40);    // lit mid layer
  cloudBank(ctx, 113, 196, 'rgba(70,64,84,0.4)', 'rgba(240,180,120,0.5)', 10, 30);   // low scud
}
function ridge(ctx, seed, baseY, amp, color, snow) {
  const rnd = mulberry(seed); const pts = [];
  for (let x = -40; x <= 1320; x += 46) pts.push([x, baseY - rnd() * amp - Math.sin(x * 0.006 + seed) * amp * 0.5]);
  ctx.beginPath(); ctx.moveTo(-40, 480);
  pts.forEach(p => ctx.lineTo(p[0], p[1]));
  ctx.lineTo(1320, 480); ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  if (snow) {
    ctx.fillStyle = 'rgba(240,238,244,0.75)';
    pts.forEach(p => { if (p[1] < baseY - amp * 0.72) { ctx.beginPath(); ctx.moveTo(p[0] - 17, p[1] + 15); ctx.lineTo(p[0], p[1]); ctx.lineTo(p[0] + 17, p[1] + 15); ctx.lineTo(p[0] + 5, p[1] + 9); ctx.lineTo(p[0] - 4, p[1] + 12); ctx.closePath(); ctx.fill(); } });
  }
  return pts;
}
export function drawCoastAndField(ctx, opts = {}) {
  const horizon = opts.horizon ?? 302;
  ridge(ctx, 31, horizon - 6, 96, 'rgba(92,84,112,0.72)', true);      // far hazed ridge
  ridge(ctx, 47, horizon + 16, 62, 'rgba(62,66,78,0.9)', false);      // near ridge
  // sea, left and centre, with sun glitter
  const sea = ctx.createLinearGradient(0, horizon, 0, 480);
  sea.addColorStop(0, '#7a6a72'); sea.addColorStop(0.25, '#3e5a6e'); sea.addColorStop(1, '#22384a');
  ctx.beginPath(); ctx.moveTo(0, horizon);
  ctx.bezierCurveTo(300, horizon + 8, 520, horizon + 44, 700, horizon + 62);
  ctx.bezierCurveTo(880, horizon + 80, 1080, horizon + 58, 1280, horizon + 84);
  ctx.lineTo(1280, 480); ctx.lineTo(0, 480); ctx.closePath(); ctx.fillStyle = sea; ctx.fill();
  const rnd = mulberry(211);
  ctx.strokeStyle = 'rgba(255,205,140,0.5)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 90; i++) {
    const x = 120 + rnd() * 420, y = horizon + 12 + rnd() * 110, w = 8 + rnd() * 30;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  }
  // landmass right: relief, forest speckle, fields
  ctx.beginPath(); ctx.moveTo(560, 480);
  ctx.bezierCurveTo(640, horizon + 66, 900, horizon + 44, 1280, horizon + 78);
  ctx.lineTo(1280, 480); ctx.closePath();
  const land = ctx.createLinearGradient(0, horizon + 40, 0, 480);
  land.addColorStop(0, '#5c6248'); land.addColorStop(0.5, '#434c38'); land.addColorStop(1, '#2e362a');
  ctx.fillStyle = land; ctx.fill();
  const fr = mulberry(307);
  for (let i = 0; i < 520; i++) {
    const x = 600 + fr() * 680, y = horizon + 52 + fr() * 128;
    ctx.fillStyle = fr() > 0.5 ? 'rgba(28,44,30,0.8)' : 'rgba(96,110,66,0.7)';
    ctx.beginPath(); ctx.arc(x, y, 1.6 + fr() * 3.2, 0, 7); ctx.fill();
  }
  // foam along the curved shoreline
  ctx.strokeStyle = 'rgba(245,240,228,0.85)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(560, 480);
  ctx.bezierCurveTo(640, horizon + 66, 900, horizon + 44, 1280, horizon + 78); ctx.stroke();
  ctx.strokeStyle = 'rgba(245,240,228,0.35)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(548, 480);
  ctx.bezierCurveTo(632, horizon + 74, 896, horizon + 54, 1280, horizon + 90); ctx.stroke();
  if (opts.airport !== false) drawKestrelField(ctx, opts.ax ?? 700, opts.ay ?? 372, opts.as ?? 1);
  // town lights cluster, organic along the coast road
  const tr = mulberry(401);
  for (let i = 0; i < 70; i++) {
    const x = 980 + tr() * 260, y = horizon + 58 + tr() * 54;
    ctx.fillStyle = tr() > 0.4 ? 'rgba(255,196,110,0.95)' : 'rgba(255,240,210,0.9)';
    ctx.fillRect(x, y, 2.4, 2.4);
  }
}
export function drawKestrelField(ctx, cx, cy, s = 1) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.rotate(-0.045);
  // apron + taxiway
  ctx.fillStyle = '#4c4f52'; ctx.fillRect(-210, 16, 430, 34);
  ctx.fillStyle = '#3d4045'; ctx.fillRect(-60, -6, 26, 26); ctx.fillRect(120, -6, 26, 26);
  // runway 09 strip in perspective
  const rw = ctx.createLinearGradient(0, -16, 0, 16);
  rw.addColorStop(0, '#5a5d60'); rw.addColorStop(1, '#33363b');
  ctx.beginPath(); ctx.moveTo(-260, 12); ctx.lineTo(270, -8); ctx.lineTo(270, 10); ctx.lineTo(-260, 34); ctx.closePath();
  ctx.fillStyle = rw; ctx.fill();
  ctx.strokeStyle = 'rgba(245,242,232,0.9)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-260, 12); ctx.lineTo(270, -8); ctx.stroke();
  // threshold bars + 09 marking + centreline dashes
  ctx.fillStyle = '#f5f2e8';
  for (let i = 0; i < 6; i++) ctx.fillRect(-252 + i * 7, 14 + i * 0.2, 4, 15);
  txt(ctx, '09', -196, 24, 21, '#f5f2e8', 'center', 900);
  for (let x = -150; x < 250; x += 42) {
    ctx.save(); ctx.translate(x, 19 - (x + 260) * 0.038); ctx.rotate(-0.038);
    ctx.fillRect(0, -1.6, 24, 3.2); ctx.restore();
  }
  // edge lights + PAPI (2 white 2 red = on glidepath)
  for (let x = -250; x <= 260; x += 36) {
    ctx.beginPath(); ctx.arc(x, 8 - (x + 260) * 0.038, 2.2, 0, 7); ctx.fillStyle = '#ffe9a8'; ctx.fill();
  }
  [[-118, '#ffffff'], [-106, '#ffffff'], [-94, '#ff4a3d'], [-82, '#ff4a3d']].forEach(p => {
    ctx.beginPath(); ctx.arc(p[0], 2, 3.4, 0, 7); ctx.fillStyle = p[1]; ctx.fill();
    ctx.strokeStyle = '#14161a'; ctx.lineWidth = 1; ctx.stroke();
  });
  // tower + hangars + parked jet silhouette
  ctx.fillStyle = '#6b6f74'; ctx.fillRect(168, -52, 13, 46);
  ctx.fillStyle = '#2c3e50'; ctx.fillRect(162, -64, 25, 14);
  ctx.fillStyle = '#9fd8e8'; ctx.fillRect(165, -61, 19, 7);
  ctx.beginPath(); ctx.arc(174, -70, 3, 0, 7); ctx.fillStyle = '#ff5a4d'; ctx.fill();
  [[-150, 44], [-58, 46], [52, 44]].forEach(h => {
    ctx.fillStyle = '#565a5e'; ctx.fillRect(h[0], h[1] - 22, 74, 24);
    ctx.beginPath(); ctx.arc(h[0] + 37, h[1] - 22, 37, Math.PI, 0); ctx.fillStyle = '#6d7176'; ctx.fill();
    ctx.fillStyle = 'rgba(255,214,140,0.85)'; ctx.fillRect(h[0] + 10, h[1] - 12, 54, 10);
  });
  txt(ctx, 'KESTREL 09', 196, 30, 13, '#ffd98f', 'left', 900);
  ctx.restore();
}
export function drawEnvironment(ctx, opts = {}) {
  drawSky(ctx, opts.mood || 'squall');
  drawClouds(ctx);
  drawCoastAndField(ctx, opts);
}
