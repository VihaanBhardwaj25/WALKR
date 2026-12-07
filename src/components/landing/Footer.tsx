"use client";

import { LinkButton } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { useRoutes } from "@/lib/routes";

export function Footer() {
  const routes = useRoutes();
  return (
    <footer className="px-4 pb-[max(32px,env(safe-area-inset-bottom))] sm:px-6">
      <div className="glass-strong mx-auto flex max-w-[1180px] flex-col items-start gap-8 rounded-[32px] p-8 sm:p-12 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="max-w-[16ch] text-title font-bold">See a walk from start to finish.</h2>
          <p className="mt-3 max-w-[30rem] text-[17px] text-ink-2">
            Book a walk in the demo, or jump straight to one already in progress in Indiranagar.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <LinkButton href={routes.demo} size="lg">
            Book a walk
          </LinkButton>
          <LinkButton href={routes.demoLive} variant="glass" size="lg">
            Try the live demo
          </LinkButton>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1180px] flex-col gap-4 px-2 text-[14px] text-mute sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p>WALKR is a concept demo. Walkers, dogs and prices shown are sample data.</p>
      </div>
    </footer>
  );
}
