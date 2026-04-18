import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh, PointLight } from "three";
import {
  CONSUMABLE_LABELS,
  type LootSpawn,
  WEAPON_STATS,
} from "../../types/game";

interface LootMeshProps {
  loot: LootSpawn;
  onClick: () => void;
}

export function LootMesh({ loot, onClick }: LootMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const lightRef = useRef<PointLight>(null);

  const isWeapon = loot.item.__kind__ === "Weapon";

  // Cyan for weapons, green for consumables
  const color = isWeapon ? "#00ccff" : "#00dd66";
  const emissive = isWeapon ? "#0099cc" : "#00aa44";

  const label =
    loot.item.__kind__ === "Weapon"
      ? WEAPON_STATS[loot.item.Weapon].name
      : CONSUMABLE_LABELS[loot.item.Consumable];

  useFrame((state) => {
    if (!meshRef.current) return;
    // Float up/down
    meshRef.current.position.y =
      loot.position.y +
      0.5 +
      Math.sin(state.clock.elapsedTime * 2 + loot.position.x) * 0.15;
    // Rotate
    meshRef.current.rotation.y = state.clock.elapsedTime * 1.5;

    // Pulse light intensity
    if (lightRef.current) {
      lightRef.current.intensity =
        0.8 + Math.sin(state.clock.elapsedTime * 3 + loot.position.z) * 0.3;
    }
  });

  return (
    <group position={[loot.position.x, 0, loot.position.z]}>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: R3F mesh doesn't support onKeyDown; interaction is pointer-based */}
      <mesh ref={meshRef} onClick={onClick}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={1.2}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>

      <pointLight
        ref={lightRef}
        color={color}
        intensity={0.8}
        distance={3}
        position={[0, 0.5, 0]}
      />

      <Html
        position={[0, 1.2, 0]}
        center
        distanceFactor={10}
        occlude={false}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        <div
          style={{
            fontSize: "9px",
            fontFamily: "monospace",
            fontWeight: 600,
            color: color,
            background: "rgba(13,16,23,0.8)",
            border: `1px solid ${isWeapon ? "#00ccff44" : "#00dd6644"}`,
            padding: "2px 6px",
            borderRadius: "3px",
            whiteSpace: "nowrap",
            textShadow: `0 0 8px ${color}`,
            letterSpacing: "0.05em",
          }}
        >
          {isWeapon ? "⚡" : "💊"} {label}
        </div>
      </Html>
    </group>
  );
}
