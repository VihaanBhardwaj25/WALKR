"use client";

import { LogoMark } from "@/components/ui/Logo";
import { Segmented } from "@/components/ui/Segmented";
import { useRoutes } from "@/lib/routes";

export type Role = "customer" | "walker";

export function TopBar({ role, onRole }: { role: Role; onRole: (r: Role) => void }) {
  const routes = useRoutes();
  return (
    <div className="flex items-center justify-between gap-3">
      <a
        href={routes.home}
        className="glass-strong flex h-[52px] items-center gap-2.5 rounded-full pr-4 pl-2.5"
        aria-label="Back to the WALKR home page"
      >
        <LogoMark className="size-8" />
        <span className="hidden font-display text-[17px] font-bold tracking-[-0.03em] sm:inline">WALKR</span>
      </a>
      <Segmented<Role>
        label="App view"
        value={role}
        onChange={onRole}
        className="glass-strong"
        options={[
          { value: "customer", label: "Owner app" },
          { value: "walker", label: "Walker app" },
        ]}
      />
    </div>
  );
}
