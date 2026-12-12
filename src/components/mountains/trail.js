import * as THREE from "three";

const LIFT = 0.6; // keeps the trail just above the faceted ground

/**
 * A switchback trail from the valley floor up to the summit.
 * `stops` are positions along the trail (0..1): one per project, and the
 * last one is the summit.
 */
export function buildTrail({ heightAt, summit, stopCount }) {
  const start = new THREE.Vector3(-18, 0, 58);
  const bends = 6;
  const control = [];
  for (let k = 0; k <= bends; k++) {
    const f = k / bends;
    const p = start.clone().lerp(summit, f);
    // Zig-zag left and right, tighter near the top.
    if (k > 0 && k < bends) p.x += (k % 2 ? 1 : -1) * 24 * (1 - f * 0.7);
    control.push(p);
  }

  // Sample the flat path, then drop each sample onto the ground.
  const flat = new THREE.CatmullRomCurve3(control, false, "centripetal");
  const samples = flat.getSpacedPoints(400).map((p) => {
    p.y = heightAt(p.x, p.z) + LIFT;
    return p;
  });
  samples[samples.length - 1].copy(summit);

  const curve = new THREE.CatmullRomCurve3(samples, false, "centripetal");

  const stops = Array.from(
    { length: stopCount },
    (_, j) => 0.1 + (0.9 * j) / (stopCount - 1)
  );

  return {
    points: samples,
    stops,
    pointAt: (t, target = new THREE.Vector3()) =>
      curve.getPointAt(THREE.MathUtils.clamp(t, 0, 1), target),
  };
}
