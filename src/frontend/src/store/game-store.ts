import { create } from "zustand";
import type {
  GameSnapshot,
  LeaderboardEntry,
  LootSpawn,
  Player,
  SafeZone,
} from "../types/game";
import { MatchStatus } from "../types/game";

const DEFAULT_SAFE_ZONE: SafeZone = {
  roundStartTime: BigInt(0),
  radius: 100,
  round: BigInt(1),
};

const DEFAULT_SNAPSHOT: GameSnapshot = {
  status: MatchStatus.Pending,
  lootSpawns: [],
  leaderboard: [],
  players: [],
  safeZone: DEFAULT_SAFE_ZONE,
};

interface GameState {
  // Server state
  gameSnapshot: GameSnapshot;
  isConnected: boolean;

  // Local player state
  localPlayerId: string | null;
  localPlayerName: string | null;

  // Derived helpers
  localPlayer: Player | null;
  alivePlayers: Player[];
  availableLoot: LootSpawn[];
  leaderboard: LeaderboardEntry[];
  safeZone: SafeZone;
  matchStatus: MatchStatus;

  // Actions
  setSnapshot: (snapshot: GameSnapshot) => void;
  setLocalPlayer: (id: string, name: string) => void;
  setConnected: (connected: boolean) => void;
  clearLocalPlayer: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  gameSnapshot: DEFAULT_SNAPSHOT,
  isConnected: false,
  localPlayerId: null,
  localPlayerName: null,
  localPlayer: null,
  alivePlayers: [],
  availableLoot: [],
  leaderboard: [],
  safeZone: DEFAULT_SAFE_ZONE,
  matchStatus: MatchStatus.Pending,

  setSnapshot: (snapshot: GameSnapshot) => {
    const { localPlayerId } = get();
    const localPlayer = localPlayerId
      ? (snapshot.players.find((p) => p.id.toString() === localPlayerId) ??
        null)
      : null;

    set({
      gameSnapshot: snapshot,
      localPlayer,
      alivePlayers: snapshot.players.filter((p) => p.alive),
      availableLoot: snapshot.lootSpawns.filter((l) => !l.taken),
      leaderboard: snapshot.leaderboard,
      safeZone: snapshot.safeZone,
      matchStatus: snapshot.status,
    });
  },

  setLocalPlayer: (id: string, name: string) => {
    const { gameSnapshot } = get();
    const localPlayer =
      gameSnapshot.players.find((p) => p.id.toString() === id) ?? null;
    set({
      localPlayerId: id,
      localPlayerName: name,
      localPlayer,
    });
  },

  setConnected: (connected: boolean) => {
    set({ isConnected: connected });
  },

  clearLocalPlayer: () => {
    set({
      localPlayerId: null,
      localPlayerName: null,
      localPlayer: null,
    });
  },
}));
