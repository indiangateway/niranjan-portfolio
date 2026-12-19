"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useTheme } from "@/hooks/useTheme";

function Env() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const tex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = tex;
    return () => { scene.environment = null; tex.dispose(); pmrem.dispose(); };
  }, [gl, scene]);
  return null;
}

function Sculpture({ low }: { low: boolean }) {
  const group = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const orb = useRef<THREE.Mesh>(null);
  const { theme } = useTheme();
  const accent = theme === "light" ? "#779C25" : "#B8FF4A";

  useFrame((s, dt) => {
    const g = group.current; if (!g) return;
    // smooth mouse-follow
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, s.pointer.x * 0.6, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -s.pointer.y * 0.4, 3, dt);
    if (knot.current) { knot.current.rotation.x += dt * 0.18; knot.current.rotation.y += dt * 0.24; }
    if (ring.current) { ring.current.rotation.z += dt * 0.3; ring.current.rotation.x = Math.PI / 2.4 + Math.sin(s.clock.elapsedTime * 0.5) * 0.15; }
    if (orb.current) { const t = s.clock.elapsedTime; orb.current.position.set(Math.cos(t * 0.8) * 2.1, Math.sin(t * 1.1) * 0.6, Math.sin(t * 0.8) * 2.1); }
  });

  return (
    <group ref={group}>
      <mesh ref={knot}>
        <torusKnotGeometry args={[1, 0.34, low ? 120 : 260, low ? 16 : 32, 2, 3]} />
        <meshPhysicalMaterial color="#d9dde3" metalness={1} roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.4} />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[2.1, 0.02, 12, low ? 80 : 160]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.6} />
      </mesh>
      <mesh ref={orb}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={2.5} />
      </mesh>
      <pointLight position={[3, 2, 3]} intensity={30} color={accent} />
      <pointLight position={[-3, -2, 2]} intensity={14} color="#6ea8ff" />
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const pos = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 5, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
      a[i * 3] = r * Math.sin(p) * Math.cos(t); a[i * 3 + 1] = r * Math.sin(p) * Math.sin(t); a[i * 3 + 2] = r * Math.cos(p) - 2;
    }
    return a;
  }, [count]);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.03; });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial size={0.03} color="#B8FF4A" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function HeroScene({ low, active }: { low: boolean; active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={low ? 1 : [1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      gl={{ antialias: !low, alpha: true, powerPreference: low ? "low-power" : "high-performance" }}
      aria-hidden
    >
      <Env />
      <ambientLight intensity={0.25} />
      <Sculpture low={low} />
      <Particles count={low ? 150 : 600} />
    </Canvas>
  );
}
