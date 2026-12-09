// A stylised "chirp": an oscillation that speeds up and grows towards a peak,
// then rings down, loosely like a compact-binary merger signal. Purely
// decorative and drawn from a formula. It is NOT data from the research.
// Used by src/components/Waveform.astro and scripts/make-og.mjs.
export function chirpPath({
  W = 640, // drawing width
  H = 56, // drawing height
  N = 520, // samples along the line
  tMerge = 0.86, // where the peak sits, as a fraction of the width
  eps = 0.012, // keeps the peak finite
  K = 95, // overall phase scale (sets how many cycles are visible)
  ring = 0.022, // ringdown decay length
  pad = 3, // space kept above and below the peak
} = {}) {
  const mid = H / 2;
  const amp = mid - pad;
  const aMax = Math.pow(eps, -0.25);
  const phase = (t) => -K * Math.pow(tMerge - t + eps, 0.625);
  const omegaMerge = K * 0.625 * Math.pow(eps, -0.375);

  let d = '';
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const a = t <= tMerge ? Math.pow(tMerge - t + eps, -0.25) : aMax * Math.exp(-(t - tMerge) / ring);
    const ph = t <= tMerge ? phase(t) : phase(tMerge) + omegaMerge * (t - tMerge);
    const x = (t * W).toFixed(1);
    const y = (mid - (a / aMax) * amp * Math.cos(ph)).toFixed(1);
    d += `${i ? 'L' : 'M'}${x} ${y}`;
  }
  return { d, W, H, tMerge };
}
