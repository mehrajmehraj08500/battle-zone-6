import Common "common";

module {
  public type PlayerId = Common.PlayerId;
  public type Timestamp = Common.Timestamp;
  public type Position = Common.Position;

  // ─── Weapons & Items ───────────────────────────────────────────────────────
  public type WeaponType = {
    #PlasmaRifle;   // 35 dmg
    #ShockBlade;    // 25 dmg
    #FrostCannon;   // 20 dmg
    #VenomDart;     // 15 dmg
    #NovaBurst;     // 30 dmg
  };

  public type ConsumableType = {
    #HealthPack;     // +30 hp
    #ShieldCell;     // +20 hp
    #AdrenalineKit;  // +50 hp
  };

  public type ItemType = {
    #Weapon : WeaponType;
    #Consumable : ConsumableType;
  };

  // ─── Loot ──────────────────────────────────────────────────────────────────
  public type LootSpawn = {
    id : Nat;
    item : ItemType;
    position : Position;
    var taken : Bool;
  };

  // Shared (API boundary) version — no var fields
  public type LootSpawnPublic = {
    id : Nat;
    item : ItemType;
    position : Position;
    taken : Bool;
  };

  // ─── Player ────────────────────────────────────────────────────────────────
  public type Player = {
    id : PlayerId;
    name : Text;
    var health : Nat;
    var position : Position;
    var equippedWeapon : ?WeaponType;
    var alive : Bool;
    var kills : Nat;
    var joinedAt : Timestamp;
  };

  // Shared (API boundary) version — no var fields
  public type PlayerPublic = {
    id : PlayerId;
    name : Text;
    health : Nat;
    position : Position;
    equippedWeapon : ?WeaponType;
    alive : Bool;
    kills : Nat;
    joinedAt : Timestamp;
  };

  // ─── Match / Round ─────────────────────────────────────────────────────────
  public type MatchStatus = {
    #Pending;
    #InProgress;
    #Finished;
  };

  public type SafeZone = {
    var round : Nat;           // 1–3
    var radius : Float;
    var roundStartTime : Timestamp;
  };

  public type SafeZonePublic = {
    round : Nat;
    radius : Float;
    roundStartTime : Timestamp;
  };

  // ─── Combat ────────────────────────────────────────────────────────────────
  public type AttackResult = {
    targetId : PlayerId;
    newHealth : Nat;
    eliminated : Bool;
  };

  // ─── Leaderboard ───────────────────────────────────────────────────────────
  public type LeaderboardEntry = {
    rank : Nat;
    playerId : PlayerId;
    playerName : Text;
    kills : Nat;
    survivalTime : Int; // seconds
  };

  // ─── Game Snapshot (poll response) ─────────────────────────────────────────
  public type GameSnapshot = {
    status : MatchStatus;
    players : [PlayerPublic];
    lootSpawns : [LootSpawnPublic];
    safeZone : SafeZonePublic;
    leaderboard : [LeaderboardEntry];
  };
};
