import type { backendInterface } from "../backend";
import { Principal } from "@icp-sdk/core/principal";
import { ConsumableType, MatchStatus, WeaponType } from "../backend";

const p1 = Principal.fromText("2vxsx-fae");
const p2 = Principal.fromText("aaaaa-aa");

export const mockBackend: backendInterface = {
  attack: async (_targetId) => ({
    __kind__: "ok",
    ok: {
      eliminated: false,
      newHealth: BigInt(65),
      targetId: p2,
    },
  }),

  getLeaderboard: async () => [
    {
      rank: BigInt(1),
      playerId: p1,
      playerName: "ShadowWolf",
      kills: BigInt(4),
      survivalTime: BigInt(480000000000),
    },
    {
      rank: BigInt(2),
      playerId: p2,
      playerName: "IronGhost",
      kills: BigInt(2),
      survivalTime: BigInt(360000000000),
    },
    {
      rank: BigInt(3),
      playerId: Principal.fromText("rrkah-fqaaa-aaaaa-aaaaq-cai"),
      playerName: "NeonBlade",
      kills: BigInt(1),
      survivalTime: BigInt(290000000000),
    },
    {
      rank: BigInt(4),
      playerId: Principal.fromText("ryjl3-tyaaa-aaaaa-aaaba-cai"),
      playerName: "VortexX",
      kills: BigInt(1),
      survivalTime: BigInt(210000000000),
    },
    {
      rank: BigInt(5),
      playerId: Principal.fromText("r7inp-6aaaa-aaaaa-aaabq-cai"),
      playerName: "StormDrifter",
      kills: BigInt(0),
      survivalTime: BigInt(150000000000),
    },
    {
      rank: BigInt(6),
      playerId: Principal.fromText("rno2w-sqaaa-aaaaa-aaacq-cai"),
      playerName: "CrimsonAce",
      kills: BigInt(0),
      survivalTime: BigInt(90000000000),
    },
  ],

  getSnapshot: async () => ({
    status: MatchStatus.Finished,
    players: [
      {
        id: p1,
        name: "ShadowWolf",
        health: BigInt(100),
        kills: BigInt(0),
        alive: true,
        joinedAt: BigInt(Date.now()) * BigInt(1_000_000),
        position: { x: 5, y: 0, z: 3 },
        equippedWeapon: WeaponType.PlasmaRifle,
      },
      {
        id: p2,
        name: "IronGhost",
        health: BigInt(85),
        kills: BigInt(0),
        alive: true,
        joinedAt: BigInt(Date.now()) * BigInt(1_000_000),
        position: { x: -4, y: 0, z: -2 },
        equippedWeapon: WeaponType.FrostCannon,
      },
    ],
    lootSpawns: [
      {
        id: BigInt(1),
        taken: false,
        item: { __kind__: "Weapon", Weapon: WeaponType.NovaBurst },
        position: { x: 8, y: 0, z: 8 },
      },
      {
        id: BigInt(2),
        taken: false,
        item: { __kind__: "Consumable", Consumable: ConsumableType.HealthPack },
        position: { x: -6, y: 0, z: 4 },
      },
      {
        id: BigInt(3),
        taken: false,
        item: { __kind__: "Weapon", Weapon: WeaponType.VenomDart },
        position: { x: 2, y: 0, z: -8 },
      },
    ],
    safeZone: {
      round: BigInt(1),
      radius: 40,
      roundStartTime: BigInt(Date.now()) * BigInt(1_000_000),
    },
    leaderboard: [
      {
        rank: BigInt(1),
        playerId: p1,
        playerName: "ShadowWolf",
        kills: BigInt(4),
        survivalTime: BigInt(480000000000),
      },
      {
        rank: BigInt(2),
        playerId: p2,
        playerName: "IronGhost",
        kills: BigInt(2),
        survivalTime: BigInt(360000000000),
      },
    ],
  }),

  joinLobby: async (_name) => ({ __kind__: "ok", ok: null }),

  leaveLobby: async () => ({ __kind__: "ok", ok: null }),

  listPlayers: async () => [
    {
      id: p1,
      name: "ShadowWolf",
      health: BigInt(100),
      kills: BigInt(0),
      alive: true,
      joinedAt: BigInt(Date.now()) * BigInt(1_000_000),
      position: { x: 0, y: 0, z: 0 },
      equippedWeapon: WeaponType.PlasmaRifle,
    },
    {
      id: p2,
      name: "IronGhost",
      health: BigInt(100),
      kills: BigInt(0),
      alive: true,
      joinedAt: BigInt(Date.now()) * BigInt(1_000_000),
      position: { x: 2, y: 0, z: 0 },
    },
  ],

  pickupLoot: async (_lootId) => ({ __kind__: "ok", ok: null }),

  resetMatch: async () => undefined,

  tick: async () => undefined,

  updatePosition: async (_x, _y, _z) => undefined,
};
