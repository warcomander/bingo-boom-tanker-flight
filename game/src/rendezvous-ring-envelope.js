// One rendezvous ring per receiver: 9 sorties x 3 receivers = 27 rings.
// The ring drifts with the gust forecast; miss it and the receiver's
// flameout clock keeps running while you come around again.
export function holdRingEnvelope(state, dt, gustKt) {
  state.ringDrift = Math.sin(state.t * 0.9 + state.sortie) * gustKt * 1.6;
  const err = Math.abs(state.bank * 90 + state.pitch * 60 - state.ringDrift);
  state.ringCentred = err < 26;
  if (state.phase === 'ring') {
    state.ringDistNm = Math.max(0, state.ringDistNm - state.spdKt * dt / 3600 * 8);
    if (state.ringDistNm <= 0) {
      if (state.ringCentred) {
        state.phase = 'boom';
        state.banner = 'RING CLEAN - BOOM CONTACT, SPACE TO FEED';
        state.ringsClean += 1;
      } else {
        state.ringDistNm = 1.2;
        state.ringsMissed += 1;
        state.banner = 'RING MISSED - RECEIVER CLOCK STILL RUNNING';
      }
    }
  }
  return { centred: state.ringCentred, drift: state.ringDrift, distNm: state.ringDistNm };
}
