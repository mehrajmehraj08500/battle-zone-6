import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import type { Player } from "../../types/game";

interface PlayerMeshProps {
  player: Player;
  isLocal: boolean;
  onClick: () => void;
}

export function PlayerMesh({ player, isLocal, onClick }: PlayerMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const currentPos = useRef(
    new THREE.Vector3(player.position.x, 0, player.position.z),
  );

  const health = Number(player.health);
  const healthPct = Math.max(0, Math.min(100, health)) / 100;

  // Lerp to new server position
  useFrame((_state, delta) => {
    if (!groupRef.current) return;
    const target = new THREE.Vector3(player.position.x, 0, player.position.z);
    currentPos.current.lerp(target, Math.min(1, delta * 8));
    groupRef.current.position.copy(currentPos.current);
  });

  if (!player.alive) {
    // Dead — render flat dark box
    return (
      <mesh position={[player.position.x, 0.05, player.position.z]}>
        <boxGeometry args={[0.8, 0.1, 1.6]} />
        <meshStandardMaterial color="#333344" opacity={0.5} transparent />
      </mesh>
    );
  }

  const bodyColor = isLocal ? "#2266ff" : "#dd4422";
  const glowColor = isLocal ? "#4488ff" : "#ff5533";

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: R3F group doesn't support onKeyDown; interaction is pointer-based
    <group ref={groupRef} onClick={onClick}>
      {/* Body */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[0.8, 1.4, 0.5]} />
        <meshStandardMaterial
          color={bodyColor}
          emissive={glowColor}
          emissiveIntensity={0.3}
          roughness={0.5}
          metalness={0.4}
        />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.65, 0]} castShadow>
        <sphereGeometry args={[0.28, 12, 12]} />
        <meshStandardMaterial
          color={bodyColor}
          emissive={glowColor}
          emissiveIntensity={0.4}
          roughness={0.4}
          metalness={0.5}
        />
      </mesh>

      {/* Name + health label */}
      <Html
        position={[0, 2.4, 0]}
        center
        distanceFactor={12}
        occlude={false}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        <div className="flex flex-col items-center gap-0.5 min-w-[80px]">
          {/* Name */}
          <span
            className="text-[10px] font-mono font-semibold tracking-wider px-1.5 py-0.5 rounded"
            style={{
              background: "rgba(13,16,23,0.85)",
              color: isLocal ? "#4af" : "#f84",
              border: `1px solid ${isLocal ? "#2266ff88" : "#dd442288"}`,
              textShadow: `0 0 8px ${isLocal ? "#4488ff" : "#ff5533"}`,
              whiteSpace: "nowrap",
            }}
          >
            {player.name}
          </span>

          {/* Health bar */}
          <div
            style={{
              width: "60px",
              height: "5px",
              background: "rgba(0,0,0,0.6)",
              borderRadius: "2px",
              border: "1px solid rgba(255,255,255,0.15)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${healthPct * 100}%`,
                height: "100%",
                background:
                  healthPct > 0.5
                    ? "#22cc44"
                    : healthPct > 0.25
                      ? "#ffaa00"
                      : "#ee2222",
                transition: "width 0.3s ease",
              }}
            />
          </div>

          {/* Health number */}
          <span
            style={{
              fontSize: "8px",
              color: "rgba(255,255,255,0.7)",
              fontFamily: "monospace",
            }}
          >
            {health} HP
          </span>
        </div>
      </Html>
    </group>
  );
}
