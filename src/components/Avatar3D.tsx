import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { avatar } from "../data";

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Man() {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Mesh>(null);
  const forearm = useRef<THREE.Group>(null);

  useFrame(({ pointer, clock }) => {
    if (reduced || !root.current || !head.current || !torso.current || !forearm.current) return;
    const t = clock.elapsedTime;
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, pointer.x * 0.45, 0.06);
    head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, pointer.x * 0.5, 0.08);
    head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, -pointer.y * 0.25, 0.08);
    torso.current.scale.y = 1 + Math.sin(t * 1.6) * 0.012;
    forearm.current.rotation.z = 0.35 + Math.sin(t * 5) * 0.35;   // waving hand
  });

  const skin = <meshStandardMaterial color={avatar.skin} roughness={0.7} />;
  const shirt = <meshStandardMaterial color={avatar.shirt} roughness={0.6} />;
  const dark = <meshStandardMaterial color="#111827" roughness={0.4} />;

  return (
    <group ref={root} position={[-0.5, -0.9, 0]}>
      {/* torso and neck */}
      <mesh ref={torso} position={[0, 0, 0]} scale={[1.12, 1, 0.85]}>
        <capsuleGeometry args={[0.52, 0.9, 10, 24]} />{shirt}
      </mesh>
      <mesh position={[0, 0.95, 0]}><cylinderGeometry args={[0.14, 0.16, 0.25, 16]} />{skin}</mesh>

      {/* head */}
      <group ref={head} position={[0, 1.35, 0]}>
        <mesh><sphereGeometry args={[0.42, 32, 32]} />{skin}</mesh>
        <mesh position={[0, 0.05, -0.04]} rotation={[-0.3, 0, 0]}>
          <sphereGeometry args={[0.455, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={avatar.hair} roughness={0.9} />
        </mesh>
        {[-0.42, 0.42].map(x => <mesh key={x} position={[x, -0.02, 0]}><sphereGeometry args={[0.07, 12, 12]} />{skin}</mesh>)}
        {[-0.15, 0.15].map(x => (
          <group key={x} position={[x, 0.05, 0]}>
            <mesh position={[0, 0, 0.385]}><sphereGeometry args={[0.045, 12, 12]} />{dark}</mesh>
            <mesh position={[0, 0, 0.405]}><torusGeometry args={[0.105, 0.014, 8, 32]} />{dark}</mesh>
          </group>
        ))}
        <mesh position={[0, 0.05, 0.41]}><boxGeometry args={[0.1, 0.014, 0.014]} />{dark}</mesh>
        <mesh position={[0, -0.1, 0.4]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.12, 0.018, 8, 24, Math.PI]} />{dark}
        </mesh>
      </group>

      {/* left arm hangs, right arm waves */}
      {[-0.64, 0.64].map(x => <mesh key={x} position={[x, 0.55, 0]}><sphereGeometry args={[0.15, 16, 16]} />{shirt}</mesh>)}
      <group position={[-0.64, 0.55, 0]} rotation={[0, 0, -0.18]}>
        <mesh position={[0, -0.42, 0]}><capsuleGeometry args={[0.13, 0.6, 6, 12]} />{shirt}</mesh>
        <mesh position={[0, -0.95, 0]}><sphereGeometry args={[0.12, 16, 16]} />{skin}</mesh>
      </group>
      <group position={[0.64, 0.55, 0]} rotation={[0, 0, 2.3]}>
        <mesh position={[0, -0.3, 0]}><capsuleGeometry args={[0.13, 0.35, 6, 12]} />{shirt}</mesh>
        <group ref={forearm} position={[0, -0.6, 0]}>
          <mesh><sphereGeometry args={[0.135, 16, 16]} />{shirt}</mesh>
          <mesh position={[0, -0.27, 0]}><capsuleGeometry args={[0.11, 0.3, 6, 12]} />{shirt}</mesh>
          <mesh position={[0, -0.62, 0]}><sphereGeometry args={[0.13, 16, 16]} />{skin}</mesh>
        </group>
      </group>
    </group>
  );
}

function Bars() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const heights = [0.5, 0.9, 0.65, 1.25, 0.85];
  useFrame(({ clock }) => {
    if (reduced) return;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const h = heights[i] * (1 + 0.16 * Math.sin(clock.elapsedTime * 1.4 + i));
      m.scale.y = h;
      m.position.y = h / 2;
    });
  });
  return (
    <group position={[0.75, -0.7, 0.2]} rotation={[0, -0.3, 0]} scale={0.78}>
      <mesh position={[0.55, -0.05, 0]}><boxGeometry args={[1.7, 0.06, 0.5]} /><meshStandardMaterial color="#1e293b" /></mesh>
      {heights.map((h, i) => (
        <mesh key={i} ref={el => { refs.current[i] = el; }} position={[i * 0.3 + 0.0, h / 2, 0]} scale={[1, h, 1]}>
          <boxGeometry args={[0.2, 1, 0.2]} />
          <meshStandardMaterial color={i % 2 ? "#38bdf8" : avatar.accent} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function Orbs() {
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => { if (!reduced && ring.current) ring.current.rotation.z += dt * 0.25; });
  return (
    <mesh ref={ring} position={[0, 0.2, -1.2]}>
      <torusGeometry args={[1.55, 0.02, 12, 96]} />
      <meshBasicMaterial color={avatar.accent} transparent opacity={0.55} />
    </mesh>
  );
}

export default function Avatar3D() {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0.3, 5.4], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-3, 1, 3]} intensity={0.9} color={avatar.accent} />
      <mesh position={[-0.2, 0.3, -1.6]}>
        <circleGeometry args={[1.55, 64]} />
        <meshBasicMaterial color={avatar.accent} transparent opacity={0.16} />
      </mesh>
      <Orbs />
      <Man />
      <Bars />
    </Canvas>
  );
}
