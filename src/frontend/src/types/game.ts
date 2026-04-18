import type { Principal } from "@icp-sdk/core/principal";

export type PlayerId = Principal;
export type Timestamp = bigint;

export enum WeaponType {
  NovaBurst = "NovaBurst",
  VenomDart = "VenomDart",
  FrostCannon = "FrostCannon",
  ShockBlade = "ShockBlade",
  PlasmaRifle = "PlasmaRifle",
}

export enum ConsumableType {
  AdrenalineKit = "AdrenalineKit",
  ShieldCell = "ShieldCell",
  HealthPack = "HealthPack",
}

export type ItemType =
  | { __kind__: "Weapon"; Weapon: WeaponType }
  | { __kind__: "Consumable"; Consumable: ConsumableType };

export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface SafeZone {
  roundStartTime: Timestamp;
  radius: number;
  round: bigint;
}

export interface Player {
  id: PlayerId;
  alive: boolean;
  name: string;
  joinedAt: Timestamp;
  position: Position;
  kills: bigint;
  equippedWeapon?: WeaponType;
  health: bigint;
}

export interface LootSpawn {
  id: bigint;
  taken: boolean;
  item: ItemType;
  position: Position;
}

export enum MatchStatus {
  Finished = "Finished",
  InProgress = "InProgress",
  Pending = "Pending",
}

export interface LeaderboardEntry {
  survivalTime: bigint;
  playerId: PlayerId;
  rank: bigint;
  playerName: string;
  kills: bigint;
}

export interface AttackResult {
  eliminated: boolean;
  newHealth: bigint;
  targetId: PlayerId;
}

export interface GameSnapshot {
  status: MatchStatus;
  lootSpawns: Array<LootSpawn>;
  leaderboard: Array<LeaderboardEntry>;
  players: Array<Player>;
  safeZone: SafeZone;
}

// Weapon stats for UI display
export interface WeaponStats {
  name: string;
  damage: number;
  range: number;
  rpm: number;
  ammo: number;
  maxAmmo: number;
  caliber: string;
  color: string;
}

export const WEAPON_STATS: Record<WeaponType, WeaponStats> = {
  [WeaponType.PlasmaRifle]: {
    name: "Plasma Rifle",
    damage: 42,
    range: 65,
    rpm: 780,
    ammo: 28,
    maxAmmo: 30,
    caliber: "Plasma Cell",
    color: "text-primary",
  },
  [WeaponType.NovaBurst]: {
    name: "Nova Burst",
    damage: 68,
    range: 35,
    rpm: 240,
    ammo: 6,
    maxAmmo: 6,
    caliber: "Nova Slug",
    color: "text-chart-2",
  },
  [WeaponType.VenomDart]: {
    name: "Venom Dart",
    damage: 18,
    range: 90,
    rpm: 1200,
    ammo: 50,
    maxAmmo: 50,
    caliber: "Dart Mag",
    color: "text-chart-3",
  },
  [WeaponType.FrostCannon]: {
    name: "Frost Cannon",
    damage: 55,
    range: 45,
    rpm: 120,
    ammo: 4,
    maxAmmo: 4,
    caliber: "Cryo Pack",
    color: "text-accent",
  },
  [WeaponType.ShockBlade]: {
    name: "Shock Blade",
    damage: 90,
    range: 5,
    rpm: 60,
    ammo: 999,
    maxAmmo: 999,
    caliber: "Melee",
    color: "text-chart-4",
  },
};

export const CONSUMABLE_LABELS: Record<ConsumableType, string> = {
  [ConsumableType.HealthPack]: "Med Pack",
  [ConsumableType.ShieldCell]: "Shield Cell",
  [ConsumableType.AdrenalineKit]: "Adrenaline",
};
