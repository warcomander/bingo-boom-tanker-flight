// Shared painter kit: seeded randomness (deterministic frames), panels,
// pills and text so every screen speaks one material language - storm
// sky, brass, oil-dark ink, amber ring light.
export function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function panel(ctx, x, y, w, h, fill = 'rgba(10,14,20,0.88)') {
  rr(ctx, x, y, w, h, 8); ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = 'rgba(232,164,76,0.75)'; ctx.lineWidth = 1.4; ctx.stroke();
}
export function txt(ctx, s, x, y, size = 12, color = '#f2e8d5', align = 'left', weight = 700) {
  ctx.font = weight + ' ' + size + 'px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillStyle = color; ctx.fillText(s, x, y);
}
export function pill(ctx, s, x, y, bg, fg = '#14100a', size = 12) {
  ctx.font = '800 ' + size + 'px "Segoe UI", Arial, sans-serif';
  const w = ctx.measureText(s).width + 18;
  rr(ctx, x - w / 2, y - 11, w, 22, 11); ctx.fillStyle = bg; ctx.fill();
  txt(ctx, s, x, y + 0.5, size, fg, 'center', 800);
  return w;
}
export const INK = '#f2e8d5', AMBER = '#ffb84d', CYAN = '#7fe3ff', RED = '#ff5a4d', GREEN = '#8fe388';
