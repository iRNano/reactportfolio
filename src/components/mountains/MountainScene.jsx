import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { buildTerrain } from "./terrain";
import { darkblue, mintgreen, flamingo, cream, dimGray } from "../../config/theme";

function Terrain({ segments }) {
  const { geometry, summit } = useMemo(
    () => buildTerrain({ segments }),
    [segments]
  );
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <>
      <mesh geometry={geometry}>
        <meshStandardMaterial vertexColors flatShading roughness={1} metalness={0} />
      </mesh>
      <SummitFlag position={summit} />
    </>
  );
}

// A small mint flag on the highest peak: the "you are here" of the portfolio.
function SummitFlag({ position }) {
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

export default function MountainScene({ active = true }) {
  const scrollRef = useRef(0);
  const reducedMotion = useMemo(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
    []
  );
  const segments = useMemo(() => (window.innerWidth < 768 ? 90 : 170), []);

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
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 9, 62], fov: 50, near: 0.1, far: 400 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      fallback={null}
      // The backdrop ignores pointer events so links stay clickable; listen
      // on the page root instead so the camera can follow the mouse.
      eventSource={document.getElementById("root")}
      eventPrefix="client"
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={[darkblue]} />
      <fog attach="fog" args={[darkblue, 45, 170]} />

      <hemisphereLight args={["#9fb4c7", "#2b3532", 0.7]} />
      {/* Warm alpenglow from behind the range */}
      <directionalLight position={[-60, 40, -50]} intensity={2.2} color={flamingo} />
      {/* Cool fill from the viewer's side */}
      <directionalLight position={[40, 30, 60]} intensity={0.7} color="#c9d6e3" />

      <Stars radius={200} depth={40} count={1800} factor={4} saturation={0} fade speed={reducedMotion ? 0 : 0.4} />
      <mesh position={[95, 72, -170]}>
        <sphereGeometry args={[5, 32, 32]} />
        <meshBasicMaterial color={cream} fog={false} toneMapped={false} />
      </mesh>

      <Terrain segments={segments} />
      <CameraRig scrollRef={scrollRef} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
