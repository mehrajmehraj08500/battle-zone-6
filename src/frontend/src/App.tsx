import { Skeleton } from "@/components/ui/skeleton";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";

const LobbyPage = lazy(() => import("./pages/Lobby"));
const ArenaPage = lazy(() => import("./pages/Arena"));
const ResultsPage = lazy(() => import("./pages/Results"));

// ─── Routes ──────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({
  component: Layout,
});

const PageLoader = () => (
  <div className="flex-1 flex items-center justify-center p-8">
    <div className="w-full max-w-lg space-y-3">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-32 w-full" />
    </div>
  </div>
);

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LobbyPage />
    </Suspense>
  ),
});

const arenaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/arena",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ArenaPage />
    </Suspense>
  ),
});

const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/results",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ResultsPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([indexRoute, arenaRoute, resultsRoute]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return <RouterProvider router={router} />;
}
