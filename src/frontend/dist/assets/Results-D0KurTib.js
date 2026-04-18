import { c as createLucideIcon, u as useNavigate, r as reactExports, b as useGameStore, j as jsxRuntimeExports, a as cn, h as WeaponType, W as WEAPON_STATS } from "./index-D0NlbEt8.js";
import { U as Users, S as Shield, C as Clock, a as Button, B as Badge, T as Target, Z as Zap } from "./button-DdMwP08R.js";
import { g as useLeaderboard } from "./use-game-DviTvH0N.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
      key: "143lza"
    }
  ],
  ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
  ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
  ["path", { d: "M8 7h8", key: "i86dvs" }],
  ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
  ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }]
];
const Medal = createLucideIcon("medal", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5", key: "1hfsw2" }],
  ["line", { x1: "13", x2: "19", y1: "19", y2: "13", key: "1vrmhu" }],
  ["line", { x1: "16", x2: "20", y1: "16", y2: "20", key: "1bron3" }],
  ["line", { x1: "19", x2: "21", y1: "21", y2: "19", key: "13pww6" }],
  ["polyline", { points: "14.5 6.5 18 3 21 3 21 6 17.5 9.5", key: "hbey2j" }],
  ["line", { x1: "5", x2: "9", y1: "14", y2: "18", key: "1hf58s" }],
  ["line", { x1: "7", x2: "4", y1: "17", y2: "20", key: "pidxm4" }],
  ["line", { x1: "3", x2: "5", y1: "19", y2: "21", key: "1pehsh" }]
];
const Swords = createLucideIcon("swords", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
const SKELETON_IDS = ["s1", "s2", "s3", "s4", "s5", "s6"];
const WEAPON_ORDER = [
  WeaponType.PlasmaRifle,
  WeaponType.NovaBurst,
  WeaponType.ShockBlade,
  WeaponType.FrostCannon,
  WeaponType.VenomDart
];
const WEAPON_DISPLAY_DAMAGE = {
  [WeaponType.PlasmaRifle]: 35,
  [WeaponType.NovaBurst]: 30,
  [WeaponType.ShockBlade]: 25,
  [WeaponType.FrostCannon]: 20,
  [WeaponType.VenomDart]: 15
};
const WEAPON_ICONS = {
  [WeaponType.PlasmaRifle]: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
  [WeaponType.NovaBurst]: /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-4 h-4" }),
  [WeaponType.ShockBlade]: /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-4 h-4" }),
  [WeaponType.FrostCannon]: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4" }),
  [WeaponType.VenomDart]: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-4 h-4" })
};
const MEDAL_STYLES = [
  {
    bg: "bg-[oklch(0.75_0.18_80/0.12)]",
    border: "border-[oklch(0.75_0.18_80/0.5)]",
    text: "text-[oklch(0.75_0.18_80)]",
    label: "GOLD"
  },
  {
    bg: "bg-[oklch(0.72_0.02_260/0.12)]",
    border: "border-[oklch(0.72_0.02_260/0.5)]",
    text: "text-[oklch(0.72_0.02_260)]",
    label: "SILVER"
  },
  {
    bg: "bg-[oklch(0.65_0.10_45/0.12)]",
    border: "border-[oklch(0.65_0.10_45/0.5)]",
    text: "text-[oklch(0.65_0.10_45)]",
    label: "BRONZE"
  }
];
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}
function getMedalIcon(rank) {
  const style = MEDAL_STYLES[rank];
  if (!style) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "w-9 h-9 rounded-sm border-2 flex items-center justify-center shrink-0",
        style.bg,
        style.border
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { className: cn("w-5 h-5", style.text) })
    }
  );
}
function WeaponStatBar({ weapon }) {
  const stats = WEAPON_STATS[weapon];
  const displayDmg = WEAPON_DISPLAY_DAMAGE[weapon];
  const pct = displayDmg / 35 * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("shrink-0", stats.color), children: WEAPON_ICONS[weapon] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xs uppercase tracking-wider truncate", children: stats.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground ml-2 shrink-0", children: [
          "DMG",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("font-bold", stats.color), children: displayDmg })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-secondary rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "h-full rounded-full transition-all duration-700",
            weapon === WeaponType.PlasmaRifle && "bg-primary",
            weapon === WeaponType.NovaBurst && "bg-chart-2",
            weapon === WeaponType.ShockBlade && "bg-chart-4",
            weapon === WeaponType.FrostCannon && "bg-accent",
            weapon === WeaponType.VenomDart && "bg-chart-3"
          ),
          style: { width: `${pct}%` }
        }
      ) })
    ] })
  ] });
}
function Results() {
  const navigate = useNavigate();
  const [copied, setCopied] = reactExports.useState(false);
  const {
    leaderboard: storedLeaderboard,
    localPlayerName,
    safeZone
  } = useGameStore((s) => ({
    leaderboard: s.leaderboard,
    localPlayerName: s.localPlayerName,
    safeZone: s.safeZone
  }));
  const { data: freshLeaderboard, isLoading } = useLeaderboard();
  const entries = freshLeaderboard ?? storedLeaderboard;
  const winner = entries[0] ?? null;
  const localEntry = entries.find((e) => e.playerName === localPlayerName) ?? null;
  const isLocalWinner = (winner == null ? void 0 : winner.playerName) === localPlayerName;
  const totalPlayers = entries.length || 6;
  const roundsPlayed = Number(safeZone.round);
  const totalDurationSec = entries.length > 0 ? Math.round(Number(entries[0].survivalTime) / 1e9) : 0;
  function handleCopyShare() {
    const topThree = entries.slice(0, 3).map(
      (e, i) => `#${i + 1} ${e.playerName} — ${Number(e.kills)} kills`
    );
    const text = [
      "🏆 Battle Royale — Match Results",
      `Winner: ${(winner == null ? void 0 : winner.playerName) ?? "Unknown"}`,
      `Players: ${totalPlayers} | Rounds: ${roundsPlayed} | Duration: ${formatTime(totalDurationSec)}`,
      "",
      "Top 3:",
      ...topThree,
      "",
      "Played on caffeine.ai"
    ].join("\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-background", "data-ocid": "results.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative bg-card border-b border-border overflow-hidden py-16 px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[linear-gradient(oklch(var(--primary)/0.04)_1px,transparent_1px),linear-gradient(90deg,oklch(var(--primary)/0.04)_1px,transparent_1px)] bg-[size:32px_32px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,oklch(var(--primary)/0.08),transparent)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        isLocalWinner ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-sm px-4 py-1 mb-5 font-mono text-xs text-primary uppercase tracking-widest", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5" }),
            "You won this match"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-primary glow-accent mb-3 drop-shadow-lg",
              "data-ocid": "results.victory_headline",
              children: "VICTORY"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl md:text-3xl font-bold uppercase text-foreground mb-2", children: "YOU WIN!" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-muted border border-border rounded-sm px-4 py-1 mb-5 font-mono text-xs text-muted-foreground uppercase tracking-widest", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { className: "w-3.5 h-3.5" }),
            "Match Complete"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-5xl md:text-6xl font-bold uppercase tracking-tight text-foreground mb-3",
              "data-ocid": "results.victory_headline",
              children: localEntry ? `RANK #${Number(localEntry.rank)}` : "MATCH OVER"
            }
          )
        ] }),
        winner && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-muted-foreground text-sm uppercase tracking-widest mb-5", children: [
          "Winner:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-bold text-base", children: winner.playerName })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-3 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "inline-flex items-center gap-2 bg-secondary border border-border rounded-sm px-4 py-2 font-mono text-sm",
              "data-ocid": "results.total_players",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Players" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold", children: totalPlayers })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "inline-flex items-center gap-2 bg-secondary border border-border rounded-sm px-4 py-2 font-mono text-sm",
              "data-ocid": "results.rounds_played",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-accent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Rounds" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold", children: roundsPlayed })
              ]
            }
          ),
          totalDurationSec > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "inline-flex items-center gap-2 bg-secondary border border-border rounded-sm px-4 py-2 font-mono text-sm",
              "data-ocid": "results.match_duration",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-chart-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Duration" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold", children: formatTime(totalDurationSec) })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { className: "w-4 h-4 text-primary" }),
          "Final Standings"
        ] }),
        isLoading && entries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "results.loading_state", children: SKELETON_IDS.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-16 bg-card border border-border rounded-sm animate-pulse"
          },
          id
        )) }) : entries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-sm p-12 text-center",
            "data-ocid": "results.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-muted-foreground text-sm", children: "No results yet — play a match first." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "mt-5 font-mono uppercase tracking-widest text-xs",
                  onClick: () => navigate({ to: "/" }),
                  "data-ocid": "results.go_lobby_button",
                  children: "Go to Lobby"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "results.leaderboard_list", children: entries.map((entry, idx) => {
          const rankIdx = idx;
          const medal = MEDAL_STYLES[rankIdx];
          const isLocal = entry.playerName === localPlayerName;
          const survSec = Math.round(
            Number(entry.survivalTime) / 1e9
          );
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cn(
                "flex items-center gap-4 border rounded-sm px-5 py-3.5 transition-smooth",
                medal ? cn(medal.bg, medal.border) : "bg-card border-border",
                isLocal && "ring-1 ring-primary/50"
              ),
              "data-ocid": `results.leaderboard_item.${idx + 1}`,
              children: [
                rankIdx < 3 ? getMedalIcon(rankIdx) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-sm bg-secondary border border-border flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-xs text-muted-foreground", children: [
                  "#",
                  rankIdx + 1
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "font-display font-bold text-sm uppercase truncate",
                        medal ? medal.text : "text-foreground"
                      ),
                      children: entry.playerName
                    }
                  ),
                  isLocal && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "font-mono text-xs bg-primary/10 border-primary/30 text-primary border shrink-0", children: "YOU" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-5 text-xs font-mono text-muted-foreground shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-3.5 h-3.5 text-destructive" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold", children: Number(entry.kills) }),
                      " ",
                      "kills"
                    ] })
                  ] }),
                  survSec > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold", children: formatTime(survSec) }) })
                  ] })
                ] })
              ]
            },
            entry.playerId.toString()
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-wrap gap-3 mt-6",
            "data-ocid": "results.actions",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  className: "font-mono uppercase tracking-widest text-xs border-border hover:border-primary/40 transition-smooth",
                  onClick: () => navigate({ to: "/" }),
                  "data-ocid": "results.back_to_lobby_button",
                  children: "Back to Lobby"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "font-mono uppercase tracking-widest text-xs bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth",
                  onClick: () => navigate({ to: "/" }),
                  "data-ocid": "results.play_again_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-4 h-4 mr-2" }),
                    "Play Again"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  className: "font-mono uppercase tracking-widest text-xs border-border hover:border-accent/40 hover:text-accent transition-smooth ml-auto",
                  onClick: handleCopyShare,
                  "data-ocid": "results.copy_share_button",
                  children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 mr-2 text-chart-3" }),
                    "Copied!"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4 mr-2" }),
                    "Share Result"
                  ] })
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-5", children: [
        localEntry && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-primary/20 rounded-sm p-5",
            "data-ocid": "results.player_recap",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-3.5 h-3.5 text-primary" }),
                "Your Stats"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-lg text-foreground uppercase truncate mb-3", children: localEntry.playerName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 font-mono text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary rounded-sm p-3 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-destructive font-bold text-2xl", children: Number(localEntry.kills) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs mt-0.5", children: "KILLS" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary rounded-sm p-3 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-primary font-bold text-2xl", children: [
                    "#",
                    Number(localEntry.rank)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs mt-0.5", children: "RANK" })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-sm p-5",
            "data-ocid": "results.weapon_stats_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-3.5 h-3.5 text-accent" }),
                "Weapon Arsenal"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: WEAPON_ORDER.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(WeaponStatBar, { weapon: w }, w)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 pt-4 border-t border-border font-mono text-xs text-muted-foreground text-center", children: "Base damage per hit (pre-modifiers)" })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  Results as default
};
