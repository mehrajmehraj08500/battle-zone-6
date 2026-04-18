import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type PlayerId = Principal;
export type Timestamp = bigint;
export interface SafeZonePublic {
    roundStartTime: Timestamp;
    radius: number;
    round: bigint;
}
export interface Position {
    x: number;
    y: number;
    z: number;
}
export interface LeaderboardEntry {
    survivalTime: bigint;
    playerId: PlayerId;
    rank: bigint;
    playerName: string;
    kills: bigint;
}
export interface PlayerPublic {
    id: PlayerId;
    alive: boolean;
    name: string;
    joinedAt: Timestamp;
    position: Position;
    kills: bigint;
    equippedWeapon?: WeaponType;
    health: bigint;
}
export interface LootSpawnPublic {
    id: bigint;
    taken: boolean;
    item: ItemType;
    position: Position;
}
export type ItemType = {
    __kind__: "Weapon";
    Weapon: WeaponType;
} | {
    __kind__: "Consumable";
    Consumable: ConsumableType;
};
export interface GameSnapshot {
    status: MatchStatus;
    lootSpawns: Array<LootSpawnPublic>;
    leaderboard: Array<LeaderboardEntry>;
    players: Array<PlayerPublic>;
    safeZone: SafeZonePublic;
}
export interface AttackResult {
    eliminated: boolean;
    newHealth: bigint;
    targetId: PlayerId;
}
export enum ConsumableType {
    AdrenalineKit = "AdrenalineKit",
    ShieldCell = "ShieldCell",
    HealthPack = "HealthPack"
}
export enum MatchStatus {
    Finished = "Finished",
    InProgress = "InProgress",
    Pending = "Pending"
}
export enum WeaponType {
    NovaBurst = "NovaBurst",
    VenomDart = "VenomDart",
    FrostCannon = "FrostCannon",
    ShockBlade = "ShockBlade",
    PlasmaRifle = "PlasmaRifle"
}
export interface backendInterface {
    /**
     * / Attack a target player. Applies weapon damage (default 10 if no weapon).
     */
    attack(targetId: PlayerId): Promise<{
        __kind__: "ok";
        ok: AttackResult;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Return the final leaderboard (available once match is finished).
     */
    getLeaderboard(): Promise<Array<LeaderboardEntry>>;
    /**
     * / Return the full game snapshot for client polling.
     */
    getSnapshot(): Promise<GameSnapshot>;
    /**
     * / Join the lobby. Fails if match is full (6 players) or already started.
     */
    joinLobby(name: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Leave the lobby (only allowed while match is pending).
     */
    leaveLobby(): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / List all players currently in the match/lobby.
     */
    listPlayers(): Promise<Array<PlayerPublic>>;
    /**
     * / Pick up a loot item by spawn id. Equips weapon or applies consumable.
     */
    pickupLoot(lootId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Reset all state for a new match. Only callable by the canister owner.
     */
    resetMatch(): Promise<void>;
    /**
     * / Advance the game: update zone timer, apply zone damage, check win condition.
     */
    tick(): Promise<void>;
    /**
     * / Update the calling player's 3D position.
     */
    updatePosition(x: number, y: number, z: number): Promise<void>;
}
