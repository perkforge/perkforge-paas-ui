// Offline planning fixture. No live identities, secrets or execution mechanisms.
export const versions = [
  ["RHEL", "10.2", "10.2 maintenance", "Retain support"],
  ["RKE2", "1.36.5", "1.36.6 candidate", "Stay on 1.36"],
  ["Rancher", "2.15.2", "2.15.4 candidate", "Separate gate"],
  ["Flux", "2.9 generation", "4.2 parent pins", "Align before 4.2"],
  ["Big Bang", "3.35.1", "4.2.0", "4.0 → 4.1.1 → 4.2"],
  ["Gateway API", "Distribution CRDs", "1.7.0-bb.0", "Big Bang ownership"],
  ["Istio", "Not in baseline", "1.32.0 family", "Big Bang managed"],
];
export const gates = ["Fresh recoverable backup", "Durable retention", "Independent restore evidence", "Supported compatibility", "Human release approval"];
export const stages = [
  ["R0", "Offline render", "Resolve exact parent and dependency pins, render selected values, classify changes."],
  ["R1", "Baseline", "Confirm isolated rehearsal identity, synthetic data and baseline health."],
  ["R2", "Host patches", "Review optional RHEL/RKE2/Rancher maintenance as separately approved work."],
  ["R3", "Big Bang 4.0", "Rehearse supported CRD ownership and ambient transition from 3.35.1."],
  ["R4", "Big Bang 4.1.1", "Verify per-hop app migrations and recovery evidence."],
  ["R5", "Flux alignment", "Review exact controller and artifact pins before 4.2."],
  ["R6", "Big Bang 4.2", "Verify parent, dependencies, readiness and recovery."],
  ["R7", "Gateway cutover", "Review synthetic route, identity and isolation evidence."],
];
export const actions = [
  ["propose", "Simulate branch + MR", "Plan author"],
  ["evidence", "Simulate evidence attached", "Independent verifier"],
  ["approve", "Simulate human approval", "Reviewer (not author)"],
  ["trigger", "Simulate stage workflow", "Explicit release gate"],
  ["verify", "Simulate result accepted", "Independent verifier"],
];
export const initial = () => ({ stage: 0, step: 0, history: [] });
export function transition(state, action) {
  if (!Number.isInteger(state.stage) || state.stage < 0 || state.stage > stages.length ||
      !Number.isInteger(state.step) || state.step < 0 || state.step >= actions.length ||
      state.stage === stages.length || actions[state.step]?.[0] !== action) return state;
  const entry = `SIMULATED · ${stages[state.stage][0]} · ${actions[state.step][1]}`;
  const next = state.step + 1;
  return { stage: next === actions.length ? state.stage + 1 : state.stage,
    step: next === actions.length ? 0 : next, history: [...state.history, entry] };
}
