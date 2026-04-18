import { useEffect, useRef, useState } from "react";
import { useGameStore } from "../../store/game-store";
import { WEAPON_STATS } from "../../types/game";
import type { AttackResult } from "../../types/game";
import { Minimap } from "./Minimap";

interface DamagePopup {
  id: number;
  value: number;
  x: number;
  y: number;
}

// Expose a way to push damage pops from outside (simple event-based approach)
let damagePopCounter = 0;
const damagePopListeners: Array<(dmg: number) => void> = [];

export function emitDamagePop(result: AttackResult) {
  const dmg = 100 - Number(result.newHealth);
  for (const fn of damagePopListeners) {
    fn(dmg);
  }
}

export function HUD() {
  const localPlayer = useGameStore((s) => s.localPlayer);
  const safeZone = useGameStore((s) => s.safeZone);
  const players = useGameStore((s) => s.gameSnapshot.players);

  const [damagePopups, setDamagePopups] = useState<DamagePopup[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [zoneTimer, setZoneTimer] = useState(120);

  // Zone countdown
  useEffect(() => {
    const id = setInterval(() => {
      setZoneTimer((t) => Math.max(0, t - 1));
    }, 1000);
    timerRef.current = id;
    return () => clearInterval(id);
  }, []);

  // Damage pop listener
  useEffect(() => {
    const handler = (dmg: number) => {
      const id = ++damagePopCounter;
      setDamagePopups((prev) => [...prev, { id, value: dmg, x: 50, y: 40 }]);
      setTimeout(() => {
        setDamagePopups((prev) => prev.filter((p) => p.id !== id));
      }, 1000);
    };
    damagePopListeners.push(handler);
    return () => {
      const idx = damagePopListeners.indexOf(handler);
      if (idx !== -1) damagePopListeners.splice(idx, 1);
    };
  }, []);

  const alivePlayers = players.filter((p) => p.alive).length;
  const totalPlayers = players.length;
  const round = Number(safeZone.round);

  const mm = Math.floor(zoneTimer / 60);
  const ss = String(zoneTimer % 60).padStart(2, "0");
  const timerStr = `${mm}:${ss}`;

  const equippedWeapon = localPlayer?.equippedWeapon;
  const weaponStats = equippedWeapon ? WEAPON_STATS[equippedWeapon] : null;
  const health = localPlayer ? Number(localPlayer.health) : 0;
  const healthPct = Math.max(0, Math.min(100, health));

  // Consumables summary from available loot (placeholder counts)
  return (
    <div
      className="absolute inset-0 pointer-events-none z-10"
      data-ocid="arena.hud.panel"
    >
      {/* ── Top Left: Player info ─────────────────────────────────────── */}
      <div
        className="absolute top-4 left-4 flex flex-col gap-2"
        style={{ minWidth: "200px" }}
        data-ocid="arena.hud.player_panel"
      >
        {/* Player name */}
        <div
          className="px-3 py-1.5 rounded font-mono text-xs font-semibold tracking-widest"
          style={{
            background: "rgba(13,16,23,0.88)",
            border: "1px solid rgba(0,200,255,0.35)",
            color: "#00ccff",
            textShadow: "0 0 8px #00ccff",
            boxShadow: "0 0 12px rgba(0,200,255,0.15)",
          }}
        >
          {localPlayer?.name ?? "—"}
        </div>

        {/* Health bar */}
        <div
          className="rounded overflow-hidden"
          style={{
            background: "rgba(13,16,23,0.88)",
            border: "1px solid rgba(0,200,255,0.25)",
            padding: "8px 10px",
            boxShadow: "0 0 12px rgba(0,200,255,0.1)",
          }}
        >
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[10px] font-mono text-muted-foreground tracking-widest">
              HEALTH
            </span>
            <span
              className="text-[11px] font-mono font-bold"
              style={{
                color:
                  healthPct > 50
                    ? "#22cc44"
                    : healthPct > 25
                      ? "#ffaa00"
                      : "#ee3333",
              }}
            >
              {health}/100
            </span>
          </div>
          <div
            className="relative h-2 rounded overflow-hidden"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded transition-all duration-300"
              style={{
                width: `${healthPct}%`,
                background:
                  healthPct > 50
                    ? "linear-gradient(90deg,#22cc44,#44ff66)"
                    : healthPct > 25
                      ? "linear-gradient(90deg,#ff8800,#ffcc00)"
                      : "linear-gradient(90deg,#cc1111,#ff3333)",
                boxShadow:
                  healthPct > 50 ? "0 0 6px #22cc44" : "0 0 6px #ff3333",
              }}
            />
          </div>
        </div>

        {/* Weapon card */}
        {weaponStats && (
          <div
            className="rounded"
            style={{
              background: "rgba(13,16,23,0.88)",
              border: "1px solid rgba(0,200,255,0.3)",
              padding: "8px 10px",
              boxShadow: "0 0 16px rgba(0,200,255,0.12)",
            }}
            data-ocid="arena.hud.weapon_card"
          >
            <div className="text-[9px] font-mono text-muted-foreground tracking-widest mb-1">
              EQUIPPED
            </div>
            <div
              className="text-xs font-display font-bold tracking-wide mb-2"
              style={{ color: "#00ccff" }}
            >
              {weaponStats.name}
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
              {[
                ["DMG", weaponStats.damage],
                ["RANGE", `${weaponStats.range}m`],
                ["RPM", weaponStats.rpm],
                ["AMMO", `${weaponStats.ammo}/${weaponStats.maxAmmo}`],
              ].map(([label, val]) => (
                <div
                  key={label as string}
                  className="flex items-center justify-between"
                >
                  <span className="text-[9px] font-mono text-muted-foreground">
                    {label}
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-foreground">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Top Right: Round + Timer ──────────────────────────────────── */}
      <div
        className="absolute top-4 right-4 flex flex-col items-end gap-2"
        data-ocid="arena.hud.round_panel"
      >
        {/* Round */}
        <div
          className="px-3 py-1.5 rounded font-mono text-xs tracking-widest"
          style={{
            background: "rgba(13,16,23,0.88)",
            border: "1px solid rgba(0,200,255,0.35)",
            color: "#00ccff",
            boxShadow: "0 0 12px rgba(0,200,255,0.15)",
          }}
        >
          <span className="text-muted-foreground">ROUND </span>
          <span className="font-bold">{round}/3</span>
        </div>

        {/* Zone countdown */}
        <div
          className="rounded text-center"
          style={{
            background: "rgba(13,16,23,0.88)",
            border:
              zoneTimer < 30
                ? "1px solid rgba(220,40,40,0.6)"
                : "1px solid rgba(0,200,255,0.3)",
            padding: "10px 14px",
            boxShadow:
              zoneTimer < 30
                ? "0 0 16px rgba(220,40,40,0.25)"
                : "0 0 12px rgba(0,200,255,0.1)",
            minWidth: "90px",
          }}
          data-ocid="arena.hud.zone_timer"
        >
          <div className="text-[9px] font-mono text-muted-foreground tracking-widest mb-1">
            ZONE CLOSES
          </div>
          <div
            className="text-2xl font-mono font-bold"
            style={{
              color: zoneTimer < 30 ? "#ff4444" : "#00ccff",
              textShadow:
                zoneTimer < 30 ? "0 0 12px #ff4444" : "0 0 12px #00ccff",
            }}
          >
            {timerStr}
          </div>
        </div>

        {/* Alive count */}
        <div
          className="px-3 py-1.5 rounded font-mono text-xs tracking-widest"
          style={{
            background: "rgba(13,16,23,0.88)",
            border: "1px solid rgba(0,200,255,0.2)",
            color: "#88aacc",
          }}
          data-ocid="arena.hud.alive_count"
        >
          <span style={{ color: "#22cc44", fontWeight: 700 }}>
            {alivePlayers}
          </span>
          <span className="text-muted-foreground">/{totalPlayers} alive</span>
        </div>
      </div>

      {/* ── Bottom Right: Minimap ─────────────────────────────────────── */}
      <div
        className="absolute bottom-4 right-4"
        data-ocid="arena.minimap.panel"
      >
        <Minimap />
      </div>

      {/* ── Damage popups ──────────────────────────────────────────────── */}
      {damagePopups.map((popup) => (
        <div
          key={popup.id}
          className="absolute font-mono font-bold pointer-events-none damage-pop"
          style={{
            left: `${popup.x}%`,
            top: `${popup.y}%`,
            fontSize: "28px",
            color: "#ff3333",
            textShadow: "0 0 16px #ff0000, 0 0 4px #000",
            transform: "translate(-50%,-50%)",
            zIndex: 100,
          }}
          data-ocid="arena.damage_pop"
        >
          -{popup.value}
        </div>
      ))}
    </div>
  );
}
