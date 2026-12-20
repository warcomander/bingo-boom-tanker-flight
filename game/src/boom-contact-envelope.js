// Boom contact is a held envelope, not a button: gusts shove the receiver,
// the pilot's trim (mouse) and bank (arrows) pull it back. Outside the
// envelope the boom breaks and the feed stops mid-kilogram.
export function holdBoomEnvelope(state, dt, gustKt) {
  const target = Math.sin(state.t * 1.7) * gustKt * 0.028 + state.bank * 0.8 - state.trim * 0.55;
  state.boomOffset += (target - state.boomOffset) * Math.min(1, dt * 2.2);
  const inside = Math.abs(state.boomOffset) < 1;
  state.boomContact = inside;
  state.boomStress = Math.min(1, Math.abs(state.boomOffset));
  if (!inside && state.feeding) {
    state.feeding = false;
    state.boomBreaks += 1;
    state.banner = 'BOOM BREAK - ENVELOPE LOST, FEED CUT';
  }
  return { inside, stress: state.boomStress, offset: state.boomOffset };
}
export function boomEnvelopeLabel(state) {
  if (!state.boomContact) return 'BOOM OFF - REJOIN THE ENVELOPE';
  return state.boomStress > 0.65 ? 'BOOM CONTACT - STRESS HIGH' : 'BOOM CONTACT - FEEDING';
}
