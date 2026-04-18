import { useGameStore } from "../../store/game-store";

const MAP_SIZE = 120; // px
const WORLD_SIZE = 100; // game units

function worldToMap(worldX: number, worldZ: number): { x: number; y: number } {
  // World is -50 to +50; map coords 0-MAP_SIZE
  const x = ((worldX + WORLD_SIZE / 2) / WORLD_SIZE) * MAP_SIZE;
  const y = ((worldZ + WORLD_SIZE / 2) / WORLD_SIZE) * MAP_SIZE;
  return { x, y };
}

export function Minimap() {
  const players = useGameStore((s) => s.gameSnapshot.players);
  const safeZone = useGameStore((s) => s.safeZone);
  const localPlayerId = useGameStore((s) => s.localPlayerId);
  const availableLoot = useGameStore((s) => s.availableLoot);

  // Safe zone center at world (0, 0) = map center
  const zoneRadiusPx = (safeZone.radius / WORLD_SIZE) * MAP_SIZE;
  const zoneCenterX = MAP_SIZE / 2;
  const zoneCenterY = MAP_SIZE / 2;

  return (
    <div
      className="relative rounded overflow-hidden select-none"
      style={{
        width: `${MAP_SIZE}px`,
        height: `${MAP_SIZE}px`,
        background: "rgba(13,16,23,0.9)",
        border: "1px solid rgba(0,200,255,0.35)",
        boxShadow: "0 0 16px rgba(0,200,255,0.15)",
      }}
      data-ocid="arena.minimap"
    >
      {/* Grid lines */}
      <svg
        className="absolute inset-0"
        width={MAP_SIZE}
        height={MAP_SIZE}
        style={{ opacity: 0.15 }}
        aria-label="Grid overlay"
        role="img"
      >
        {[25, 50, 75].map((p) => (
          <g key={p}>
            <line
              x1={p}
              y1={0}
              x2={p}
              y2={MAP_SIZE}
              stroke="#00ccff"
              strokeWidth={0.5}
            />
            <line
              x1={0}
              y1={p}
              x2={MAP_SIZE}
              y2={p}
              stroke="#00ccff"
              strokeWidth={0.5}
            />
          </g>
        ))}
      </svg>

      {/* Safe zone circle */}
      <svg
        className="absolute inset-0"
        width={MAP_SIZE}
        height={MAP_SIZE}
        aria-label="Safe zone indicator"
        role="img"
      >
        {/* Danger tint outside zone */}
        <circle
          cx={zoneCenterX}
          cy={zoneCenterY}
          r={MAP_SIZE}
          fill="rgba(180,30,30,0.2)"
        />
        {/* Safe zone fill (erase danger) */}
        <circle
          cx={zoneCenterX}
          cy={zoneCenterY}
          r={zoneRadiusPx}
          fill="rgba(0,0,0,0)"
          stroke="#ff4444"
          strokeWidth={1.5}
          style={{ filter: "drop-shadow(0 0 3px #ff4444)" }}
        />
        {/* Zone indicator mask */}
        <circle
          cx={zoneCenterX}
          cy={zoneCenterY}
          r={zoneRadiusPx}
          fill="rgba(13,16,23,0.3)"
        />
      </svg>

      {/* Loot dots */}
      {availableLoot.slice(0, 20).map((loot) => {
        const { x, y } = worldToMap(loot.position.x, loot.position.z);
        const isWeapon = loot.item.__kind__ === "Weapon";
        return (
          <div
            key={loot.id.toString()}
            className="absolute rounded-full"
            style={{
              width: "4px",
              height: "4px",
              background: isWeapon ? "#00ccff" : "#00dd66",
              left: x - 2,
              top: y - 2,
              boxShadow: `0 0 4px ${isWeapon ? "#00ccff" : "#00dd66"}`,
              transform: "translate(0,0)",
            }}
          />
        );
      })}

      {/* Player dots */}
      {players.map((player) => {
        const { x, y } = worldToMap(player.position.x, player.position.z);
        const isLocal = player.id.toString() === localPlayerId;
        if (!player.alive) return null;
        return (
          <div
            key={player.id.toString()}
            className="absolute"
            style={{
              width: isLocal ? "8px" : "6px",
              height: isLocal ? "8px" : "6px",
              borderRadius: isLocal ? "0" : "50%",
              background: isLocal ? "#4488ff" : "#ff5533",
              left: x - (isLocal ? 4 : 3),
              top: y - (isLocal ? 4 : 3),
              boxShadow: `0 0 6px ${isLocal ? "#4488ff" : "#ff5533"}`,
              transform: isLocal ? "rotate(45deg)" : "none",
              zIndex: isLocal ? 10 : 5,
            }}
          />
        );
      })}

      {/* Label */}
      <div
        className="absolute bottom-1 left-0 right-0 text-center font-mono"
        style={{
          fontSize: "7px",
          color: "rgba(0,200,255,0.6)",
          letterSpacing: "0.1em",
        }}
      >
        TACTICAL MAP
      </div>

      {/* Round indicator */}
      <div
        className="absolute top-1 left-1 font-mono"
        style={{
          fontSize: "7px",
          color: "rgba(0,200,255,0.7)",
          letterSpacing: "0.08em",
        }}
      >
        R{Number(safeZone.round)}/3
      </div>
    </div>
  );
}
