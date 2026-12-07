"use client";

import { LinkButton } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { useRoutes } from "@/lib/routes";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#safety", label: "Safety" },
];

export function SiteNav() {
  const routes = useRoutes();
  return (
    <header className="sticky top-0 z-50 px-3 pt-[max(12px,env(safe-area-inset-top))] sm:px-6">
      <nav
        aria-label="Main"
        className="glass mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 rounded-full pr-2 pl-5"
      >
        <a href={routes.home} aria-label="WALKR home" className="rounded-full">
          <Logo />
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2.5 text-[15px] text-ink-2 transition-colors hover:bg-[var(--line)] hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <LinkButton href={routes.demoLive} size="md" className="h-12 px-5">
          Try the live demo
        </LinkButton>
      </nav>
    </header>
  );
}
