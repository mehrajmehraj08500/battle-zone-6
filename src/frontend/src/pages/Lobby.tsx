import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Clock, Package, Shield, Target, Users, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  useGameSnapshot,
  useJoinMatch,
  useLeaveMatch,
} from "../hooks/use-game";
import { cn } from "../lib/utils";
import { useGameStore } from "../store/game-store";
import { MatchStatus, WEAPON_STATS } from "../types/game";

const MAX_PLAYERS = 6;
const COUNTDOWN_SECS = 3;

export default function Lobby() {
  const navigate = useNavigate();
  const [playerName, setPlayerName] = useState("");
  const [countdown, setCountdown] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { isLoading } = useGameSnapshot();

  const gameSnapshot = useGameStore((s) => s.gameSnapshot);
  const matchStatus = useGameStore((s) => s.matchStatus);
  const localPlayerName = useGameStore((s) => s.localPlayerName);
  const safeZone = useGameStore((s) => s.safeZone);
  const isConnected = useGameStore((s) => s.isConnected);

  const joinMatch = useJoinMatch();
  const leaveMatch = useLeaveMatch();

  const players = gameSnapshot.players;
  const playerCount = players.length;
  const isFull = playerCount >= MAX_PLAYERS;
  const isInProgress = matchStatus === MatchStatus.InProgress;
  const isFinished = matchStatus === MatchStatus.Finished;
  const hasJoined =
    localPlayerName !== null && players.some((p) => p.name === localPlayerName);

  // Start countdown when lobby fills
  useEffect(() => {
    if (isFull && matchStatus === MatchStatus.Pending && countdown === null) {
      setCountdown(COUNTDOWN_SECS);
    }
    // Cancel countdown if someone leaves
    if (!isFull && countdown !== null) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setCountdown(null);
    }
  }, [isFull, matchStatus, countdown]);

  // Tick countdown
  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      navigate({ to: "/arena" });
      return;
    }
    timerRef.current = setTimeout(() => {
      setCountdown((c) => (c !== null ? c - 1 : null));
    }, 1000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [countdown, navigate]);

  // Redirect joined player when match starts
  useEffect(() => {
    if (isInProgress && hasJoined) {
      navigate({ to: "/arena" });
    }
  }, [isInProgress, hasJoined, navigate]);

  const handleJoin = () => {
    if (!playerName.trim()) return;
    joinMatch.mutate({ name: playerName.trim() });
  };

  const handleLeave = () => {
    leaveMatch.mutate();
  };

  const joinDisabled =
    !playerName.trim() ||
    isFull ||
    isInProgress ||
    isFinished ||
    hasJoined ||
    joinMatch.isPending;

  const statusConfig = {
    [MatchStatus.Pending]: {
      label: isFull ? "All Slots Filled" : "Waiting for Players",
      color: isFull ? "text-primary" : "text-chart-2",
      bg: isFull
        ? "bg-primary/10 border-primary/30"
        : "bg-chart-2/10 border-chart-2/30",
    },
    [MatchStatus.InProgress]: {
      label: "Match in Progress",
      color: "text-destructive",
      bg: "bg-destructive/10 border-destructive/30",
    },
    [MatchStatus.Finished]: {
      label: "Match Ended",
      color: "text-muted-foreground",
      bg: "bg-muted/30 border-border",
    },
  };

  const status = statusConfig[matchStatus];

  return (
    <div className="flex-1 bg-background">
      {/* Hero */}
      <section className="relative bg-card border-b border-border py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,oklch(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] rounded-full blur-[100px] opacity-10 bg-primary" />
        <div className="relative max-w-4xl mx-auto text-center">
          <Badge
            className={cn(
              "mb-4 font-mono uppercase tracking-widest text-xs px-3 py-1 border rounded-sm",
              status.bg,
              status.color,
            )}
            data-ocid="lobby.match_status_badge"
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full mr-2 inline-block",
                matchStatus === MatchStatus.InProgress
                  ? "bg-destructive pulse-tactical"
                  : "bg-current",
              )}
            />
            {status.label}
          </Badge>
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-4">
            <span className="text-foreground">BATTLE</span>{" "}
            <span className="text-primary glow-accent">ZONE 6</span>
          </h1>
          <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest mb-2">
            6-Player · 3-Round Safe Zone · Real-Time Combat
          </p>
          <div className="flex items-center justify-center gap-8 mt-6 text-xs font-mono">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4 text-primary" />
              <span className={isFull ? "text-primary font-semibold" : ""}>
                {playerCount} / {MAX_PLAYERS} Players
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              <span>Round {Number(safeZone.round)} / 3</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span>Zone r={safeZone.radius}m</span>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown overlay */}
      <AnimatePresence>
        {countdown !== null && (
          <motion.div
            key="countdown-banner"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-b border-primary/40 bg-primary/10 py-4 px-4 text-center"
            data-ocid="lobby.countdown_banner"
          >
            <p className="text-primary font-mono text-xs uppercase tracking-widest mb-1">
              All Operators Locked In — Match Starting
            </p>
            <p className="font-display text-4xl font-bold text-primary leading-none">
              {countdown}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* In-progress spectate banner */}
      <AnimatePresence>
        {isInProgress && !hasJoined && (
          <motion.div
            key="spectate-banner"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="border-b border-destructive/40 bg-destructive/10 py-3 px-4 flex items-center justify-between"
            data-ocid="lobby.in_progress_banner"
          >
            <div>
              <p className="text-destructive font-display font-semibold text-sm uppercase tracking-wider">
                Match In Progress
              </p>
              <p className="text-muted-foreground text-xs font-mono mt-0.5">
                A match is already running. You can spectate.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-destructive/50 text-destructive hover:bg-destructive/20 rounded-sm font-mono text-xs uppercase tracking-wider"
              onClick={() => navigate({ to: "/arena" })}
              data-ocid="lobby.spectate_button"
            >
              Spectate
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main grid */}
      <section className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
        {/* ── Left: Join / Status + Player List ── */}
        <div className="space-y-6">
          {/* Join / Already joined panel */}
          <div
            className="bg-card border border-border rounded-sm p-6 shadow-tactical-md"
            data-ocid="lobby.join_panel"
          >
            <h2 className="font-display font-bold text-lg uppercase tracking-widest mb-1 flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              Deploy
            </h2>
            <p className="text-muted-foreground text-sm font-mono mb-5">
              Enter your callsign and drop into the arena
            </p>

            {hasJoined ? (
              /* Already joined */
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-sm px-4 py-3">
                  <span className="inline-block w-2 h-2 rounded-full bg-primary pulse-tactical" />
                  <div>
                    <p className="text-xs text-muted-foreground font-mono uppercase">
                      Callsign
                    </p>
                    <p className="font-display font-bold text-primary">
                      {localPlayerName}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="ml-auto border-primary/40 text-primary font-mono text-[10px] rounded-sm"
                  >
                    QUEUED
                  </Badge>
                </div>
                <Button
                  variant="outline"
                  className="w-full font-mono uppercase tracking-widest border-destructive/40 text-destructive hover:bg-destructive/10 rounded-sm transition-smooth"
                  onClick={handleLeave}
                  disabled={leaveMatch.isPending}
                  data-ocid="lobby.leave_button"
                >
                  {leaveMatch.isPending ? "Leaving…" : "Leave Lobby"}
                </Button>
                {leaveMatch.isError && (
                  <p
                    className="text-xs text-destructive font-mono"
                    data-ocid="lobby.leave_error"
                  >
                    {leaveMatch.error instanceof Error
                      ? leaveMatch.error.message
                      : "Failed to leave"}
                  </p>
                )}
              </div>
            ) : (
              /* Join form */
              <div className="space-y-4">
                {!isInProgress && !isFinished && (
                  <div className="space-y-2">
                    <label
                      htmlFor="callsign"
                      className="text-xs font-mono uppercase tracking-widest text-muted-foreground"
                    >
                      Callsign
                    </label>
                    <Input
                      id="callsign"
                      placeholder="e.g. SPECTR_01"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && !joinDisabled && handleJoin()
                      }
                      className="font-mono bg-background border-border focus:border-primary rounded-sm"
                      maxLength={20}
                      disabled={isFull || isInProgress}
                      data-ocid="lobby.name_input"
                    />
                    {joinMatch.isError && (
                      <p
                        className="text-xs text-destructive font-mono"
                        data-ocid="lobby.field_error"
                      >
                        {joinMatch.error instanceof Error
                          ? joinMatch.error.message
                          : "Failed to join"}
                      </p>
                    )}
                  </div>
                )}
                <Button
                  className="w-full font-mono uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth rounded-sm"
                  onClick={handleJoin}
                  disabled={joinDisabled}
                  data-ocid="lobby.join_button"
                >
                  {joinMatch.isPending ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Joining…
                    </span>
                  ) : isFull ? (
                    "Lobby Full"
                  ) : isInProgress ? (
                    "Match in Progress"
                  ) : isFinished ? (
                    "Match Ended"
                  ) : (
                    <>
                      <Zap className="w-4 h-4 mr-2" />
                      Join Match
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>

          {/* Player list */}
          <div
            className="bg-card border border-border rounded-sm overflow-hidden shadow-tactical-md"
            data-ocid="lobby.player_list"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/40">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Users className="w-3.5 h-3.5" />
                Operators
              </span>
              <span
                className="font-mono text-xs font-semibold tracking-widest"
                data-ocid="lobby.player_count"
              >
                <span className={isFull ? "text-primary" : "text-foreground"}>
                  {playerCount}
                </span>
                <span className="text-muted-foreground">
                  {" "}
                  / {MAX_PLAYERS} Players
                </span>
              </span>
            </div>

            {/* Slots */}
            <div className="divide-y divide-border">
              {isLoading && !isConnected
                ? [0, 1, 2].map((i) => (
                    <div
                      key={`skel-${i}`}
                      className="px-4 py-3 flex items-center gap-3"
                    >
                      <Skeleton className="w-2 h-2 rounded-full flex-shrink-0" />
                      <Skeleton className="h-3 w-32" />
                    </div>
                  ))
                : [0, 1, 2, 3, 4, 5].map((i) => {
                    const player = players[i];
                    const isLocal = player?.name === localPlayerName;
                    return (
                      <motion.div
                        key={`slot-${i}`}
                        data-ocid={`lobby.player_slot.item.${i + 1}`}
                        initial={player ? { opacity: 0, x: -6 } : {}}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="px-4 py-3 flex items-center gap-3 min-w-0"
                      >
                        {player ? (
                          <>
                            <span className="inline-block w-2 h-2 rounded-full bg-primary flex-shrink-0 pulse-tactical" />
                            <span className="font-mono text-sm text-foreground flex-1 min-w-0 truncate">
                              {player.name}
                            </span>
                            {isLocal && (
                              <Badge
                                variant="outline"
                                className="border-primary/40 text-primary font-mono text-[10px] rounded-sm flex-shrink-0"
                              >
                                YOU
                              </Badge>
                            )}
                            <Badge
                              variant="outline"
                              className="border-accent/40 text-accent font-mono text-[10px] rounded-sm flex-shrink-0"
                            >
                              JOINED
                            </Badge>
                          </>
                        ) : (
                          <>
                            <span className="inline-block w-2 h-2 rounded-full border border-border bg-muted flex-shrink-0" />
                            <span className="font-mono text-xs text-muted-foreground italic">
                              Waiting for operator…
                            </span>
                          </>
                        )}
                      </motion.div>
                    );
                  })}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-muted/20 border-t border-border">
              {matchStatus === MatchStatus.Pending && (
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                  {isFull
                    ? "All slots filled — initiating countdown"
                    : `Waiting for ${MAX_PLAYERS - playerCount} more operator${MAX_PLAYERS - playerCount !== 1 ? "s" : ""}…`}
                </p>
              )}
              {isInProgress && (
                <p className="font-mono text-[10px] text-primary uppercase tracking-widest pulse-tactical">
                  ● Match Active
                </p>
              )}
              {isFinished && (
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                  Match ended — waiting for next round
                </p>
              )}
            </div>
          </div>

          {/* Connection dot */}
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "inline-block w-1.5 h-1.5 rounded-full",
                isConnected
                  ? "bg-primary pulse-tactical"
                  : "bg-muted-foreground",
              )}
            />
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
              {isConnected ? "Connected to battle server" : "Connecting…"}
            </span>
          </div>
        </div>

        {/* ── Right: Arsenal + How to Play ── */}
        <div className="space-y-6">
          <div
            className="bg-card border border-border rounded-sm p-6 shadow-tactical-md"
            data-ocid="lobby.arsenal_panel"
          >
            <h2 className="font-display font-bold text-lg uppercase tracking-widest mb-1 flex items-center gap-2">
              <Package className="w-4 h-4 text-primary" />
              Arsenal
            </h2>
            <p className="text-muted-foreground text-sm font-mono mb-5">
              Weapons you'll find in the arena
            </p>
            <div className="space-y-2">
              {Object.entries(WEAPON_STATS).map(([key, stats], idx) => (
                <div
                  key={key}
                  className="flex items-center justify-between bg-background border border-border rounded-sm px-3 py-2 hover:border-primary/30 transition-smooth"
                  data-ocid={`lobby.weapon_item.${idx + 1}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Target className={cn("w-4 h-4 shrink-0", stats.color)} />
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "font-mono font-bold text-xs uppercase truncate",
                          stats.color,
                        )}
                      >
                        {stats.name}
                      </p>
                      <p className="text-xs text-muted-foreground font-mono">
                        {stats.caliber}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 text-xs font-mono text-muted-foreground flex-shrink-0 ml-2">
                    <span>
                      DMG{" "}
                      <span className="text-foreground">{stats.damage}</span>
                    </span>
                    <span>
                      RNG{" "}
                      <span className="text-foreground">{stats.range}m</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How to play */}
          <div className="bg-card border border-border rounded-sm p-6 shadow-tactical-md">
            <h2 className="font-display font-bold text-lg uppercase tracking-widest mb-5 flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              How to Play
            </h2>
            <div className="space-y-4">
              {[
                {
                  step: "01",
                  title: "Drop In",
                  desc: "Enter your callsign and join the 6-player match. Find loot across the arena.",
                },
                {
                  step: "02",
                  title: "Fight & Loot",
                  desc: "Click enemies to attack. Pick up weapons and consumables to survive.",
                },
                {
                  step: "03",
                  title: "Safe Zone",
                  desc: "3 rounds of shrinking zones. Stay inside or take damage. Last alive wins.",
                },
              ].map((item, idx) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4"
                  data-ocid={`lobby.howtoplay_card.${idx + 1}`}
                >
                  <div className="font-mono text-2xl font-bold text-primary/30 leading-none w-8 flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-widest mb-1">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-xs font-mono leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
