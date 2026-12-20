// The receiver: a whole fighter, a third of the tanker's length, canopy
// bubble, swept wing, single fin, and the refuelling receptacle on its
// spine behind the canopy where the boom lands.
import { txt } from './painter-common.js';
export function drawFighter(ctx, x, y, s = 1, bank = -0.1, opts = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(bank); ctx.scale(s, s);
  const body = ctx.createLinearGradient(0, -20, 0, 22);
  body.addColorStop(0, '#b9c0c9'); body.addColorStop(0.4, '#868e99'); body.addColorStop(1, '#454c56');
  // far wing + far stabiliser
  ctx.beginPath(); ctx.moveTo(6, -8); ctx.lineTo(-52, -58); ctx.lineTo(-74, -54); ctx.lineTo(-34, -2); ctx.closePath();
  ctx.fillStyle = '#5d646e'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-84, -4); ctx.lineTo(-118, -30); ctx.lineTo(-126, -20); ctx.lineTo(-98, 2); ctx.closePath();
  ctx.fillStyle = '#6b727c'; ctx.fill();
  // fin
  ctx.beginPath(); ctx.moveTo(-62, -12); ctx.quadraticCurveTo(-84, -58, -96, -66);
  ctx.lineTo(-112, -62); ctx.quadraticCurveTo(-104, -30, -98, -8); ctx.closePath();
  ctx.fillStyle = '#79818c'; ctx.fill();
  ctx.strokeStyle = 'rgba(18,22,28,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#c8503c'; ctx.fillRect(-112, -62, 17, 8);
  if (opts.label) txt(ctx, opts.label, -96, -40, 10, '#f2e8d5', 'center', 900);
  // fuselage: pointed nose right, nozzle left
  ctx.beginPath();
  ctx.moveTo(118, 0);
  ctx.quadraticCurveTo(96, -13, 52, -16);
  ctx.quadraticCurveTo(-30, -20, -92, -12);
  ctx.quadraticCurveTo(-110, -8, -110, 0);
  ctx.quadraticCurveTo(-96, 12, -40, 16);
  ctx.quadraticCurveTo(50, 20, 96, 10);
  ctx.quadraticCurveTo(114, 6, 118, 0);
  ctx.closePath(); ctx.fillStyle = body; ctx.fill(); ctx.stroke();
  // spine highlight
  ctx.beginPath(); ctx.moveTo(80, -13); ctx.quadraticCurveTo(0, -19, -80, -11);
  ctx.quadraticCurveTo(0, -14, 80, -8); ctx.closePath();
  ctx.fillStyle = 'rgba(255,226,180,0.55)'; ctx.fill();
  // canopy bubble
  ctx.beginPath();
  ctx.moveTo(28, -14); ctx.quadraticCurveTo(44, -34, 66, -30);
  ctx.quadraticCurveTo(82, -26, 84, -13); ctx.quadraticCurveTo(56, -8, 28, -14); ctx.closePath();
  const glass = ctx.createLinearGradient(30, -34, 84, -10);
  glass.addColorStop(0, '#cdeefb'); glass.addColorStop(0.5, '#4a7d99'); glass.addColorStop(1, '#182a38');
  ctx.fillStyle = glass; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(52, -25, 12, 4.5, -0.25, 0, 7); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
  // receptacle door on the spine, boom target
  ctx.beginPath(); ctx.ellipse(8, -17, 11, 4.6, -0.06, 0, 7);
  ctx.fillStyle = opts.contact ? '#8fe388' : '#2c3e50'; ctx.fill();
  ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 1.8; ctx.stroke();
  // intake + near wing with root blend + missile rails
  ctx.beginPath(); ctx.moveTo(34, 8); ctx.lineTo(-6, 10); ctx.lineTo(-2, 20); ctx.lineTo(30, 17); ctx.closePath();
  ctx.fillStyle = '#333a43'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(22, 6); ctx.lineTo(-58, 62); ctx.lineTo(-88, 58); ctx.lineTo(-38, -2);
  ctx.quadraticCurveTo(-6, 12, 22, 6); ctx.closePath();
  const wing = ctx.createLinearGradient(0, 0, -60, 62);
  wing.addColorStop(0, '#98a0aa'); wing.addColorStop(1, '#4c535d');
  ctx.fillStyle = wing; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-4, 8, 34, 10, 0.12, 0, 7); ctx.fillStyle = 'rgba(150,157,168,0.8)'; ctx.fill();
  ctx.strokeStyle = '#39414b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-44, 44); ctx.lineTo(-16, 44); ctx.stroke();
  ctx.fillStyle = '#d8dde3'; ctx.fillRect(-18, 41, 26, 6);
  ctx.beginPath(); ctx.moveTo(8, 44); ctx.lineTo(18, 44); ctx.lineTo(8, 48); ctx.closePath(); ctx.fillStyle = '#c8503c'; ctx.fill();
  ctx.beginPath(); ctx.arc(-86, 58, 3.2, 0, 7); ctx.fillStyle = '#ff5a4d'; ctx.fill();
  // nozzle + afterburner glow when thirsty
  ctx.beginPath(); ctx.ellipse(-110, 0, 6, 9, 0, 0, 7); ctx.fillStyle = '#14171c'; ctx.fill();
  if (opts.burner) {
    const fl = ctx.createLinearGradient(-116, 0, -168, 0);
    fl.addColorStop(0, 'rgba(160,220,255,0.95)'); fl.addColorStop(0.4, 'rgba(255,170,80,0.8)'); fl.addColorStop(1, 'rgba(255,120,60,0)');
    ctx.beginPath(); ctx.moveTo(-114, -6); ctx.lineTo(-168, 0); ctx.lineTo(-114, 6); ctx.closePath();
    ctx.fillStyle = fl; ctx.fill();
  }
  if (opts.name) txt(ctx, opts.name, -6, 30, 11, '#eef1f4', 'center', 900);
  ctx.restore();
}
export function drawRing(ctx, x, y, r, label, sub, active = true) {
  ctx.save();
  ctx.shadowColor = active ? 'rgba(255,184,77,0.95)' : 'rgba(127,227,255,0.8)';
  ctx.shadowBlur = active ? 26 : 12;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
  ctx.strokeStyle = active ? '#ffb84d' : 'rgba(127,227,255,0.85)';
  ctx.lineWidth = active ? 9 : 5; ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.arc(x, y, r - (active ? 11 : 7), 0, 7);
  ctx.strokeStyle = active ? 'rgba(255,240,210,0.9)' : 'rgba(200,240,255,0.7)';
  ctx.lineWidth = 2.4; ctx.stroke();
  // gate ticks + chevrons pointing through
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4));
    ctx.lineTo(x + Math.cos(a) * (r + 13), y + Math.sin(a) * (r + 13));
    ctx.strokeStyle = active ? '#ffd98f' : 'rgba(160,225,250,0.8)'; ctx.lineWidth = 3.4; ctx.stroke();
  }
  if (active) {
    ctx.fillStyle = '#ffb84d';
    [[0, -1], [0, 1]].forEach(d => {
      ctx.beginPath();
      ctx.moveTo(x - 13, y + d[1] * (r - 30)); ctx.lineTo(x + 13, y + d[1] * (r - 30)); ctx.lineTo(x, y + d[1] * (r - 46));
      ctx.closePath(); ctx.fill();
    });
  }
  ctx.restore();
  return { x, y, r, label, sub };
}
