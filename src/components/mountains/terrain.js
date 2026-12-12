import * as THREE from "three";
import { createNoise2D, ridgedFbm } from "./noise";
import { pine, mossGreen, dimGray, cream } from "../../config/theme";

// Height bands, low to high. Colors come from the existing portfolio palette.
const valley = new THREE.Color(pine).multiplyScalar(0.7);
const forest = new THREE.Color(pine);
const meadow = new THREE.Color(mossGreen).multiplyScalar(0.8);
const rock = new THREE.Color(dimGray);
const snow = new THREE.Color(cream);

/**
 * Builds a faceted (low-poly) mountain range on the XZ plane.
 * The near edge (positive z, toward the camera) stays low so the range
 * rises behind the hero text. Returns heightAt(x, z) so other objects
 * (the trail, waypoints) can sit on the surface.
 */
export function buildTerrain({
  width = 220,
  depth = 160,
  segments = 160,
  seed = 7,
} = {}) {
  const noise = createNoise2D(seed);
  const { smoothstep } = THREE.MathUtils;

  const heightAt = (x, z) => {
    // 0 near the camera, 1 toward the back of the range.
    const rise = smoothstep(-z, -depth * 0.3, depth * 0.3);
    const ridges = ridgedFbm(noise, x * 0.03, z * 0.03);
    const swell = noise(x * 0.01 + 100, z * 0.01) * 0.5 + 0.5;
    return (ridges * 34 + swell * 10) * (0.12 + 0.88 * rise) - 3;
  };

  // Extra ground toward the camera so the bottom of the view never runs
  // past the edge of the mesh. The mountain shape itself is unchanged.
  const apron = 40;
  const span = depth + apron;
  const plane = new THREE.PlaneGeometry(
    width,
    span,
    segments,
    Math.round(segments * (span / width))
  );
  plane.rotateX(-Math.PI / 2);
  plane.translate(0, 0, apron / 2);

  const pos = plane.attributes.position;
  let minH = Infinity;
  let maxH = -Infinity;
  const summit = new THREE.Vector3(0, -Infinity, 0);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = heightAt(x, z);
    pos.setY(i, h);
    minH = Math.min(minH, h);
    maxH = Math.max(maxH, h);
    // Plant the flag on the highest peak that is in front of the camera.
    if (Math.abs(x) < width * 0.18 && h > summit.y) summit.set(x, h, z);
  }

  // Non-indexed geometry gives each triangle its own vertices, so it can
  // take one flat color.
  const geometry = plane.toNonIndexed();
  plane.dispose();

  const p = geometry.attributes.position;
  const colors = new Float32Array(p.count * 3);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const color = new THREE.Color();
  let s = seed;
  const jitter = () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5) * 0.08;

  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i + 1);
    c.fromBufferAttribute(p, i + 2);
    normal.subVectors(c, b).cross(a.clone().sub(b)).normalize();

    const k = ((a.y + b.y + c.y) / 3 - minH) / (maxH - minH);
    const flat = Math.abs(normal.y); // 1 = flat, 0 = cliff

    if (k > 0.62 && flat > 0.55) color.copy(snow);
    else if (k > 0.78) color.copy(snow).lerp(rock, 0.35);
    else if (k > 0.42 || flat < 0.5) color.copy(rock);
    else if (k > 0.24) color.copy(meadow);
    else if (k > 0.1) color.copy(forest);
    else color.copy(valley);

    color.offsetHSL(0, 0, jitter());
    for (let v = 0; v < 3; v++) color.toArray(colors, (i + v) * 3);
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();

  return { geometry, summit, heightAt };
}
