"use client";

import { createContext, useContext, type ReactNode } from "react";

/** Link targets, so shared components work under Next routing and under the artifact's hash routing. */
export type AppRoutes = {
  home: string;
  demo: string;
  /** opens the demo straight into a live walk */
  demoLive: string;
  pricing: string;
};

export const NEXT_ROUTES: AppRoutes = {
  home: "/",
  demo: "/app",
  demoLive: "/app?live=1",
  pricing: "/#pricing",
};

export const HASH_ROUTES: AppRoutes = {
  home: "#",
  demo: "#demo",
  demoLive: "#demo-live",
  pricing: "#pricing",
};

const RoutesContext = createContext<AppRoutes>(NEXT_ROUTES);

export function RoutesProvider({ value, children }: { value: AppRoutes; children: ReactNode }) {
  return <RoutesContext.Provider value={value}>{children}</RoutesContext.Provider>;
}

export function useRoutes() {
  return useContext(RoutesContext);
}
