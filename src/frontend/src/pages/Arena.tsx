import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Arena3D } from "../components/game/Arena3D";
import { HUD } from "../components/game/HUD";
import { useGameSnapshot, useGameTick } from "../hooks/use-game";
import { useGameStore } from "../store/game-store";
import { MatchStatus } from "../types/game";

export default function Arena() {
  const navigate = useNavigate();
  useGameSnapshot();
  useGameTick();

  const matchStatus = useGameStore((s) => s.matchStatus);
  const localPlayer = useGameStore((s) => s.localPlayer);
  const localPlayerId = useGameStore((s) => s.localPlayerId);

  useEffect(() => {
    if (matchStatus === MatchStatus.Finished) {
      navigate({ to: "/results" });
    }
  }, [matchStatus, navigate]);

  const isEliminated =
    localPlayerId != null && localPlayer != null && !localPlayer.alive;

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-background"
      data-ocid="arena.page"
    >
      {/* Full-screen 3D canvas */}
      <Arena3D />

      {/* HUD overlay */}
      <HUD />

      {/* Eliminated overlay */}
      {isEliminated && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
          data-ocid="arena.eliminated_state"
        >
          <div className="text-center">
            <div className="text-destructive text-6xl font-display font-bold tracking-widest mb-2 drop-shadow-2xl">
              ELIMINATED
            </div>
            <div className="text-muted-foreground text-xl font-mono tracking-wide">
              Spectating match...
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
