import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { buildTerrain } from "./terrain";
import { darkblue, mintgreen, flamingo, cream, dimGray } from "../../config/theme";

export const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export const isSmallScreen = () => window.innerWidth < 768;

// Builds the terrain once per scene and frees its GPU memory on unmount.
export function useTerrain() {
  const segments = useMemo(() => (isSmallScreen() ? 90 : 170), []);
  const terrain = useMemo(() => buildTerrain({ segments }), [segments]);
  useEffect(() => () => terrain.geometry.dispose(), [terrain]);
  return terrain;
}

// Dusk sky, fog, lights, stars and moon shared by every mountain scene.
export function Atmosphere({ reducedMotion, fogFar = 170, showMoon = true }) {
  return (
    <>
      <color attach="background" args={[darkblue]} />
      <fog attach="fog" args={[darkblue, 45, fogFar]} />

      <hemisphereLight args={["#9fb4c7", "#2b3532", 0.7]} />
      {/* Warm alpenglow from behind the range */}
      <directionalLight position={[-60, 40, -50]} intensity={2.2} color={flamingo} />
      {/* Cool fill from the viewer's side */}
      <directionalLight position={[40, 30, 60]} intensity={0.7} color="#c9d6e3" />

      <Stars radius={200} depth={40} count={1800} factor={4} saturation={0} fade speed={reducedMotion ? 0 : 0.4} />
      {showMoon && (
        <mesh position={[95, 72, -170]}>
          <sphereGeometry args={[5, 32, 32]} />
          <meshBasicMaterial color={cream} fog={false} toneMapped={false} />
        </mesh>
      )}
    </>
  );
}

export function TerrainMesh({ geometry }) {
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial vertexColors flatShading roughness={1} metalness={0} />
    </mesh>
  );
}

// A small mint flag on the highest peak: the "you are here" of the portfolio.
export function SummitFlag({ position }) {
  const flag = useRef();
  const flagShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(1.6, -0.45);
    shape.lineTo(0, -0.9);
    shape.closePath();
    return shape;
  }, []);

  useFrame(({ clock }) => {
    if (flag.current) flag.current.rotation.y = Math.sin(clock.elapsedTime * 2.2) * 0.35;
  });

  return (
    <group position={position}>
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 2.8, 6]} />
        <meshStandardMaterial color={dimGray} />
      </mesh>
      <mesh ref={flag} position={[0, 2.75, 0]}>
        <shapeGeometry args={[flagShape]} />
        <meshBasicMaterial color={mintgreen} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

// Shared <Canvas> settings. The backdrop ignores pointer events so links stay
// clickable; events are read from the page root instead.
export const canvasProps = () => ({
  dpr: [1, 1.75],
  gl: { antialias: true, powerPreference: "high-performance" },
  fallback: null,
  eventSource: document.getElementById("root"),
  eventPrefix: "client",
  style: { position: "absolute", inset: 0 },
});
