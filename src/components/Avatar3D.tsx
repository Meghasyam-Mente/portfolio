import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { profile, avatar } from "../data";

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lerp = THREE.MathUtils.lerp;

/** Perforated yellow texture so the spheres read as pickleballs. */
function ballTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#e4f23c"; g.fillRect(0, 0, 256, 128);
  g.fillStyle = "#9aaa12";
  for (let y = 8; y < 128; y += 16) for (let x = (y / 16) % 2 ? 8 : 16; x < 256; x += 16) { g.beginPath(); g.arc(x, y, 3.2, 0, Math.PI * 2); g.fill(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const BALLS = [
  { x: -1.75, z: -0.6, r: 0.2, speed: 2.1, phase: 0.0, h: 1.9 },
  { x: 1.45, z: -0.3, r: 0.17, speed: 2.6, phase: 1.3, h: 1.5 },
  { x: 0.95, z: -1.2, r: 0.14, speed: 1.9, phase: 2.4, h: 2.1 },
  { x: -0.9, z: -1.6, r: 0.13, speed: 2.4, phase: 0.8, h: 1.7 },
  { x: 1.55, z: 0.5, r: 0.12, speed: 3.0, phase: 2.0, h: 1.2 },
];
const FLOOR = -1.45;

function Ball({ b, map }: { b: typeof BALLS[number]; map: THREE.Texture }) {
  const ball = useRef<THREE.Mesh>(null);
  const shadow = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ball.current || !shadow.current) return;
    const t = reduced ? b.phase : clock.elapsedTime;
    const a = Math.abs(Math.sin(t * b.speed + b.phase));          // 0 at the floor, 1 at the top
    const squash = 1 - 0.22 * Math.max(0, 1 - a * 7);             // flatten on impact
    ball.current.position.y = FLOOR + b.r + a * b.h;
    ball.current.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));
    ball.current.rotation.z += reduced ? 0 : 0.03;
    shadow.current.scale.setScalar(1 - a * 0.55);
    (shadow.current.material as THREE.MeshBasicMaterial).opacity = 0.16 * (1 - a * 0.7);
  });
  return (
    <>
      <mesh ref={ball} position={[b.x, FLOOR + b.r, b.z]}>
        <sphereGeometry args={[b.r, 32, 24]} />
        <meshStandardMaterial map={map} roughness={0.45} />
      </mesh>
      <mesh ref={shadow} position={[b.x, FLOOR + 0.01, b.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[b.r * 1.1, 24]} />
        <meshBasicMaterial color="#000" transparent opacity={0.16} />
      </mesh>
    </>
  );
}

