import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scene } from "../data";

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lerp = THREE.MathUtils.lerp;
const BASE = [0.6, 1.0, 0.8, 1.5, 1.2, 1.9, 1.55];
const NODES = 14;

/** A 3D bar chart that breathes, with a glowing marker on top of each bar. */
function Chart() {
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  const dots = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    if (reduced) return;
    BASE.forEach((h0, i) => {
      const h = h0 * (1 + 0.14 * Math.sin(clock.elapsedTime * 1.3 + i * 0.8));
      const bar = bars.current[i], dot = dots.current[i];
      if (bar) { bar.scale.y = h; bar.position.y = h / 2 - 0.95; }
      if (dot) dot.position.y = h - 0.95 + 0.22 + Math.sin(clock.elapsedTime * 2 + i) * 0.04;
    });
  });
  const color = (i: number) => new THREE.Color(scene.accent).lerp(new THREE.Color("#6366f1"), i / (BASE.length - 1));
  return (
    <group>
      <mesh position={[0, -1.02, 0]}><boxGeometry args={[3.5, 0.08, 1.3]} /><meshStandardMaterial color="#334155" metalness={0.3} roughness={0.5} /></mesh>
      {BASE.map((h, i) => (
        <group key={i} position={[(i - 3) * 0.46, 0, 0]}>
          <mesh ref={el => { bars.current[i] = el; }} position={[0, h / 2 - 0.95, 0]} scale={[1, h, 1]}>
            <boxGeometry args={[0.3, 1, 0.3]} />
            <meshStandardMaterial color={color(i)} roughness={0.3} metalness={0.25} />
          </mesh>
          <mesh ref={el => { dots.current[i] = el; }} position={[0, h - 0.73, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} /><meshBasicMaterial color="#6366f1" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** A floating network of nodes and links around the chart (the "AI" half of the scene). */
function Network() {
  const group = useRef<THREE.Group>(null);
  const { points, lines } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < NODES; i++) {                      // evenly spread on a flattened sphere
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODES), theta = Math.PI * (1 + Math.sqrt(5)) * i;
      pts.push(new THREE.Vector3(Math.cos(theta) * Math.sin(phi) * 1.85, Math.cos(phi) * 1.15, Math.sin(theta) * Math.sin(phi) * 1.0));
    }
    const seg: THREE.Vector3[] = [];
    pts.forEach((a, i) => pts.slice(i + 1).forEach(b => { if (a.distanceTo(b) < 1.45) seg.push(a, b); }));
    const geo = new THREE.BufferGeometry().setFromPoints(seg);
    const mat = new THREE.LineBasicMaterial({ color: scene.accent, transparent: true, opacity: 0.4 });
    return { points: pts, lines: new THREE.LineSegments(geo, mat) };
  }, []);
  useFrame((_, dt) => { if (!reduced && group.current) group.current.rotation.y += dt * 0.25; });
  return (
    <group ref={group} position={[0, 0.15, 0]}>
      <primitive object={lines} />
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i % 3 === 0 ? 0.09 : 0.06, 16, 16]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#6366f1" : scene.accent} />
        </mesh>
      ))}
    </group>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ pointer, clock }) => {
    if (reduced || !g.current) return;
    g.current.rotation.y = lerp(g.current.rotation.y, pointer.x * 0.45 + Math.sin(clock.elapsedTime * 0.35) * 0.2, 0.05);
    g.current.rotation.x = lerp(g.current.rotation.x, -pointer.y * 0.18, 0.05);
  });
  return <group ref={g} position={[-1.05, -0.3, 0]} scale={0.55}>{children}</group>;
}

export default function DataScene3D() {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0.4, 5.6], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <hemisphereLight args={["#ffffff", scene.accent, 0.8]} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-3, 1, 3]} intensity={0.9} color={scene.accent} />
      <mesh position={[0.55, 0.1, -1.8]}><circleGeometry args={[1.7, 64]} /><meshBasicMaterial color={scene.accent} transparent opacity={0.14} /></mesh>
      <mesh position={[0.55, 0.1, -1.8]}><torusGeometry args={[1.7, 0.02, 12, 96]} /><meshBasicMaterial color={scene.accent} transparent opacity={0.55} /></mesh>
      <Rig><Chart /><Network /></Rig>
    </Canvas>
  );
}
