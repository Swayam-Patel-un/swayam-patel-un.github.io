// Synthetic signals for the illustrative "why alignment matters" diagram.
// A late-inspiral chirp that peaks at the merger and then rings down, drawn
// from a formula. It is NOT research data and is labelled as illustrative.

/**
 * Signal value at time t (0..1 across the panel).
 * tm: merger time, phi0: phase at merger, amp: overall amplitude,
 * fpost: frequency scale after the merger.
 */
function signal(t, { tm, phi0 = 0, amp = 1, fpost = 1 }) {
  const eps = 0.02; // keeps the peak finite
  const K = 38; // phase scale before the merger
  const decay = 0.2; // post-merger decay length
  const aMax = Math.pow(eps, -0.25);
  const omegaMerge = K * 0.625 * Math.pow(eps, -0.375) * 0.72;
  if (t <= tm) {
    const a = Math.pow(tm - t + eps, -0.25) / aMax;
    // Phase measured from the merger, so the phase AT the merger is phi0.
    const ph = -K * (Math.pow(tm - t + eps, 0.625) - Math.pow(eps, 0.625)) + phi0;
    return amp * a * Math.cos(ph);
  }
  const a = Math.exp(-(t - tm) / decay);
  const ph = phi0 + omegaMerge * fpost * (t - tm);
  return amp * a * Math.cos(ph);
}

/** SVG path for one signal inside a box (x, y = top-left; w, h = size). */
export function signalPath(box, params, N = 420) {
  const { x, y, w, h } = box;
  const mid = y + h / 2;
  const half = h / 2 - 2;
  let d = '';
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const px = (x + t * w).toFixed(1);
    const py = (mid - signal(t, params) * half).toFixed(1);
    d += `${i ? 'L' : 'M'}${px} ${py}`;
  }
  return d;
}
