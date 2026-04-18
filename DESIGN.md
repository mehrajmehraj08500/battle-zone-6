# Design Brief

## Direction

**Tactical Dark Ops** — A dark, militaristic 3D battle royale HUD designed for precision gameplay and real-time tactical awareness.

## Tone

High-contrast, minimal, esports-focused UI that never obscures 3D gameplay while delivering instant visual feedback for health, ammo, and zone status.

## Differentiation

Monospace stats and cyan-on-charcoal accent system create a "tactical scanner" aesthetic unique to gameplay UIs while maintaining professional restraint.

## Color Palette

| Token          | OKLCH          | Role                                   |
| -------------- | -------------- | -------------------------------------- |
| background     | 0.12 0.008 260 | Deep tactical charcoal, minimal light  |
| foreground     | 0.92 0.008 260 | High-contrast light text               |
| card           | 0.16 0.01 260  | Elevated HUD panels and info cards     |
| primary        | 0.70 0.18 200  | Active alerts, UI focus, cyan accent   |
| secondary      | 0.22 0.015 260 | Muted secondary panels                 |
| muted          | 0.22 0.015 260 | Disabled, low-priority elements        |
| accent         | 0.68 0.20 195  | Safe zone, active indicators, glow     |
| destructive    | 0.56 0.28 18   | Damage numbers, health loss, danger    |

## Typography

- Display: Space Grotesk — Bold tactical labels, player names, round status
- Body: General Sans — HUD text, instructions, leaderboard
- Mono: Geist Mono — Health values, ammo counts, damage numbers
- Scale: Hero `text-2xl font-bold font-display`, H2 `text-lg font-bold`, Label `text-sm font-mono`, Body `text-sm`

## Elevation & Depth

Minimal subtle shadows with strong accent glows; tactical cards use sharp (2px) borders and 0px corners on gameplay HUD to maintain focus on 3D arena.

## Structural Zones

| Zone              | Background  | Border                    | Notes                                 |
| ----------------- | ----------- | ------------------------- | ------------------------------------- |
| HUD overlay       | transparent | 1px accent               | Floats over 3D, minimal obscuration   |
| Health bar        | bg-card     | 2px primary (cyan)       | Sharp corners, damage red underlay    |
| Leaderboard       | bg-secondary| 1px border               | Sidebar panel, sharp edges            |
| Minimap           | bg-secondary| 1px accent               | Grid background, cyan player markers  |
| Damage popups     | transparent | none                     | Red ephemeral text, fading animation  |
| Lobby screen      | bg-background| 2px border              | Centered readiness indicators         |
| Weapon/loot cards | bg-card     | 1px border               | Stat values highlighted in cyan       |

## Spacing & Rhythm

Compact 8px/16px rhythm for HUD density; 2px borders + sharp corners on gameplay elements; 6px rounded corners on lobby/leaderboard cards for readability; damage numbers use aggressive stagger (differ X/Y offsets).

## Component Patterns

- Buttons: Sharp borders, cyan highlight on focus, dark background, no shadow
- Health bar: Cyan border, red underlay showing damage, smooth transitions
- Badges: Monospace text, 2px solid accent border, transparent background
- Stat labels: `font-mono` text-xs with cyan accent on values

## Motion

- Entrance: Fast fade-in 0.2s on HUD panels; damage numbers use vertical pop trajectory (0.6s)
- Hover: Subtle glow (0.3s) on interactive elements, no scale
- Decorative: Pulse animation on zone timer (2s smooth), tactical breathing effect on alerts

## Constraints

- No distracting gradients; solid colors only
- All gameplay HUD text ≥ 12px for readability at 1080p+
- Accent colors (cyan) use sparingly to signal priority/danger
- Transparent HUD areas never obstruct 3D view beyond 25% of screen

## Signature Detail

Cyan glowing borders on active HUD elements create a "tactical scanner" aesthetic paired with aggressive damage number popups that fade, distinctive to esports game UIs.
