import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  Check,
  Clock,
  Copy,
  Crown,
  Medal,
  Shield,
  Swords,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useLeaderboard } from "../hooks/use-game";
import { cn } from "../lib/utils";
import { useGameStore } from "../store/game-store";
import { WEAPON_STATS, WeaponType } from "../types/game";

// ─── Constants ────────────────────────────────────────────────────────────────

const SKELETON_IDS = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;

const WEAPON_ORDER: WeaponType[] = [
  WeaponType.PlasmaRifle,
  WeaponType.NovaBurst,
  WeaponType.ShockBlade,
  WeaponType.FrostCannon,
  WeaponType.VenomDart,
];

const WEAPON_DISPLAY_DAMAGE: Record<WeaponType, number> = {
  [WeaponType.PlasmaRifle]: 35,
  [WeaponType.NovaBurst]: 30,
  [WeaponType.ShockBlade]: 25,
  [WeaponType.FrostCannon]: 20,
  [WeaponType.VenomDart]: 15,
};

const WEAPON_ICONS: Record<WeaponType, React.ReactNode> = {
  [WeaponType.PlasmaRifle]: <Zap className="w-4 h-4" />,
  [WeaponType.NovaBurst]: <Target className="w-4 h-4" />,
  [WeaponType.ShockBlade]: <Swords className="w-4 h-4" />,
  [WeaponType.FrostCannon]: <Shield className="w-4 h-4" />,
  [WeaponType.VenomDart]: <Crown className="w-4 h-4" />,
};

