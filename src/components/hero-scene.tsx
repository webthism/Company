"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const YELLOW = "#ffd02f";
const NAVY = "#0b1633";

/** Gives metal something to reflect, using three's built-in studio room (no HDR download). */
function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

/** Graduation cap built from primitives: board, skull cap, button, cord and tassel. */
function Cap() {
  const group = useRef<THREE.Group>(null);
  const tassel = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime;
    const g = group.current!;
    g.position.y = Math.sin(t * 0.9) * 0.12;
    // Slow spin + lean toward the cursor.
    g.rotation.y += delta * 0.25;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.35 - pointer.y * 0.25, 0.05);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -pointer.x * 0.2, 0.05);
    tassel.current!.rotation.z = Math.sin(t * 1.6) * 0.12;
  });

  return (
    <group ref={group} rotation={[0.35, 0.6, 0]}>
      {/* Board */}
      <mesh castShadow position={[0, 0.32, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[2.3, 0.07, 2.3]} />
        <meshPhysicalMaterial color={NAVY} metalness={0.4} roughness={0.35} clearcoat={1} clearcoatRoughness={0.2} />
      </mesh>
      {/* Yellow trim under the board */}
      <mesh position={[0, 0.275, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[2.34, 0.025, 2.34]} />
        <meshPhysicalMaterial color={YELLOW} metalness={0} roughness={0.35} clearcoat={1} />
      </mesh>
      {/* Skull cap */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.72, 0.8, 0.6, 48, 1, true]} />
        <meshPhysicalMaterial color={NAVY} metalness={0.4} roughness={0.4} clearcoat={1} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.035, 16, 64]} />
        <meshPhysicalMaterial color={YELLOW} metalness={0} roughness={0.35} clearcoat={1} />
      </mesh>
      {/* Button */}
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.05, 24]} />
        <meshPhysicalMaterial color={YELLOW} metalness={0} roughness={0.35} clearcoat={1} />
      </mesh>
      {/* Cord to the corner + hanging tassel */}
      <group ref={tassel} position={[0, 0.38, 0]}>
        <mesh position={[0.81, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, 1.62, 8]} />
          <meshPhysicalMaterial color={YELLOW} metalness={0} roughness={0.35} clearcoat={1} />
        </mesh>
        <mesh position={[1.62, -0.35, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.7, 8]} />
          <meshPhysicalMaterial color={YELLOW} metalness={0} roughness={0.35} clearcoat={1} />
        </mesh>
        <mesh position={[1.62, -0.82, 0]}>
          <coneGeometry args={[0.11, 0.4, 24]} />
          <meshPhysicalMaterial color={YELLOW} metalness={0} roughness={0.35} clearcoat={1} />
        </mesh>
      </group>
    </group>
  );
}

/** Ring of specks orbiting the cap — the enquiries that now get caught. */
function Orbit() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.1 + (Math.random() - 0.5) * 0.9;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.35;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    ref.current!.rotation.y -= delta * 0.12;
  });

  return (
    <points ref={ref} rotation={[0.42, 0, 0.12]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#0b1633" size={0.03} sizeAttenuation transparent opacity={0.45} depthWrite={false} />
    </points>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  // Stop rendering once the hero has scrolled away.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(wrap.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={onScreen ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.4, 6.2], fov: 35 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Studio />
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} color="#fff4dc" />
        <pointLight position={[-3, -1, 2]} intensity={8} color="#dfe6ff" />
        <Cap />
        <Orbit />
      </Canvas>
    </div>
  );
}
