// Tanker flight model: a heavy, honest aeroplane. Throttle discipline
// matters because a light tanker (after big giveaways) floats on final,
// and a heavy one sinks through the PAPI glidepath.
export function stepFlight(state, input, dt) {
  const targetBank = (input.right ? 0.5 : 0) + (input.left ? -0.5 : 0);
  state.bank += (targetBank - state.bank) * Math.min(1, dt * 3.2);
  const targetPitch = (input.up ? 0.4 : 0) + (input.down ? -0.4 : 0);
  state.pitch += (targetPitch - state.pitch) * Math.min(1, dt * 2.6);
  if (input.throttleUp) state.throttle = Math.min(1, state.throttle + dt * 0.45);
  if (input.throttleDown) state.throttle = Math.max(0.12, state.throttle - dt * 0.45);
  const weightFactor = 0.82 + (state.ledger.fuelKg / 11400) * 0.36;
  const targetSpd = (118 + state.throttle * 190) / weightFactor;
  state.spdKt += (targetSpd - state.spdKt) * Math.min(1, dt * 0.8);
  state.vsiFpm = state.pitch * 2600 - (state.spdKt < 132 ? 700 : 0);
  state.altFt = Math.max(0, state.altFt + state.vsiFpm * dt / 60);
  state.hdg = (state.hdg + state.bank * 26 * dt + 360) % 360;
  state.x += Math.sin(state.hdg * Math.PI / 180) * state.spdKt * dt / 3600;
  state.y += Math.cos(state.hdg * Math.PI / 180) * state.spdKt * dt / 3600;
  if (state.phase === 'final') {
    state.distNm = Math.max(0, state.distNm - state.spdKt * dt / 3600 * 6);
    if (state.distNm <= 0.02) state.phase = 'touchdown';
  }
  return state;
}
export function gustAt(t, sortie) {
  return 12 + Math.round(9 * (0.5 + 0.5 * Math.sin(t * 0.35 + sortie * 1.7)));
}
export function gustForecast(sortie) {
  return 'GUST ' + (18 + sortie * 2) + 'KT IN 0:' + String(20 + sortie * 3).padStart(2, '0') + ' - ENVELOPE SHOVE';
}