const MEDAL_STYLES = [
  {
    bg: "bg-[oklch(0.75_0.18_80/0.12)]",
    border: "border-[oklch(0.75_0.18_80/0.5)]",
    text: "text-[oklch(0.75_0.18_80)]",
    label: "GOLD",
  },
  {
    bg: "bg-[oklch(0.72_0.02_260/0.12)]",
    border: "border-[oklch(0.72_0.02_260/0.5)]",
    text: "text-[oklch(0.72_0.02_260)]",
    label: "SILVER",
  },
  {
    bg: "bg-[oklch(0.65_0.10_45/0.12)]",
    border: "border-[oklch(0.65_0.10_45/0.5)]",
    text: "text-[oklch(0.65_0.10_45)]",
    label: "BRONZE",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function getMedalIcon(rank: number) {
  const style = MEDAL_STYLES[rank];
  if (!style) return null;
  return (
    <div
      className={cn(
        "w-9 h-9 rounded-sm border-2 flex items-center justify-center shrink-0",
        style.bg,
        style.border,
      )}
    >
      <Medal className={cn("w-5 h-5", style.text)} />
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function WeaponStatBar({ weapon }: { weapon: WeaponType }) {
  const stats = WEAPON_STATS[weapon];
  const displayDmg = WEAPON_DISPLAY_DAMAGE[weapon];
  const pct = (displayDmg / 35) * 100;

  return (
    <div className="flex items-center gap-3">
      <div className={cn("shrink-0", stats.color)}>{WEAPON_ICONS[weapon]}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="font-display font-bold text-xs uppercase tracking-wider truncate">
            {stats.name}
          </span>
          <span className="font-mono text-xs text-muted-foreground ml-2 shrink-0">
            DMG{" "}
            <span className={cn("font-bold", stats.color)}>{displayDmg}</span>
          </span>
        </div>
        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-700",
              weapon === WeaponType.PlasmaRifle && "bg-primary",
              weapon === WeaponType.NovaBurst && "bg-chart-2",
              weapon === WeaponType.ShockBlade && "bg-chart-4",
              weapon === WeaponType.FrostCannon && "bg-accent",
              weapon === WeaponType.VenomDart && "bg-chart-3",
            )}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Results() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const {
    leaderboard: storedLeaderboard,
    localPlayerName,
    safeZone,
  } = useGameStore((s) => ({
    leaderboard: s.leaderboard,
    localPlayerName: s.localPlayerName,
    safeZone: s.safeZone,
  }));

  const { data: freshLeaderboard, isLoading } = useLeaderboard();
  const entries = (freshLeaderboard ??
    storedLeaderboard) as typeof storedLeaderboard;

  const winner = entries[0] ?? null;
  const localEntry =
    entries.find((e) => e.playerName === localPlayerName) ?? null;
  const isLocalWinner = winner?.playerName === localPlayerName;

  const totalPlayers = entries.length || 6;
  const roundsPlayed = Number(safeZone.round);
  const totalDurationSec =
    entries.length > 0
      ? Math.round(Number(entries[0].survivalTime) / 1_000_000_000)
      : 0;

  function handleCopyShare() {
    const topThree = entries
      .slice(0, 3)
      .map(
        (e, i) => `#${i + 1} ${e.playerName} \u2014 ${Number(e.kills)} kills`,
      );
    const text = [
      "\uD83C\uDFC6 Battle Royale \u2014 Match Results",
      `Winner: ${winner?.playerName ?? "Unknown"}`,
      `Players: ${totalPlayers} | Rounds: ${roundsPlayed} | Duration: ${formatTime(totalDurationSec)}`,
      "",
      "Top 3:",
      ...topThree,
      "",
      "Played on caffeine.ai",
    ].join("\n");

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  return (
    <div className="flex-1 bg-background" data-ocid="results.page">
      {/* ── Victory Banner ── */}
      <section className="relative bg-card border-b border-border overflow-hidden py-16 px-4 text-center">
        {/* Grid bg */}
        <div className="absolute inset-0 bg-[linear-gradient(oklch(var(--primary)/0.04)_1px,transparent_1px),linear-gradient(90deg,oklch(var(--primary)/0.04)_1px,transparent_1px)] bg-[size:32px_32px]" />
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,oklch(var(--primary)/0.08),transparent)]" />

        <div className="relative">
          {isLocalWinner ? (
            <>
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-sm px-4 py-1 mb-5 font-mono text-xs text-primary uppercase tracking-widest">
                <Trophy className="w-3.5 h-3.5" />
                You won this match
              </div>
              <h1
                className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-primary glow-accent mb-3 drop-shadow-lg"
                data-ocid="results.victory_headline"
              >
                VICTORY
              </h1>
              <p className="font-display text-2xl md:text-3xl font-bold uppercase text-foreground mb-2">
                YOU WIN!
              </p>
            </>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 bg-muted border border-border rounded-sm px-4 py-1 mb-5 font-mono text-xs text-muted-foreground uppercase tracking-widest">
                <Medal className="w-3.5 h-3.5" />
                Match Complete
              </div>
              <h1
                className="font-display text-5xl md:text-6xl font-bold uppercase tracking-tight text-foreground mb-3"
                data-ocid="results.victory_headline"
              >
                {localEntry ? `RANK #${Number(localEntry.rank)}` : "MATCH OVER"}
              </h1>
            </>
          )}

          {winner && (
            <p className="font-mono text-muted-foreground text-sm uppercase tracking-widest mb-5">
              Winner:{" "}
              <span className="text-primary font-bold text-base">
                {winner.playerName}
              </span>
            </p>
          )}

          {/* Match summary chips */}
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            <div
              className="inline-flex items-center gap-2 bg-secondary border border-border rounded-sm px-4 py-2 font-mono text-sm"
              data-ocid="results.total_players"
            >
              <Users className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Players</span>
              <span className="text-foreground font-bold">{totalPlayers}</span>
            </div>
            <div
              className="inline-flex items-center gap-2 bg-secondary border border-border rounded-sm px-4 py-2 font-mono text-sm"
              data-ocid="results.rounds_played"
            >
              <Shield className="w-4 h-4 text-accent" />
              <span className="text-muted-foreground">Rounds</span>
              <span className="text-foreground font-bold">{roundsPlayed}</span>
            </div>
            {totalDurationSec > 0 && (
              <div
                className="inline-flex items-center gap-2 bg-secondary border border-border rounded-sm px-4 py-2 font-mono text-sm"
                data-ocid="results.match_duration"
              >
                <Clock className="w-4 h-4 text-chart-3" />
                <span className="text-muted-foreground">Duration</span>
                <span className="text-foreground font-bold">
                  {formatTime(totalDurationSec)}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Content grid ── */}
      <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── Leaderboard (2/3 width on lg) ── */}
        <section className="lg:col-span-2">
          <h2 className="font-display font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2 text-muted-foreground">
            <Medal className="w-4 h-4 text-primary" />
            Final Standings
          </h2>

          {isLoading && entries.length === 0 ? (
            <div className="space-y-2" data-ocid="results.loading_state">
              {SKELETON_IDS.map((id) => (
                <div
                  key={id}
                  className="h-16 bg-card border border-border rounded-sm animate-pulse"
                />
              ))}
            </div>
          ) : entries.length === 0 ? (
            <div
              className="bg-card border border-border rounded-sm p-12 text-center"
              data-ocid="results.empty_state"
            >
              <Trophy className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="font-mono text-muted-foreground text-sm">
                No results yet — play a match first.
              </p>
              <Button
                className="mt-5 font-mono uppercase tracking-widest text-xs"
                onClick={() => navigate({ to: "/" })}
                data-ocid="results.go_lobby_button"
              >
                Go to Lobby
              </Button>
            </div>
          ) : (
            <div className="space-y-2" data-ocid="results.leaderboard_list">
              {entries.map((entry, idx) => {
                const rankIdx = idx; // 0-based
                const medal = MEDAL_STYLES[rankIdx];
                const isLocal = entry.playerName === localPlayerName;
                const survSec = Math.round(
                  Number(entry.survivalTime) / 1_000_000_000,
                );

                return (
                  <div
                    key={entry.playerId.toString()}
                    className={cn(
                      "flex items-center gap-4 border rounded-sm px-5 py-3.5 transition-smooth",
                      medal
                        ? cn(medal.bg, medal.border)
                        : "bg-card border-border",
                      isLocal && "ring-1 ring-primary/50",
                    )}
                    data-ocid={`results.leaderboard_item.${idx + 1}`}
                  >
                    {/* Medal / rank */}
                    {rankIdx < 3 ? (
                      getMedalIcon(rankIdx)
                    ) : (
                      <div className="w-9 h-9 rounded-sm bg-secondary border border-border flex items-center justify-center shrink-0">
                        <span className="font-mono font-bold text-xs text-muted-foreground">
                          #{rankIdx + 1}
                        </span>
                      </div>
                    )}

                    {/* Name + you badge */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={cn(
                            "font-display font-bold text-sm uppercase truncate",
                            medal ? medal.text : "text-foreground",
                          )}
                        >
                          {entry.playerName}
                        </span>
                        {isLocal && (
                          <Badge className="font-mono text-xs bg-primary/10 border-primary/30 text-primary border shrink-0">
                            YOU
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Kills + survival */}
                    <div className="flex gap-5 text-xs font-mono text-muted-foreground shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5 text-destructive" />
                        <span>
                          <span className="text-foreground font-bold">
                            {Number(entry.kills)}
                          </span>{" "}
                          kills
                        </span>
                      </div>
                      {survSec > 0 && (
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          <span>
                            <span className="text-foreground font-bold">
                              {formatTime(survSec)}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Actions */}
          <div
            className="flex flex-wrap gap-3 mt-6"
            data-ocid="results.actions"
          >
            <Button
              variant="outline"
              className="font-mono uppercase tracking-widest text-xs border-border hover:border-primary/40 transition-smooth"
              onClick={() => navigate({ to: "/" })}
              data-ocid="results.back_to_lobby_button"
            >
              Back to Lobby
            </Button>
            <Button
              className="font-mono uppercase tracking-widest text-xs bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
              onClick={() => navigate({ to: "/" })}
              data-ocid="results.play_again_button"
            >
              <Target className="w-4 h-4 mr-2" />
              Play Again
            </Button>
            <Button
              variant="outline"
              className="font-mono uppercase tracking-widest text-xs border-border hover:border-accent/40 hover:text-accent transition-smooth ml-auto"
              onClick={handleCopyShare}
              data-ocid="results.copy_share_button"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2 text-chart-3" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Share Result
                </>
              )}
            </Button>
          </div>
        </section>

        {/* ── Right column: weapon stats + local player card ── */}
        <aside className="space-y-5">
          {/* Local player recap */}
          {localEntry && (
            <div
              className="bg-card border border-primary/20 rounded-sm p-5"
              data-ocid="results.player_recap"
            >
              <h3 className="font-display font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <Target className="w-3.5 h-3.5 text-primary" />
                Your Stats
              </h3>
              <div className="font-display font-bold text-lg text-foreground uppercase truncate mb-3">
                {localEntry.playerName}
              </div>
              <div className="grid grid-cols-2 gap-3 font-mono text-sm">
                <div className="bg-secondary rounded-sm p-3 text-center">
                  <div className="text-destructive font-bold text-2xl">
                    {Number(localEntry.kills)}
                  </div>
                  <div className="text-muted-foreground text-xs mt-0.5">
                    KILLS
                  </div>
                </div>
                <div className="bg-secondary rounded-sm p-3 text-center">
                  <div className="text-primary font-bold text-2xl">
                    #{Number(localEntry.rank)}
                  </div>
                  <div className="text-muted-foreground text-xs mt-0.5">
                    RANK
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Weapon stats recap */}
          <div
            className="bg-card border border-border rounded-sm p-5"
            data-ocid="results.weapon_stats_panel"
          >
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
              <Swords className="w-3.5 h-3.5 text-accent" />
              Weapon Arsenal
            </h3>
            <div className="space-y-4">
              {WEAPON_ORDER.map((w) => (
                <WeaponStatBar key={w} weapon={w} />
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border font-mono text-xs text-muted-foreground text-center">
              Base damage per hit (pre-modifiers)
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
