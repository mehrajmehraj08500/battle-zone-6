import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useCallback, useRef } from "react";
import * as THREE from "three";
import {
  useAttack,
  usePickupLoot,
  useUpdatePosition,
} from "../../hooks/use-game";
import { useGameStore } from "../../store/game-store";
import type { LootSpawn, Player } from "../../types/game";
import { LootMesh } from "./LootMesh";
import { PlayerMesh } from "./PlayerMesh";
import { SafeZone3D } from "./SafeZone3D";

// Deterministic building positions (8 buildings)
const BUILDINGS: Array<{
  pos: [number, number, number];
  size: [number, number, number];
}> = [
  { pos: [15, 1.5, 15], size: [6, 3, 5] },
  { pos: [-18, 2, -12], size: [8, 4, 6] },
  { pos: [30, 1, -20], size: [5, 2, 7] },
  { pos: [-35, 2.5, 25], size: [7, 5, 6] },
  { pos: [10, 1, -38], size: [6, 2, 8] },
  { pos: [-10, 2, 32], size: [9, 4, 5] },
  { pos: [38, 1.5, 30], size: [5, 3, 5] },
  { pos: [-28, 1, -35], size: [6, 2, 6] },
];

function Ground({
  onGroundClick,
}: { onGroundClick: (pos: THREE.Vector3) => void }) {
  const meshRef = useRef<THREE.Mesh>(null);

  const handleClick = useCallback(
    (e: { stopPropagation: () => void; point: THREE.Vector3 }) => {
      e.stopPropagation();
      onGroundClick(e.point);
    },
    [onGroundClick],
  );

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: R3F mesh doesn't support onKeyDown; interaction is pointer-based
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0, 0]}
      onClick={handleClick}
      receiveShadow
    >
      <planeGeometry args={[100, 100, 20, 20]} />
      <meshStandardMaterial color="#1a1f2e" roughness={0.9} metalness={0.1} />
    </mesh>
  );
}

function Buildings() {
  return (
    <>
      {BUILDINGS.map((b) => (
        <mesh
          key={`${b.pos[0]}-${b.pos[2]}`}
          position={b.pos}
          castShadow
          receiveShadow
        >
          <boxGeometry args={b.size} />
          <meshStandardMaterial
            color="#2a2d3a"
            roughness={0.8}
            metalness={0.2}
          />
        </mesh>
      ))}
    </>
  );
}

interface SceneContentProps {
  localPlayerId: string | null;
  players: Player[];
  loot: LootSpawn[];
  onGroundClick: (pos: THREE.Vector3) => void;
  onPlayerClick: (player: Player) => void;
  onLootClick: (loot: LootSpawn) => void;
}

function SceneContent({
  localPlayerId,
  players,
  loot,
  onGroundClick,
  onPlayerClick,
  onLootClick,
}: SceneContentProps) {
  const safeZone = useGameStore((s) => s.safeZone);
  const { camera } = useThree();

  useFrame(() => {
    // Clamp camera within reasonable bounds
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -60, 60);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -60, 60);
    camera.position.y = THREE.MathUtils.clamp(camera.position.y, 5, 60);
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} color="#8899cc" />
      <directionalLight
        position={[20, 40, 20]}
        intensity={1.2}
        color="#cce0ff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight
        position={[-20, 15, -20]}
        intensity={0.3}
        color="#335577"
      />

      {/* Fog for atmosphere */}
      <fog attach="fog" args={["#0d1017", 40, 100]} />

      {/* Ground */}
      <Ground onGroundClick={onGroundClick} />

      {/* Buildings */}
      <Buildings />

      {/* Safe Zone */}
      <SafeZone3D safeZone={safeZone} />

      {/* Loot items */}
      {loot.map((item) => (
        <LootMesh
          key={item.id.toString()}
          loot={item}
          onClick={() => onLootClick(item)}
        />
      ))}

      {/* Players */}
      {players.map((player) => (
        <PlayerMesh
          key={player.id.toString()}
          player={player}
          isLocal={player.id.toString() === localPlayerId}
          onClick={() => onPlayerClick(player)}
        />
      ))}
    </>
  );
}

