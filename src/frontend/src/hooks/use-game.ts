import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { PlayerId } from "../backend.d";
import { useGameStore } from "../store/game-store";
import type { Position } from "../types/game";
import { MatchStatus } from "../types/game";

// ─── Snapshot polling (every 1s) ─────────────────────────────────────────────

export function useGameSnapshot() {
  const { actor, isFetching } = useActor(createActor);
  const setSnapshot = useGameStore((s) => s.setSnapshot);
  const setConnected = useGameStore((s) => s.setConnected);

  return useQuery({
    queryKey: ["gameSnapshot"],
    queryFn: async () => {
      if (!actor) return null;
      const snapshot = await actor.getSnapshot();
      setSnapshot(snapshot);
      setConnected(true);
      return snapshot;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 1000,
    retry: 2,
    meta: {
      onError: () => {
        setConnected(false);
      },
    },
  });
}

// ─── Tick (every 500ms while in_progress) ────────────────────────────────────

export function useGameTick() {
  const { actor, isFetching } = useActor(createActor);
  const matchStatus = useGameStore((s) => s.matchStatus);
  const isInProgress = matchStatus === MatchStatus.InProgress;

  return useQuery({
    queryKey: ["gameTick"],
    queryFn: async () => {
      if (!actor) return null;
      await actor.tick();
      return null;
    },
    enabled: !!actor && !isFetching && isInProgress,
    refetchInterval: 500,
    refetchIntervalInBackground: true,
    staleTime: 0,
  });
}

// ─── Join match ───────────────────────────────────────────────────────────────

export function useJoinMatch() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name }: { name: string }) => {
      if (!actor) throw new Error("Actor not ready");
      const result = await actor.joinLobby(name);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result;
    },
    onSuccess: (_data, variables) => {
      // Store the name for display; id will be resolved from snapshot
      useGameStore.setState({ localPlayerName: variables.name });
      queryClient.invalidateQueries({ queryKey: ["gameSnapshot"] });
    },
  });
}

// ─── Leave match ──────────────────────────────────────────────────────────────

export function useLeaveMatch() {
  const { actor } = useActor(createActor);
  const clearLocalPlayer = useGameStore((s) => s.clearLocalPlayer);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      const result = await actor.leaveLobby();
      if (result.__kind__ === "err") throw new Error(result.err);
      return result;
    },
    onSuccess: () => {
      clearLocalPlayer();
      queryClient.invalidateQueries({ queryKey: ["gameSnapshot"] });
    },
  });
}

// ─── Attack ───────────────────────────────────────────────────────────────────

export function useAttack() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ targetId }: { targetId: PlayerId }) => {
      if (!actor) throw new Error("Actor not ready");
      const result = await actor.attack(targetId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gameSnapshot"] });
    },
  });
}

// ─── Pickup loot ──────────────────────────────────────────────────────────────

export function usePickupLoot() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ spawnId }: { spawnId: bigint }) => {
      if (!actor) throw new Error("Actor not ready");
      const result = await actor.pickupLoot(spawnId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gameSnapshot"] });
    },
  });
}

// ─── Update position ──────────────────────────────────────────────────────────

export function useUpdatePosition() {
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({ pos }: { pos: Position }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.updatePosition(pos.x, pos.y, pos.z);
    },
  });
}

// ─── Leaderboard ──────────────────────────────────────────────────────────────

export function useLeaderboard() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeaderboard();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}
