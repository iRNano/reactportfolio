import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  Atmosphere,
  TerrainMesh,
  SummitFlag,
  useTerrain,
  prefersReducedMotion,
  canvasProps,
} from "./sceneParts";

// Climbs and moves toward the range as the page scrolls; drifts with the pointer.
function CameraRig({ scrollRef, reducedMotion }) {
  const target = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const p = scrollRef.current;
    const t = state.clock.elapsedTime;
    const drift = reducedMotion ? 0 : Math.sin(t * 0.08) * 2;
    const px = reducedMotion ? 0 : state.pointer.x;
    const py = reducedMotion ? 0 : state.pointer.y;

    target.set(drift + px * 3, 9 + p * 16 + py * 1.5, 62 - p * 30);
    look.set(px * 2, 9 + p * 4, -40);

    const ease = reducedMotion ? 1 : 1 - Math.exp(-delta * 2.5);
    state.camera.position.lerp(target, ease);
    state.camera.lookAt(look);
  });
  return null;
}

function Range() {
  const { geometry, summit } = useTerrain();
  return (
    <>
      <TerrainMesh geometry={geometry} />
      <SummitFlag position={summit} />
    </>
  );
}

export default function MountainScene({ active = true }) {
  const scrollRef = useRef(0);
  const reducedMotion = useMemo(prefersReducedMotion, []);

  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = Math.min(window.scrollY / window.innerHeight, 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Canvas
      {...canvasProps()}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 9, 62], fov: 50, near: 0.1, far: 400 }}
    >
      <Atmosphere reducedMotion={reducedMotion} />
      <Range />
      <CameraRig scrollRef={scrollRef} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