export function Arena3D() {
  const localPlayerId = useGameStore((s) => s.localPlayerId);
  const localPlayer = useGameStore((s) => s.localPlayer);
  const players = useGameStore((s) => s.gameSnapshot.players);
  const loot = useGameStore((s) => s.availableLoot);

  const attackMutation = useAttack();
  const pickupMutation = usePickupLoot();
  const updatePosMutation = useUpdatePosition();

  const targetRef = useRef<THREE.Vector3 | null>(null);
  const currentPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const lastSentPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));

  const isEliminated = localPlayer != null && !localPlayer.alive;

  const handleGroundClick = useCallback(
    (pos: THREE.Vector3) => {
      if (isEliminated) return;
      targetRef.current = new THREE.Vector3(pos.x, 0, pos.z);
    },
    [isEliminated],
  );

  const handlePlayerClick = useCallback(
    (player: Player) => {
      if (isEliminated) return;
      if (player.id.toString() === localPlayerId) return;
      attackMutation.mutate({ targetId: player.id });
    },
    [isEliminated, localPlayerId, attackMutation],
  );

  const handleLootClick = useCallback(
    (lootItem: LootSpawn) => {
      if (isEliminated) return;
      pickupMutation.mutate({ spawnId: lootItem.id });
    },
    [isEliminated, pickupMutation],
  );

  return (
    <div className="absolute inset-0" data-ocid="arena.canvas_target">
      <Canvas
        shadows
        camera={{ position: [0, 20, 20], fov: 60 }}
        gl={{ antialias: true, alpha: false }}
        style={{ background: "#0d1017" }}
      >
        <Suspense fallback={null}>
          <SceneContent
            localPlayerId={localPlayerId}
            players={players}
            loot={loot}
            onGroundClick={handleGroundClick}
            onPlayerClick={handlePlayerClick}
            onLootClick={handleLootClick}
          />
        </Suspense>

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2.5}
          minPolarAngle={Math.PI / 6}
          minDistance={8}
          maxDistance={50}
          panSpeed={0.8}
          zoomSpeed={0.8}
          makeDefault
        />

        {/* Movement frame loop as a separate component */}
        <MovementLoop
          targetRef={targetRef}
          currentPosRef={currentPosRef}
          lastSentPosRef={lastSentPosRef}
          localPlayerId={localPlayerId}
          players={players}
          onUpdatePos={(pos) => updatePosMutation.mutate({ pos })}
        />
      </Canvas>
    </div>
  );
}

interface MovementLoopProps {
  targetRef: React.MutableRefObject<THREE.Vector3 | null>;
  currentPosRef: React.MutableRefObject<THREE.Vector3>;
  lastSentPosRef: React.MutableRefObject<THREE.Vector3>;
  localPlayerId: string | null;
  players: Player[];
  onUpdatePos: (pos: { x: number; y: number; z: number }) => void;
}

function MovementLoop({
  targetRef,
  currentPosRef,
  lastSentPosRef,
  localPlayerId,
  players,
  onUpdatePos,
}: MovementLoopProps) {
  useFrame((_state, delta) => {
    if (!targetRef.current) return;

    const target = targetRef.current;
    const current = currentPosRef.current;

    // Lerp toward target
    current.lerp(target, Math.min(1, delta * 5));

    // If close enough, snap
    if (current.distanceTo(target) < 0.05) {
      current.copy(target);
      targetRef.current = null;
    }

    // Send position update if moved significantly
    const dist = current.distanceTo(lastSentPosRef.current);
    if (dist > 0.5) {
      lastSentPosRef.current.copy(current);
      onUpdatePos({ x: current.x, y: 0, z: current.z });
    }

    // Sync local player mesh position (best-effort via the players array)
    if (localPlayerId) {
      const lp = players.find((p) => p.id.toString() === localPlayerId);
      if (lp) {
        currentPosRef.current.set(lp.position.x, 0, lp.position.z);
      }
    }
  });

  return null;
}
