import Types "types/game";
import Common "types/common";
import GameLib "lib/game";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

actor self {
  // ─── Owner (set at deploy time) ────────────────────────────────────────────
  let owner : Principal = Principal.fromActor(self);

  // ─── Authoritative game state ──────────────────────────────────────────────
  let players       : List.List<Types.Player>    = List.empty();
  let lootSpawns    : List.List<Types.LootSpawn> = List.empty();
  let safeZone      : Types.SafeZone             = {
    var round          = 1;
    var radius         = 40.0;
    var roundStartTime = 0;
  };
  var matchStatus    : Types.MatchStatus   = #Pending;
  var matchStartTime : Common.Timestamp    = 0;

  // ─── Helpers ───────────────────────────────────────────────────────────────

  func isCallerPlayer(caller : Principal) : (Types.Player -> Bool) {
    func(p : Types.Player) : Bool { p.id == caller }
  };

  func isTargetPlayer(targetId : Principal) : (Types.Player -> Bool) {
    func(p : Types.Player) : Bool { p.id == targetId }
  };

  func isLootId(lootId : Nat) : (Types.LootSpawn -> Bool) {
    func(l : Types.LootSpawn) : Bool { l.id == lootId }
  };

  // ─── Lobby ─────────────────────────────────────────────────────────────────

  /// Join the lobby. Fails if match is full (6 players) or already started.
  public shared ({ caller }) func joinLobby(name : Text) : async { #ok; #err : Text } {
    if (matchStatus != #Pending) {
      return #err("Match already started or finished");
    };
    if (players.size() >= 6) {
      return #err("Match is full (6/6 players)");
    };
    switch (players.find(isCallerPlayer(caller))) {
      case (?_) { return #err("Already in match") };
      case null {};
    };
    let now = Time.now();
    let idx = players.size();
    let newPlayer = GameLib.newPlayer(caller, name, now, idx);
    players.add(newPlayer);
    if (players.size() == 6) {
      matchStatus    := #InProgress;
      matchStartTime := now;
      safeZone.round          := 1;
      safeZone.radius          := GameLib.radiusForRound(1);
      safeZone.roundStartTime  := now;
      lootSpawns.clear();
      let spawns = GameLib.initialLootSpawns();
      lootSpawns.append(spawns);
    };
    #ok;
  };

  /// Leave the lobby (only allowed while match is pending).
  public shared ({ caller }) func leaveLobby() : async { #ok; #err : Text } {
    if (matchStatus != #Pending) {
      return #err("Cannot leave after match has started");
    };
    let found = players.findIndex(isCallerPlayer(caller));
    switch (found) {
      case null { #err("Not in lobby") };
      case (?_) {
        let notCaller : Types.Player -> Bool = func(p : Types.Player) : Bool { p.id != caller };
        let filtered = players.filter(notCaller);
        players.clear();
        players.append(filtered);
        #ok;
      };
    };
  };

  /// List all players currently in the match/lobby.
  public query func listPlayers() : async [Types.PlayerPublic] {
    players.map<Types.Player, Types.PlayerPublic>(func(p) { GameLib.toPublicPlayer(p) }).toArray();
  };

  // ─── Movement ──────────────────────────────────────────────────────────────

  /// Update the calling player's 3D position.
  public shared ({ caller }) func updatePosition(x : Float, y : Float, z : Float) : async () {
    switch (players.find(isCallerPlayer(caller))) {
      case null {};
      case (?player) {
        player.position := { x; y; z };
      };
    };
  };

  // ─── Loot ──────────────────────────────────────────────────────────────────

  /// Pick up a loot item by spawn id. Equips weapon or applies consumable.
  public shared ({ caller }) func pickupLoot(lootId : Nat) : async { #ok; #err : Text } {
    if (matchStatus != #InProgress) {
      return #err("Match not in progress");
    };
    let player = switch (players.find(isCallerPlayer(caller))) {
      case null { return #err("Player not found") };
      case (?p) { p };
    };
    if (not player.alive) {
      return #err("Player is eliminated");
    };
    let loot = switch (lootSpawns.find(isLootId(lootId))) {
      case null { return #err("Loot spawn not found") };
      case (?l) { l };
    };
    if (loot.taken) {
      return #err("Loot already taken");
    };
    loot.taken := true;
    switch (loot.item) {
      case (#Weapon(w)) {
        player.equippedWeapon := ?w;
      };
      case (#Consumable(c)) {
        let heal : Nat = switch (c) {
          case (#AdrenalineKit) 50;
          case (#HealthPack)    30;
          case (#ShieldCell)    20;
        };
        let newHp = player.health + heal;
        player.health := if (newHp > 100) { 100 } else { newHp };
      };
    };
    #ok;
  };

  // ─── Combat ────────────────────────────────────────────────────────────────

  /// Attack a target player. Applies weapon damage (default 10 if no weapon).
  public shared ({ caller }) func attack(targetId : Common.PlayerId) : async { #ok : Types.AttackResult; #err : Text } {
    if (matchStatus != #InProgress) {
      return #err("Match not in progress");
    };
    let attacker = switch (players.find(isCallerPlayer(caller))) {
      case null { return #err("Attacker not found") };
      case (?p) { p };
    };
    if (not attacker.alive) {
      return #err("Attacker is eliminated");
    };
    let target = switch (players.find(isTargetPlayer(targetId))) {
      case null { return #err("Target not found") };
      case (?p) { p };
    };
    if (not target.alive) {
      return #err("Target is already eliminated");
    };
    if (caller == targetId) {
      return #err("Cannot attack yourself");
    };
    let dmg : Nat = switch (attacker.equippedWeapon) {
      case null  { 10 };
      case (?w)  { GameLib.weaponDamage(w) };
    };
    let result = GameLib.applyDamage(target, dmg);
    if (result.eliminated) {
      target.joinedAt := Time.now();
      attacker.kills  += 1;
    };
    #ok(result);
  };

  // ─── Tick ──────────────────────────────────────────────────────────────────

  /// Advance the game: update zone timer, apply zone damage, check win condition.
  public shared func tick() : async () {
    if (matchStatus != #InProgress) { return };
    let now = Time.now();
    GameLib.advanceZone(safeZone, now);
    players.forEach(func(p : Types.Player) {
      if (p.alive and not GameLib.insideZone(p.position, safeZone)) {
        let dmg : Nat = 5;
        if (p.health <= dmg) {
          p.health   := 0;
          p.alive    := false;
          p.joinedAt := now;
        } else {
          p.health -= dmg;
        };
      };
    });
    if (GameLib.checkWinCondition(players, safeZone, now)) {
      matchStatus := #Finished;
    };
  };

  // ─── State poll ────────────────────────────────────────────────────────────

  /// Return the full game snapshot for client polling.
  public query func getSnapshot() : async Types.GameSnapshot {
    let now = Time.now();
    let playerArr = players.map<Types.Player, Types.PlayerPublic>(
      func(p) { GameLib.toPublicPlayer(p) }
    ).toArray();
    let lootArr = lootSpawns.map<Types.LootSpawn, Types.LootSpawnPublic>(
      func(l) { GameLib.toPublicLoot(l) }
    ).toArray();
    let leaderboard : [Types.LeaderboardEntry] = switch (matchStatus) {
      case (#Finished) {
        GameLib.buildLeaderboard(players, matchStartTime, now);
      };
      case (_) { [] };
    };
    {
      status      = matchStatus;
      players     = playerArr;
      lootSpawns  = lootArr;
      safeZone    = GameLib.toPublicZone(safeZone);
      leaderboard = leaderboard;
    };
  };

  // ─── Leaderboard ───────────────────────────────────────────────────────────

  /// Return the final leaderboard (available once match is finished).
  public query func getLeaderboard() : async [Types.LeaderboardEntry] {
    if (matchStatus != #Finished) { return [] };
    let now = Time.now();
    GameLib.buildLeaderboard(players, matchStartTime, now);
  };

  // ─── Admin ─────────────────────────────────────────────────────────────────

  /// Reset all state for a new match. Only callable by the canister owner.
  public shared ({ caller }) func resetMatch() : async () {
    if (caller != owner) { return };
    players.clear();
    lootSpawns.clear();
    matchStatus    := #Pending;
    matchStartTime := 0;
    safeZone.round          := 1;
    safeZone.radius          := GameLib.radiusForRound(1);
    safeZone.roundStartTime  := 0;
  };
};
