// The tanker, built as one airframe: long grey fuselage with cylinder
// shading, swept wings with proportional pods, fin and stabilisers grown
// out of the tail cone, and the boom leaving the tail belly at 35 degrees
// for the receiver's spine. Three-quarter from above-front, banking.
import { txt } from './painter-common.js';

function pod(ctx, x, y, s, dark) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createLinearGradient(0, -13, 0, 13);
  g.addColorStop(0, dark ? '#7d838c' : '#a8aeb6'); g.addColorStop(0.45, dark ? '#565c64' : '#7c828b'); g.addColorStop(1, '#33383f');
  ctx.beginPath();
  ctx.moveTo(-34, -9); ctx.quadraticCurveTo(28, -15, 40, -4); ctx.quadraticCurveTo(44, 4, 34, 10);
  ctx.quadraticCurveTo(-20, 15, -34, 7); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); ctx.ellipse(38, 1, 7, 9.5, 0, 0, 7); ctx.fillStyle = '#14171c'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(39, 1, 3.4, 5.5, 0, 0, 7); ctx.fillStyle = '#3a4149'; ctx.fill();
  ctx.fillStyle = 'rgba(255,190,110,0.85)'; ctx.fillRect(-36, -2, 7, 4);
  ctx.restore();
}
export function drawTanker(ctx, x, y, s = 1, bank = -0.16, opts = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(bank); ctx.scale(s, s);
  const grey = ctx.createLinearGradient(0, -42, 0, 44);
  grey.addColorStop(0, '#c3c8cf'); grey.addColorStop(0.32, '#969da6'); grey.addColorStop(0.62, '#6e757f'); grey.addColorStop(1, '#42484f');
  // far wing (behind fuselage, darker, swept up-back)
  ctx.beginPath();
  ctx.moveTo(46, -16); ctx.lineTo(-96, -118); ctx.lineTo(-138, -112); ctx.lineTo(-52, -8); ctx.closePath();
  ctx.fillStyle = '#5d646e'; ctx.fill();
  ctx.strokeStyle = 'rgba(20,24,30,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  pod(ctx, -38, -62, 0.82, true);
  // horizontal stabilisers grown from the tail cone
  ctx.beginPath(); ctx.moveTo(-238, -8); ctx.lineTo(-306, -52); ctx.lineTo(-322, -40); ctx.lineTo(-262, 2); ctx.closePath();
  ctx.fillStyle = '#7a818b'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-236, 12); ctx.lineTo(-292, 52); ctx.lineTo(-308, 42); ctx.lineTo(-258, 6); ctx.closePath();
  ctx.fillStyle = '#646b75'; ctx.fill(); ctx.stroke();
  // vertical fin, root fairing sweeping into the spine
  ctx.beginPath();
  ctx.moveTo(-196, -26); ctx.quadraticCurveTo(-238, -104, -262, -128);
  ctx.lineTo(-296, -124); ctx.quadraticCurveTo(-282, -64, -268, -18);
  ctx.quadraticCurveTo(-232, -30, -196, -26); ctx.closePath();
  const fin = ctx.createLinearGradient(0, -128, 0, -16);
  fin.addColorStop(0, '#aab1ba'); fin.addColorStop(1, '#6e757f');
  ctx.fillStyle = fin; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#c8503c'; ctx.fillRect(-294, -124, 34, 13);
  txt(ctx, '09', -277, -96, 19, '#f2e8d5', 'center', 900);
  ctx.beginPath(); ctx.arc(-277, -132, 3.4, 0, 7); ctx.fillStyle = '#ff5a4d'; ctx.fill();
  // fuselage: nose right, tail cone left, one continuous body
  ctx.beginPath();
  ctx.moveTo(292, 2);
  ctx.quadraticCurveTo(288, -26, 238, -36);
  ctx.quadraticCurveTo(120, -46, -60, -40);
  ctx.quadraticCurveTo(-210, -34, -272, -14);
  ctx.quadraticCurveTo(-292, -6, -288, 4);
  ctx.quadraticCurveTo(-250, 22, -160, 32);
  ctx.quadraticCurveTo(40, 46, 210, 34);
  ctx.quadraticCurveTo(282, 26, 292, 2);
  ctx.closePath(); ctx.fillStyle = grey; ctx.fill();
  ctx.strokeStyle = 'rgba(18,22,28,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  // sunlit spine highlight + belly shadow
  ctx.beginPath(); ctx.moveTo(250, -30); ctx.quadraticCurveTo(60, -44, -190, -30);
  ctx.quadraticCurveTo(60, -34, 250, -22); ctx.closePath();
  ctx.fillStyle = 'rgba(255,226,180,0.5)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-240, 24); ctx.quadraticCurveTo(40, 46, 220, 32);
  ctx.quadraticCurveTo(40, 36, -220, 16); ctx.closePath();
  ctx.fillStyle = 'rgba(16,20,26,0.42)'; ctx.fill();
  // cheatline, windows, markings
  ctx.fillStyle = '#31435c'; ctx.fillRect(-236, -4, 470, 7);
  ctx.fillStyle = '#c8503c'; ctx.fillRect(-236, 3, 470, 3);
  ctx.fillStyle = 'rgba(190,228,246,0.95)';
  for (let wx = -200; wx < 196; wx += 26) { ctx.beginPath(); ctx.arc(wx, -14, 3.6, 0, 7); ctx.fill(); }
  txt(ctx, 'KESTREL TANKER', 148, -27, 15, '#eef1f4', 'center', 900);
  txt(ctx, 'YOU ARE THE FUEL', -168, 20, 11, '#ffd98f', 'center', 800);
  // cockpit glass, wrapped around the nose
  ctx.beginPath();
  ctx.moveTo(238, -30); ctx.quadraticCurveTo(272, -26, 286, -8); ctx.lineTo(258, -6);
  ctx.quadraticCurveTo(246, -18, 232, -20); ctx.closePath();
  const glass = ctx.createLinearGradient(230, -32, 288, -4);
  glass.addColorStop(0, '#bfe6f4'); glass.addColorStop(0.5, '#3d6a86'); glass.addColorStop(1, '#16242f');
  ctx.fillStyle = glass; ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(20,26,34,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(254, -27); ctx.lineTo(262, -6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(270, -22); ctx.lineTo(274, -6); ctx.stroke();
  // roundel + rescue arrow + panel seams
  ctx.beginPath(); ctx.arc(168, 12, 11, 0, 7); ctx.fillStyle = '#31435c'; ctx.fill();
  ctx.beginPath(); ctx.arc(168, 12, 6.5, 0, 7); ctx.fillStyle = '#e8e2d2'; ctx.fill();
  ctx.beginPath(); ctx.arc(168, 12, 3, 0, 7); ctx.fillStyle = '#c8503c'; ctx.fill();
  ctx.strokeStyle = 'rgba(24,30,38,0.35)'; ctx.lineWidth = 1.2;
  [-150, -60, 30, 120, 205].forEach(px => { ctx.beginPath(); ctx.moveTo(px, -38); ctx.quadraticCurveTo(px + 6, 0, px, 36); ctx.stroke(); });
  // near wing with root fairing, swept down-back toward the viewer
  ctx.beginPath();
  ctx.moveTo(74, 12); ctx.lineTo(-128, 128); ctx.lineTo(-186, 122); ctx.lineTo(-84, 2);
  ctx.quadraticCurveTo(-10, 26, 74, 12); ctx.closePath();
  const wing = ctx.createLinearGradient(0, 0, -140, 130);
  wing.addColorStop(0, '#9aa1ab'); wing.addColorStop(0.55, '#767e89'); wing.addColorStop(1, '#4c535d');
  ctx.fillStyle = wing; ctx.fill();
  ctx.strokeStyle = 'rgba(18,22,28,0.65)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(8, 16, 86, 20, 0.1, 0, 7);
  ctx.fillStyle = 'rgba(150,157,168,0.85)'; ctx.fill();
  // wing walkway stripes + tip light
  ctx.strokeStyle = 'rgba(24,30,38,0.4)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(30, 34); ctx.lineTo(-120, 116); ctx.stroke();
  ctx.beginPath(); ctx.arc(-182, 122, 4, 0, 7); ctx.fillStyle = '#8fe388'; ctx.fill();
  pod(ctx, -34, 74, 1.05, false);
  pod(ctx, -108, 104, 0.92, false);
  // boom: leaves the tail belly, 35 degrees down-back, ruddervators at tip
  if (opts.boom !== false) {
    const bx = -252, by = 26, tx = opts.boomTipX ?? -372, ty = opts.boomTipY ?? 104;
    ctx.strokeStyle = '#2e343c'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = '#8b929c'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,226,180,0.75)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(bx - 4, by - 3); ctx.lineTo(tx - 4, ty - 3); ctx.stroke();
    // telescoping section + contact light
    const mx = bx + (tx - bx) * 0.62, my = by + (ty - by) * 0.62;
    ctx.strokeStyle = '#c8503c'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + (tx - bx) * 0.1, my + (ty - by) * 0.1); ctx.stroke();
    ctx.beginPath(); ctx.arc(tx, ty, 5, 0, 7); ctx.fillStyle = opts.boomContact ? '#8fe388' : '#ffb84d'; ctx.fill();
    // ruddervator V near the tip
    ctx.fillStyle = '#6e757f';
    ctx.beginPath(); ctx.moveTo(tx + 26, ty - 18); ctx.lineTo(tx + 2, ty - 34); ctx.lineTo(tx + 8, ty - 12); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(tx + 26, ty - 14); ctx.lineTo(tx + 34, ty + 8); ctx.lineTo(tx + 12, ty - 4); ctx.closePath(); ctx.fill();
    // boom operator window blister under the tail
    ctx.beginPath(); ctx.ellipse(-228, 34, 17, 9, 0.2, 0, 7);
    ctx.fillStyle = '#22384a'; ctx.fill(); ctx.strokeStyle = '#141a20'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-232, 31, 7, 3.6, 0.2, 0, 7); ctx.fillStyle = 'rgba(170,220,240,0.8)'; ctx.fill();
  }
  // landing gear for touchdown / hangar scenes
  if (opts.gear) {
    ctx.strokeStyle = '#2c3138'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    [[196, 34, 196, 74], [-20, 44, -20, 86], [44, 44, 44, 86]].forEach(g => {
      ctx.beginPath(); ctx.moveTo(g[0], g[1]); ctx.lineTo(g[2], g[3]); ctx.stroke();
      ctx.beginPath(); ctx.arc(g[2], g[3] + 8, 13, 0, 7); ctx.fillStyle = '#171a1e'; ctx.fill();
      ctx.beginPath(); ctx.arc(g[2], g[3] + 8, 5.5, 0, 7); ctx.fillStyle = '#9aa1ab'; ctx.fill();
    });
  }
  ctx.restore();
}
