import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { buildTrail } from "./trail";
import {
  Atmosphere,
  TerrainMesh,
  SummitFlag,
  useTerrain,
  prefersReducedMotion,
  canvasProps,
} from "./sceneParts";
import { mintgreen, cream, dimGray } from "../../config/theme";

// A small stack of stones with a beam of light, marking one project.
function Cairn({ position, active }) {
  const beam = useRef();
  const ring = useRef();

  useFrame(({ clock }, delta) => {
    const k = 1 - Math.exp(-delta * 6);
    const pulse = active ? 1 + Math.sin(clock.elapsedTime * 3) * 0.12 : 0.8;
    const r = ring.current.scale.x;
    ring.current.scale.setScalar(r + (pulse - r) * k);
    const m = beam.current.material;
    m.opacity += ((active ? 0.35 : 0.1) - m.opacity) * k;
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]}>
        <dodecahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial color={dimGray} flatShading />
      </mesh>
      <mesh position={[0.1, 1.0, 0]} rotation={[0.4, 0.6, 0]}>
        <dodecahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#8a8f8c" flatShading />
      </mesh>
      <mesh position={[-0.05, 1.5, 0.05]} rotation={[0.9, 0.2, 0.3]}>
        <dodecahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial color={cream} flatShading />
      </mesh>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <ringGeometry args={[1.3, 1.6, 32]} />
        <meshBasicMaterial color={mintgreen} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={beam} position={[0, 5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 10, 8, 1, true]} />
        <meshBasicMaterial color={mintgreen} transparent opacity={0.12} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

// Follows the trail from a little behind and above the current waypoint,
// looking along the path so nearby ridges don't hide the cairn.
function TrailCamera({ trail, heightAt, progressRef, altitudeRef, reducedMotion }) {
  const v = useMemo(
    () => ({
      focus: new THREE.Vector3(),
      behind: new THREE.Vector3(),
      ahead: new THREE.Vector3(),
      goal: new THREE.Vector3(),
      look: new THREE.Vector3(),
      lookGoal: new THREE.Vector3(),
      mid: new THREE.Vector3(),
    }),
    []
  );
  const lastAltitude = useRef(null);
  const first = trail.stops[0];
  const last = trail.stops[trail.stops.length - 1];

  useFrame((state, delta) => {
    const { focus, behind, ahead, goal, look, lookGoal, mid } = v;
    const t = first + progressRef.current * (last - first);
    trail.pointAt(t, focus);
    trail.pointAt(Math.max(t - 0.08, 0), behind);
    trail.pointAt(t + 0.1, ahead);

    // Back along the trail, pulled toward the viewer so the slope is visible.
    const px = reducedMotion ? 0 : state.pointer.x;
    goal.set(behind.x + px * 3, behind.y + 8, behind.z + 10);

    // Keep the camera, and its line of sight, above the ground.
    mid.lerpVectors(goal, focus, 0.5);
    const clearance = Math.max(
      heightAt(goal.x, goal.z) + 4,
      heightAt(mid.x, mid.z) + 5
    );
    goal.y = Math.max(goal.y, clearance);

    const ease = reducedMotion ? 1 : 1 - Math.exp(-delta * 3);
    state.camera.position.lerp(goal, ease);
    lookGoal.copy(focus).lerp(ahead, 0.25);
    lookGoal.y += 2;
    look.lerp(lookGoal, ease);
    state.camera.lookAt(look);
    // Nudge the framing away from the project card: it sits on the left on
    // desktop (so shift the subject right) and at the bottom on phones
    // (so shift it up).
    if (state.size.width >= 768) state.camera.rotateY(0.14);
    else state.camera.rotateX(-0.16);

    // Fictional altitude readout, written straight to the DOM.
    const meters = Math.round(1200 + focus.y * 55);
    if (altitudeRef.current && meters !== lastAltitude.current) {
      lastAltitude.current = meters;
      altitudeRef.current.textContent = `${meters.toLocaleString()} m`;
    }
  });
  return null;
}

function Trail({ count, activeIndex, progressRef, altitudeRef, reducedMotion }) {
  const { geometry, summit, heightAt } = useTerrain();
  const trail = useMemo(
    () => buildTrail({ heightAt, summit, stopCount: count + 1 }),
    [heightAt, summit, count]
  );
  const cairns = useMemo(
    () => trail.stops.slice(0, count).map((t) => trail.pointAt(t)),
    [trail, count]
  );

  return (
    <>
      <TerrainMesh geometry={geometry} />
      <Line
        points={trail.points}
        color={mintgreen}
        lineWidth={2}
        dashed
        dashSize={1.2}
        gapSize={0.8}
        transparent
        opacity={0.85}
      />
      {cairns.map((p, i) => (
        <Cairn key={i} position={p} active={i === activeIndex} />
      ))}
      <SummitFlag position={summit} />
      <TrailCamera
        trail={trail}
        heightAt={heightAt}
        progressRef={progressRef}
        altitudeRef={altitudeRef}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

export default function TrailScene({ active, ...props }) {
  const reducedMotion = useMemo(prefersReducedMotion, []);
  return (
    <Canvas
      {...canvasProps()}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 20, 80], fov: 50, near: 0.1, far: 400 }}
    >
      <Atmosphere reducedMotion={reducedMotion} fogFar={140} showMoon={false} />
      <Trail {...props} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
