import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Crosshair, Wifi, WifiOff } from "lucide-react";
import { cn } from "../lib/utils";
import { useGameStore } from "../store/game-store";
import { MatchStatus } from "../types/game";

export function Layout() {
  const isConnected = useGameStore((s) => s.isConnected);
  const matchStatus = useGameStore((s) => s.matchStatus);
  const alivePlayers = useGameStore((s) => s.alivePlayers);
  const localPlayerName = useGameStore((s) => s.localPlayerName);
  const routerState = useRouterState();
  const isArena = routerState.location.pathname === "/arena";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header — always visible unless in full-screen arena */}
      {!isArena && (
        <header
          className="bg-card border-b border-border shadow-tactical-sm sticky top-0 z-50"
          data-ocid="main.header"
        >
          <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
            {/* Brand */}
            <Link
              to="/"
              className="flex items-center gap-2 group"
              data-ocid="nav.home_link"
            >
              <div className="w-8 h-8 rounded-sm bg-primary/10 border border-primary/40 flex items-center justify-center glow-accent group-hover:bg-primary/20 transition-smooth">
                <Crosshair className="w-4 h-4 text-primary" />
              </div>
              <span className="font-display font-bold text-lg tracking-wider text-foreground uppercase">
                Battle Zone <span className="text-primary">6</span>
              </span>
            </Link>

            {/* Nav links */}
            <nav className="hidden md:flex items-center gap-1">
              <NavLink to="/" label="Lobby" />
              <NavLink to="/arena" label="Arena" />
              <NavLink to="/results" label="Results" />
            </nav>

            {/* Status indicators */}
            <div className="flex items-center gap-3">
              {matchStatus === MatchStatus.InProgress && (
                <div
                  className="flex items-center gap-1.5 text-xs font-mono"
                  data-ocid="header.match_status"
                >
                  <span className="w-2 h-2 rounded-full bg-destructive pulse-tactical" />
                  <span className="text-destructive-foreground uppercase tracking-widest">
                    {alivePlayers.length} alive
                  </span>
                </div>
              )}

              {localPlayerName && (
                <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-primary border border-primary/30 rounded-sm px-2 py-1">
                  <Crosshair className="w-3 h-3" />
                  <span>{localPlayerName}</span>
                </div>
              )}

              <div
                className={cn(
                  "flex items-center gap-1 text-xs font-mono",
                  isConnected ? "text-primary" : "text-muted-foreground",
                )}
                data-ocid="header.connection_status"
              >
                {isConnected ? (
                  <Wifi className="w-3.5 h-3.5" />
                ) : (
                  <WifiOff className="w-3.5 h-3.5" />
                )}
                <span className="hidden sm:inline uppercase tracking-widest">
                  {isConnected ? "Online" : "Offline"}
                </span>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main content */}
      <main
        className={cn("flex-1 flex flex-col", isArena && "overflow-hidden")}
      >
        <Outlet />
      </main>

      {/* Footer — hide in arena */}
      {!isArena && (
        <footer
          className="bg-card border-t border-border py-4 px-4 text-center"
          data-ocid="main.footer"
        >
          <p className="text-xs text-muted-foreground font-mono tracking-wider uppercase">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/60 hover:text-primary transition-smooth"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </footer>
      )}
    </div>
  );
}

function NavLink({ to, label }: { to: string; label: string }) {
  const routerState = useRouterState();
  const isActive = routerState.location.pathname === to;

  return (
    <Link
      to={to}
      className={cn(
        "px-3 py-1.5 text-sm font-mono uppercase tracking-widest rounded-sm transition-smooth",
        isActive
          ? "bg-primary/10 text-primary border border-primary/30 glow-accent"
          : "text-muted-foreground hover:text-foreground hover:bg-secondary",
      )}
      data-ocid={`nav.${label.toLowerCase()}_link`}
    >
      {label}
    </Link>
  );
}