function Hero() {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);
  const forearm = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const pupils = useRef<THREE.Group>(null);

  useFrame(({ pointer, clock }) => {
    if (reduced || !root.current || !head.current || !body.current || !forearm.current || !eyes.current || !pupils.current) return;
    const t = clock.elapsedTime;
    root.current.rotation.y = lerp(root.current.rotation.y, pointer.x * 0.35, 0.05);
    root.current.position.y = -1.05 + Math.sin(t * 2.2) * 0.03;            // happy bounce
    head.current.rotation.y = lerp(head.current.rotation.y, pointer.x * 0.5, 0.08);
    head.current.rotation.x = lerp(head.current.rotation.x, -pointer.y * 0.25, 0.08);
    head.current.rotation.z = Math.sin(t * 1.3) * 0.04;
    body.current.scale.y = 1 + Math.sin(t * 2.2) * 0.012;
    forearm.current.rotation.z = 0.35 + Math.sin(t * 6) * 0.4;             // wave
    const blink = (t % 3.4) > 3.28 ? 0.1 : 1;                              // blink every ~3 seconds
    eyes.current.scale.y = lerp(eyes.current.scale.y, blink, 0.5);
    pupils.current.position.x = lerp(pupils.current.position.x, pointer.x * 0.03, 0.1);
    pupils.current.position.y = lerp(pupils.current.position.y, pointer.y * 0.02, 0.1);
  });

  const skin = <meshStandardMaterial color={avatar.skin} roughness={0.55} />;
  const shirt = <meshStandardMaterial color={avatar.shirt} roughness={0.5} />;
  const hair = <meshStandardMaterial color={avatar.hair} roughness={0.7} />;

  return (
    <group ref={root} position={[-0.25, -1.05, 0]}>
      {/* torso, collar, neck */}
      <mesh ref={body} position={[0, 0.1, 0]} scale={[1.1, 1, 0.85]}><capsuleGeometry args={[0.42, 0.55, 12, 28]} />{shirt}</mesh>
      <mesh position={[0, 0.8, 0.02]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.2, 0.06, 12, 32]} />{shirt}</mesh>
      <mesh position={[0, 0.84, 0]}><cylinderGeometry args={[0.12, 0.14, 0.2, 16]} />{skin}</mesh>

      {/* big, friendly head */}
      <group ref={head} position={[0, 1.5, 0]}>
        <mesh scale={[1, 1.04, 0.98]}><sphereGeometry args={[0.62, 48, 48]} />{skin}</mesh>
        {/* hair: cap, quiff, sideburns */}
        <mesh position={[0, 0.06, -0.05]} rotation={[-0.35, 0, 0]}><sphereGeometry args={[0.665, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />{hair}</mesh>
        <mesh position={[0.1, 0.6, 0.26]} rotation={[0, 0, -0.25]} scale={[1.6, 0.6, 1]}><sphereGeometry args={[0.27, 24, 24]} />{hair}</mesh>
        <mesh position={[-0.22, 0.57, 0.2]} rotation={[0, 0, 0.2]} scale={[1.2, 0.6, 1]}><sphereGeometry args={[0.2, 24, 24]} />{hair}</mesh>
        {[-0.6, 0.6].map(x => <mesh key={x} position={[x, -0.02, 0]}><sphereGeometry args={[0.11, 16, 16]} />{skin}</mesh>)}

        {/* eyes: white, iris, pupil, highlight */}
        <group ref={eyes}>
          {[-0.24, 0.24].map(x => (
            <group key={x} position={[x, 0.08, 0.5]}>
              <mesh scale={[1, 1.2, 0.55]}><sphereGeometry args={[0.15, 32, 24]} /><meshStandardMaterial color="#ffffff" roughness={0.2} /></mesh>
            </group>
          ))}
        </group>
        <group ref={pupils}>
          {[-0.24, 0.24].map(x => (
            <group key={x} position={[x, 0.08, 0.56]}>
              <mesh scale={[1, 1.1, 0.5]}><sphereGeometry args={[0.09, 24, 24]} /><meshStandardMaterial color="#4a2c17" roughness={0.3} /></mesh>
              <mesh position={[0, 0, 0.03]}><sphereGeometry args={[0.05, 16, 16]} /><meshStandardMaterial color="#050505" roughness={0.2} /></mesh>
              <mesh position={[0.035, 0.045, 0.06]}><sphereGeometry args={[0.022, 12, 12]} /><meshBasicMaterial color="#ffffff" /></mesh>
            </group>
          ))}
        </group>
        {/* eyebrows, nose, cheeks, smile */}
        {[[-0.24, 0.2], [0.24, -0.2]].map(([x, rz]) => (
          <mesh key={x} position={[x, 0.31, 0.52]} rotation={[0, 0, Math.PI / 2 + rz]}><capsuleGeometry args={[0.025, 0.14, 6, 12]} />{hair}</mesh>
        ))}
        <mesh position={[0, -0.04, 0.62]} scale={[1, 0.85, 0.9]}><sphereGeometry args={[0.075, 16, 16]} /><meshStandardMaterial color="#b9794f" roughness={0.6} /></mesh>
        {[-0.4, 0.4].map(x => <mesh key={x} position={[x, -0.12, 0.44]}><sphereGeometry args={[0.09, 16, 16]} /><meshBasicMaterial color="#ff7a86" transparent opacity={0.3} /></mesh>)}
        <mesh position={[0, -0.17, 0.57]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.18, 0.022, 10, 32, Math.PI]} /><meshStandardMaterial color="#6b2b2b" /></mesh>
        <mesh position={[0, -0.215, 0.565]} scale={[1, 0.55, 0.3]}><sphereGeometry args={[0.15, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><meshStandardMaterial color="#ffffff" /></mesh>
      </group>

      {/* arms: left relaxed, right waving */}
      {[-0.5, 0.5].map(x => <mesh key={x} position={[x, 0.5, 0]}><sphereGeometry args={[0.15, 16, 16]} />{shirt}</mesh>)}
      <group position={[-0.5, 0.5, 0]} rotation={[0, 0, -0.2]}>
        <mesh position={[0, -0.3, 0]}><capsuleGeometry args={[0.12, 0.3, 6, 12]} />{shirt}</mesh>
        <mesh position={[0, -0.66, 0]}><sphereGeometry args={[0.13, 16, 16]} />{skin}</mesh>
      </group>
      <group position={[0.5, 0.5, 0]} rotation={[0, 0, 2.35]}>
        <mesh position={[0, -0.22, 0]}><capsuleGeometry args={[0.12, 0.2, 6, 12]} />{shirt}</mesh>
        <group ref={forearm} position={[0, -0.46, 0]}>
          <mesh><sphereGeometry args={[0.125, 16, 16]} />{shirt}</mesh>
          <mesh position={[0, -0.2, 0]}><capsuleGeometry args={[0.105, 0.18, 6, 12]} />{skin}</mesh>
          <mesh position={[0, -0.45, 0]}><sphereGeometry args={[0.15, 20, 20]} />{skin}</mesh>
          <mesh position={[0.11, -0.4, 0.05]} scale={[1, 1.3, 1]}><sphereGeometry args={[0.065, 12, 12]} />{skin}</mesh>
        </group>
      </group>
    </group>
  );
}

export default function Avatar3D() {
  const map = useMemo(ballTexture, []);
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0.3, 5.4], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <hemisphereLight args={["#ffffff", avatar.accent, 0.85]} />
      <directionalLight position={[3, 4, 5]} intensity={1.25} color="#fff3e2" />
      <pointLight position={[-3, 2, -2]} intensity={1.2} color={avatar.accent} />
      <mesh position={[-0.2, 0.2, -2]}><circleGeometry args={[1.9, 64]} /><meshBasicMaterial color={avatar.accent} transparent opacity={0.14} /></mesh>
      {BALLS.map((b, i) => <Ball key={i} b={b} map={map} />)}
      <Hero />
    </Canvas>
  );
}
