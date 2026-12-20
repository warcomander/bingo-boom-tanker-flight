// Keyboard + mouse: WASD/arrows pitch and roll, Shift/Ctrl throttle,
// mouse trims the boom envelope, 1/2/3 makes YOUR CALL, Space feeds,
// C toggles the cockpit, H the hangar, Enter advances the debrief.
export function attachInput(canvas, state, hooks) {
  const input = { left: false, right: false, up: false, down: false,
    throttleUp: false, throttleDown: false, feed: false, call: 0 };
  const set = (code, down) => {
    if (code === 'ArrowLeft' || code === 'KeyA') input.left = down;
    if (code === 'ArrowRight' || code === 'KeyD') input.right = down;
    if (code === 'ArrowUp' || code === 'KeyW') input.up = down;
    if (code === 'ArrowDown' || code === 'KeyS') input.down = down;
    if (code === 'ShiftLeft' || code === 'ShiftRight') input.throttleUp = down;
    if (code === 'ControlLeft' || code === 'ControlRight') input.throttleDown = down;
    if (code === 'Space') input.feed = down;
  };
  addEventListener('keydown', e => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) e.preventDefault();
    set(e.code, true);
    if (e.code === 'Digit1') input.call = 1;
    if (e.code === 'Digit2') input.call = 2;
    if (e.code === 'Digit3') input.call = 3;
    if (e.code === 'KeyC') hooks.toggleCockpit();
    if (e.code === 'KeyH') hooks.toggleHangar();
    if (e.code === 'Enter') hooks.advance();
  });
  addEventListener('keyup', e => set(e.code, false));
  canvas.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    state.trim = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
  });
  canvas.addEventListener('click', e => {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 1280;
    const y = (e.clientY - r.top) / r.height * 480;
    if (x > 1002 && x < 1252 && y > 111 && y < 192) input.call = Math.floor((y - 111) / 27) + 1;
  });
  return input;
}
