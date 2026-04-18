import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import type { SafeZone } from "../../types/game";

interface SafeZone3DProps {
  safeZone: SafeZone;
}

const ZONE_CENTER_X = 50;
const ZONE_CENTER_Z = 50;
// Map is 100x100 centered at 0,0 so zone center at world 0,0
const WORLD_ZONE_X = ZONE_CENTER_X - 50; // = 0
const WORLD_ZONE_Z = ZONE_CENTER_Z - 50; // = 0

export function SafeZone3D({ safeZone }: SafeZone3DProps) {
  const cylinderRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const dangerRef = useRef<THREE.Mesh>(null);

  const radius = safeZone.radius;

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group position={[WORLD_ZONE_X, 0, WORLD_ZONE_Z]}>
      {/* Transparent red cylinder showing zone boundary */}
      <mesh ref={cylinderRef} position={[0, 5, 0]}>
        <cylinderGeometry args={[radius, radius, 10, 64, 1, true]} />
        <meshBasicMaterial
          color="#ff3333"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Zone edge ring on ground */}
      <mesh
        ref={ringRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.02, 0]}
      >
        <ringGeometry args={[radius - 0.3, radius + 0.3, 64]} />
        <meshBasicMaterial
          color="#ff4444"
          transparent
          opacity={0.8}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Danger zone ground tint — large plane outside the safe zone */}
      <mesh
        ref={dangerRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
      >
        <ringGeometry args={[radius, 80, 64]} />
        <meshBasicMaterial
          color="#cc2200"
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
