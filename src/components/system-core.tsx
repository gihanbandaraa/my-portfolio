"use client";

import { Float, OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Mesh } from "three";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  return isMobile;
}

function CoreGeometry() {
  const meshRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);
  const isMobile = useIsMobile();
  const scale = isMobile ? 0.78 : 1;

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.18;
      meshRef.current.rotation.y += delta * 0.22;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.16;
      ringRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <Float speed={1.35} rotationIntensity={0.18} floatIntensity={0.35}>
      <mesh ref={meshRef} scale={[scale, scale, scale]}>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshStandardMaterial color="#123047" emissive="#07131d" emissiveIntensity={0.18} metalness={0.42} roughness={0.36} transparent opacity={0.9} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} scale={[scale, scale, scale]}>
        <torusGeometry args={[1.95, 0.012, 8, 96]} />
        <meshBasicMaterial color="#b6923d" transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[0.65, 0.15, 0.4]} scale={[scale, scale, scale]}>
        <torusGeometry args={[2.35, 0.006, 8, 112]} />
        <meshBasicMaterial color="#7f2638" transparent opacity={0.18} />
      </mesh>
    </Float>
  );
}

export interface SystemCoreProps {}

export function SystemCore(_: Readonly<SystemCoreProps>) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.25]} performance={{ min: 0.75 }}>
        <color attach="background" args={["transparent"]} />
        <ambientLight intensity={0.18} />
        <pointLight position={[4, 4, 4]} intensity={0.42} color="#38bdf8" />
        <pointLight position={[-3, -2, 3]} intensity={0.18} color="#f6c76f" />
        <Stars radius={80} depth={24} count={220} factor={1.8} saturation={0} fade speed={0.16} />
        <CoreGeometry />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
      </Canvas>
    </div>
  );
}
