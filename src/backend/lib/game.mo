import Types "../types/game";
import Common "../types/common";
import List "mo:core/List";
import Float "mo:core/Float";

module {
  public type Player = Types.Player;
  public type LootSpawn = Types.LootSpawn;
  public type SafeZone = Types.SafeZone;
  public type WeaponType = Types.WeaponType;
  public type AttackResult = Types.AttackResult;
  public type LeaderboardEntry = Types.LeaderboardEntry;
  public type MatchStatus = Types.MatchStatus;

  // Safe-zone center (X, Z on a flat plane; Y is elevation)
  let ZONE_CENTER_X : Float = 50.0;
  let ZONE_CENTER_Z : Float = 50.0;

  // Round duration in nanoseconds (30 seconds)
  let ROUND_DURATION_NS : Int = 30_000_000_000;

  // ─── Player helpers ────────────────────────────────────────────────────────

  /// Create a new player record with a deterministic spawn position.
  public func newPlayer(id : Common.PlayerId, name : Text, now : Common.Timestamp, spawnIndex : Nat) : Player {
    // 6 fixed spawn positions spread around the map
    let spawnPositions : [(Float, Float)] = [
      (10.0, 10.0),
      (90.0, 10.0),
      (10.0, 90.0),
      (90.0, 90.0),
      (50.0, 10.0),
      (50.0, 90.0),
    ];
    let idx = spawnIndex % 6;
    let (sx, sz) = spawnPositions[idx];
    {
      id;
      name;
      var health = 100;
      var position = { x = sx; y = 0.0; z = sz };
      var equippedWeapon = null;
      var alive = true;
      var kills = 0;
      var joinedAt = now;
    };
  };

  /// Convert a mutable Player to its public (shared) form.
  public func toPublicPlayer(p : Player) : Types.PlayerPublic {
    {
      id            = p.id;
      name          = p.name;
      health        = p.health;
      position      = p.position;
      equippedWeapon = p.equippedWeapon;
      alive         = p.alive;
      kills         = p.kills;
      joinedAt      = p.joinedAt;
    };
  };

  // ─── Weapon / damage ───────────────────────────────────────────────────────

  /// Return the damage value for a given weapon type.
  public func weaponDamage(w : WeaponType) : Nat {
    switch (w) {
      case (#PlasmaRifle) 35;
      case (#NovaBurst)   30;
      case (#ShockBlade)  25;
      case (#FrostCannon) 20;
      case (#VenomDart)   15;
    };
  };

  // ─── Safe zone ─────────────────────────────────────────────────────────────

  /// Radius for each round (1-indexed: round 1, 2, 3).
  public func radiusForRound(round : Nat) : Float {
    switch (round) {
      case (1) 40.0;
      case (2) 25.0;
      case (3) 12.0;
      case (_) 12.0; // clamp at round 3 minimum
    };
  };

  /// Initial safe zone for the beginning of a match.
  public func initialSafeZone(now : Common.Timestamp) : SafeZone {
    {
      var round          = 1;
      var radius         = radiusForRound(1);
      var roundStartTime = now;
    };
  };

  /// Return true if the player position is inside the current safe zone radius.
  public func insideZone(pos : Common.Position, zone : SafeZone) : Bool {
    let dx = pos.x - ZONE_CENTER_X;
    let dz = pos.z - ZONE_CENTER_Z;
    let dist = Float.sqrt(dx * dx + dz * dz);
    dist <= zone.radius;
  };

  // ─── Loot ──────────────────────────────────────────────────────────────────

  /// Return the default fixed loot spawn list for a new match (20 positions).
  public func initialLootSpawns() : List.List<LootSpawn> {
    let spawns = List.empty<LootSpawn>();
    // 20 fixed positions, items cycling through available types
    let positions : [(Float, Float)] = [
      (15.0, 15.0), (25.0, 20.0), (35.0, 15.0), (45.0, 25.0),
      (55.0, 15.0), (65.0, 20.0), (75.0, 15.0), (85.0, 25.0),
      (15.0, 50.0), (85.0, 50.0),
      (20.0, 75.0), (30.0, 80.0), (40.0, 75.0), (50.0, 85.0),
      (60.0, 75.0), (70.0, 80.0), (80.0, 75.0), (50.0, 50.0),
      (35.0, 55.0), (65.0, 55.0),
    ];
    let items : [Types.ItemType] = [
      #Weapon(#PlasmaRifle),
      #Weapon(#NovaBurst),
      #Weapon(#ShockBlade),
      #Weapon(#FrostCannon),
      #Weapon(#VenomDart),
      #Consumable(#AdrenalineKit),
      #Consumable(#HealthPack),
      #Consumable(#ShieldCell),
      #Weapon(#PlasmaRifle),
      #Weapon(#NovaBurst),
      #Consumable(#HealthPack),
      #Weapon(#ShockBlade),
      #Consumable(#AdrenalineKit),
      #Weapon(#FrostCannon),
      #Consumable(#ShieldCell),
      #Weapon(#VenomDart),
      #Consumable(#HealthPack),
      #Weapon(#PlasmaRifle),
      #Consumable(#AdrenalineKit),
      #Weapon(#NovaBurst),
    ];
    var i = 0;
    while (i < 20) {
      let (px, pz) = positions[i];
      let spawn : LootSpawn = {
        id       = i;
        item     = items[i];
        position = { x = px; y = 0.0; z = pz };
        var taken = false;
      };
      spawns.add(spawn);
      i += 1;
    };
    spawns;
  };

  /// Convert a mutable LootSpawn to its public (shared) form.
  public func toPublicLoot(l : LootSpawn) : Types.LootSpawnPublic {
    {
      id       = l.id;
      item     = l.item;
      position = l.position;
      taken    = l.taken;
    };
  };

  // ─── Safe zone public conversion ───────────────────────────────────────────
  public func toPublicZone(z : SafeZone) : Types.SafeZonePublic {
    {
      round          = z.round;
      radius         = z.radius;
      roundStartTime = z.roundStartTime;
    };
  };

  // ─── Combat ────────────────────────────────────────────────────────────────

  /// Apply weapon damage to the target player, returning result summary.
  public func applyDamage(target : Player, dmg : Nat) : AttackResult {
    if (target.health <= dmg) {
      target.health := 0;
      target.alive  := false;
      { targetId = target.id; newHealth = 0; eliminated = true };
    } else {
      target.health -= dmg;
      { targetId = target.id; newHealth = target.health; eliminated = false };
    };
  };

  // ─── Leaderboard ───────────────────────────────────────────────────────────

  /// Build ranked leaderboard from the list of players and match start time.
  public func buildLeaderboard(
    players : List.List<Player>,
    matchStartTime : Common.Timestamp,
    now : Common.Timestamp
  ) : [LeaderboardEntry] {
    // Clone so we don't mutate the original list ordering
    let sorted = players.clone();
    sorted.sortInPlace(func(a : Player, b : Player) : { #less; #equal; #greater } {
      if (a.kills > b.kills) { #less }
      else if (a.kills < b.kills) { #greater }
      else {
        let survA : Int = if (a.alive) { now - matchStartTime } else { a.joinedAt - matchStartTime };
        let survB : Int = if (b.alive) { now - matchStartTime } else { b.joinedAt - matchStartTime };
        if (survA > survB) { #less }
        else if (survA < survB) { #greater }
        else { #equal };
      };
    });
    sorted.mapEntries<Player, LeaderboardEntry>(func(p, idx) {
      let survivalNs : Int = if (p.alive) {
        now - matchStartTime;
      } else {
        p.joinedAt - matchStartTime;
      };
      let survivalSec : Int = survivalNs / 1_000_000_000;
      {
        rank         = idx + 1;
        playerId     = p.id;
        playerName   = p.name;
        kills        = p.kills;
        survivalTime = survivalSec;
      };
    }).toArray();
  };

  // ─── Win condition ─────────────────────────────────────────────────────────

  /// Return true if the match should end (≤1 player alive or all 3 zone rounds elapsed).
  public func checkWinCondition(
    players : List.List<Player>,
    zone : SafeZone,
    now : Common.Timestamp
  ) : Bool {
    let aliveCount = players.foldLeft(0, func(acc, p) {
      if (p.alive) { acc + 1 } else { acc };
    });
    if (aliveCount <= 1) { return true };
    // All 3 rounds have elapsed
    let elapsed : Int = now - zone.roundStartTime;
    if (zone.round >= 3 and elapsed >= ROUND_DURATION_NS) { return true };
    false;
  };

  /// Advance zone round if the round timer has elapsed. Mutates zone in place.
  public func advanceZone(zone : SafeZone, now : Common.Timestamp) {
    let elapsed : Int = now - zone.roundStartTime;
    if (elapsed >= ROUND_DURATION_NS and zone.round < 3) {
      zone.round          += 1;
      zone.radius          := radiusForRound(zone.round);
      zone.roundStartTime  := now;
    };
  };
};
